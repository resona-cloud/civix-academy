"use server";

import { revalidatePath } from "next/cache";
import { hasRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { FOUNDATIONS_SLUG } from "@/lib/training/constants";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type EnrollmentActionState = { error: string | null };

// Writes go through the signed-in admin's own session, so the "Admins manage
// enrollments" RLS policy is enforced underneath the role check here.
async function adminContext(formData: FormData) {
  const user = await getCurrentProfile();
  if (!user || !hasRole(user, "admin")) return null;
  const client = await createServerSupabaseClient();
  const personId = formData.get("person_id");
  const courseId = formData.get("course_id");
  if (!client || typeof personId !== "string" || typeof courseId !== "string") return null;
  return { user, client, personId, courseId };
}

function refresh(personId: string) {
  revalidatePath("/people");
  revalidatePath(`/people/${personId}`);
}

export async function assignCourse(_state: EnrollmentActionState, formData: FormData): Promise<EnrollmentActionState> {
  const context = await adminContext(formData);
  if (!context) return { error: "Only an administrator can assign courses." };
  const { user, client, personId, courseId } = context;

  const [course, person, existing] = await Promise.all([
    client.from("courses").select("id, status").eq("id", courseId).maybeSingle(),
    client.from("profiles").select("id, org_id").eq("id", personId).maybeSingle(),
    client.from("enrollments").select("id, status, completed_at").eq("user_id", personId).eq("course_id", courseId).is("cohort_id", null).maybeSingle(),
  ]);
  if (course.data?.status !== "published") return { error: "That course isn't available to assign." };
  if (!person.data || existing.error) return { error: "Couldn't load this person's enrollment." };

  // A withdrawn enrollment is reopened rather than duplicated, so earlier completion is kept.
  const { error } = existing.data
    ? existing.data.status === "withdrawn"
      ? await client.from("enrollments").update({ status: existing.data.completed_at ? "completed" : "assigned", assigned_by: user.id }).eq("id", existing.data.id)
      : { error: null }
    : await client.from("enrollments").insert({ user_id: personId, course_id: courseId, org_id: person.data.org_id, status: "assigned", assigned_by: user.id });
  if (error) return { error: "The course couldn't be assigned. Try again." };

  refresh(personId);
  return { error: null };
}

export async function withdrawCourse(_state: EnrollmentActionState, formData: FormData): Promise<EnrollmentActionState> {
  const context = await adminContext(formData);
  if (!context) return { error: "Only an administrator can withdraw courses." };
  const { client, personId, courseId } = context;

  const course = await client.from("courses").select("slug").eq("id", courseId).maybeSingle();
  if (!course.data) return { error: "Course not found." };
  if (course.data.slug === FOUNDATIONS_SLUG) return { error: "Resona Foundations is required and can't be withdrawn." };

  // Status change only: lesson progress and exam attempts stay on record.
  const { data, error } = await client.from("enrollments").update({ status: "withdrawn" }).eq("user_id", personId).eq("course_id", courseId).select("id");
  if (error || !data?.length) return { error: "The course couldn't be withdrawn. Try again." };

  refresh(personId);
  return { error: null };
}

export async function setZoneManager(_state: EnrollmentActionState, formData: FormData): Promise<EnrollmentActionState> {
  const user = await getCurrentProfile();
  if (!user || !hasRole(user, "admin")) return { error: "Only an administrator can change zone manager access." };
  const client = await createServerSupabaseClient();
  const personId = formData.get("person_id");
  if (!client || typeof personId !== "string") return { error: "Couldn't update access." };

  const { error } = formData.get("enabled") === "true"
    ? await client.from("profile_roles").upsert({ user_id: personId, role: "zone_manager", granted_by: user.id }, { onConflict: "user_id,role", ignoreDuplicates: true })
    : await client.from("profile_roles").delete().eq("user_id", personId).eq("role", "zone_manager");
  if (error) return { error: "Couldn't update access. Try again." };

  refresh(personId);
  revalidatePath("/instructor");
  return { error: null };
}

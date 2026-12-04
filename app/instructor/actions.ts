"use server";

import { revalidatePath } from "next/cache";
import { hasAnyRole, hasRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type CohortActionState = { error: string | null };

const text = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

// Writes use the signed-in person's own session, so RLS applies underneath
// these role checks.
async function context(roles: "admin" | "leader") {
  const user = await getCurrentProfile();
  if (!user || !(roles === "admin" ? hasRole(user, "admin") : hasAnyRole(user, ["admin", "zone_manager"]))) return null;
  const client = await createServerSupabaseClient();
  return client ? { user, client } : null;
}

const done = (): CohortActionState => {
  revalidatePath("/instructor");
  return { error: null };
};

export async function createCohort(_state: CohortActionState, formData: FormData): Promise<CohortActionState> {
  const session = await context("admin");
  if (!session) return { error: "Only an administrator can create cohorts." };
  const name = text(formData, "name");
  const start = text(formData, "start_date");
  const end = text(formData, "end_date");
  if (!name || !start || !end) return { error: "Enter a name, a start date and an end date." };
  if (end < start) return { error: "The end date can't be before the start date." };

  const profile = await session.client.from("profiles").select("org_id").eq("id", session.user.id).maybeSingle();
  if (!profile.data) return { error: "Couldn't find your organization." };
  const { error } = await session.client.from("cohorts").insert({ name, program_title: name, start_date: start, end_date: end, status: "active", org_id: profile.data.org_id });
  return error ? { error: "The cohort couldn't be created. Try again." } : done();
}

export async function setCohortArchived(_state: CohortActionState, formData: FormData): Promise<CohortActionState> {
  const session = await context("admin");
  if (!session) return { error: "Only an administrator can archive cohorts." };
  const status = text(formData, "archived") === "true" ? "archived" : "active";
  const { data, error } = await session.client.from("cohorts").update({ status }).eq("id", text(formData, "cohort_id")).select("id");
  return error || !data?.length ? { error: "The cohort couldn't be updated." } : done();
}

export async function addMember(_state: CohortActionState, formData: FormData): Promise<CohortActionState> {
  const session = await context("admin");
  if (!session) return { error: "Only an administrator can change cohort members." };
  const cohortId = text(formData, "cohort_id");
  const userId = text(formData, "user_id");
  const memberType = text(formData, "member_type") === "instructor" ? "instructor" : "trainee";
  if (!userId) return { error: "Choose a person first." };
  if (memberType === "instructor") {
    const role = await session.client.from("profile_roles").select("role").eq("user_id", userId).eq("role", "zone_manager").maybeSingle();
    if (!role.data) return { error: "Give this person zone manager access first." };
  }
  const { error } = await session.client.from("cohort_members").insert({ cohort_id: cohortId, user_id: userId, member_type: memberType });
  return error ? { error: "That person couldn't be added." } : done();
}

export async function removeMember(_state: CohortActionState, formData: FormData): Promise<CohortActionState> {
  const session = await context("admin");
  if (!session) return { error: "Only an administrator can change cohort members." };
  const { data, error } = await session.client.from("cohort_members").delete().eq("cohort_id", text(formData, "cohort_id")).eq("user_id", text(formData, "user_id")).select("user_id");
  return error || !data?.length ? { error: "That person couldn't be removed." } : done();
}

const categories = ["progress", "inactivity", "assessment", "other"];
const severities = ["low", "medium", "high"] as const;

export async function createFlag(_state: CohortActionState, formData: FormData): Promise<CohortActionState> {
  const session = await context("leader");
  if (!session) return { error: "You can't add flags." };
  const learnerId = text(formData, "learner_id");
  const title = text(formData, "title");
  const category = text(formData, "category");
  const severity = severities.find((item) => item === text(formData, "severity"));
  if (!title || !severity || !categories.includes(category)) return { error: "Add a short title, a category and a severity." };
  const { error } = await session.client.from("risk_flags").insert({ learner_id: learnerId, created_by: session.user.id, category, severity, title: title.slice(0, 120), description: text(formData, "description").slice(0, 1000) });
  if (error) return { error: "The flag couldn't be saved. You can only flag learners assigned to you." };
  revalidatePath(`/people/${learnerId}`);
  return done();
}

export async function resolveFlag(_state: CohortActionState, formData: FormData): Promise<CohortActionState> {
  const session = await context("leader");
  if (!session) return { error: "You can't resolve flags." };
  const { data, error } = await session.client.from("risk_flags").update({ status: "resolved", resolved_at: new Date().toISOString() }).eq("id", text(formData, "flag_id")).select("learner_id");
  if (error || !data?.[0]) return { error: "The flag couldn't be resolved." };
  revalidatePath(`/people/${data[0].learner_id}`);
  return done();
}

"use server";

import { revalidatePath } from "next/cache";
import { hasRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type PublishState = { error: string | null };

// Written through the admin's own session, so RLS applies under the role check.
export async function setArticleStatus(_state: PublishState, formData: FormData): Promise<PublishState> {
  const user = await getCurrentProfile();
  if (!user || !hasRole(user, "admin")) return { error: "Only an administrator can publish articles." };
  const client = await createServerSupabaseClient();
  const id = formData.get("article_id");
  const status = formData.get("status");
  if (!client || typeof id !== "string" || (status !== "draft" && status !== "published")) return { error: "Invalid request." };
  const { data, error } = await client.from("fieldbook_articles").update({ status }).eq("id", id).select("id");
  if (error || !data?.length) return { error: "The article couldn't be updated. Try again." };
  revalidatePath("/reference");
  revalidatePath(`/reference/${id}`);
  return { error: null };
}

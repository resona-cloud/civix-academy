"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { hasRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { MAX_NAME_LENGTH, SIGN_IN_BLOCK, passwordProblem } from "@/lib/settings/rules";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service-role";

export type SettingsState = { error: string | null; message: string | null };

const fail = (error: string): SettingsState => ({ error, message: null });
const ok = (message: string): SettingsState => ({ error: null, message });
const text = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
};

export async function updateName(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentProfile();
  const admin = createServiceRoleSupabaseClient();
  if (!user || user.source !== "supabase" || !admin) return fail("Name changes aren't available right now.");
  const name = text(formData, "display_name").trim();
  if (!name || name.length > MAX_NAME_LENGTH) return fail(`Enter a name of up to ${MAX_NAME_LENGTH} characters.`);

  // People can't write to profiles directly (it also holds status and
  // organization), so this updates the one column on the caller's own row.
  const { error } = await admin.from("profiles").update({ display_name: name }).eq("id", user.id);
  if (error) return fail("Your name couldn't be saved. Try again.");
  revalidatePath("/", "layout");
  return ok("Name saved.");
}

export async function changePassword(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  const user = await getCurrentProfile();
  const client = await createServerSupabaseClient();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!user || user.source !== "supabase" || !client || !url || !anonKey) return fail("Password changes aren't available right now.");
  const next = text(formData, "new_password");
  const problem = passwordProblem(next, text(formData, "confirm_password"));
  if (problem) return fail(problem);

  // Check the current password on a throwaway client, so someone at an unlocked
  // screen can't take over the account.
  const check = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const verified = await check.auth.signInWithPassword({ email: user.email, password: text(formData, "current_password") });
  if (verified.error) return fail("Your current password isn't right.");
  await check.auth.signOut({ scope: "local" });

  const { error } = await client.auth.updateUser({ password: next });
  return error ? fail(error.message) : ok("Password changed.");
}

// Everything below uses the service role, which skips row-level security, so the
// admin check here is the only gate.
async function adminContext() {
  const user = await getCurrentProfile();
  if (!user || !hasRole(user, "admin")) return null;
  const admin = createServiceRoleSupabaseClient();
  return admin ? { user, admin } : null;
}

/** Another person's account that isn't an administrator's, or null. */
async function manageableTarget(context: NonNullable<Awaited<ReturnType<typeof adminContext>>>, personId: string) {
  if (!personId || personId === context.user.id) return null;
  const { data, error } = await context.admin.from("profile_roles").select("role").eq("user_id", personId);
  return error || !data || data.some((row) => row.role === "admin") ? null : personId;
}

function refresh() {
  revalidatePath("/settings");
  revalidatePath("/people");
}

export async function addPerson(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  const context = await adminContext();
  if (!context) return fail("Only an administrator can add people.");
  const name = text(formData, "display_name").trim();
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  if (!name || name.length > MAX_NAME_LENGTH || !email.includes("@")) return fail("Enter a name and an email address.");
  const problem = passwordProblem(password, password);
  if (problem) return fail(problem);

  // Marked confirmed so no email is sent. The new-account database trigger adds
  // the profile, the trainee role and the Foundations enrollment.
  const { error } = await context.admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { display_name: name } });
  if (error) return fail(error.message);
  refresh();
  return ok(`${name} was added. Give them the temporary password and ask them to change it in Settings.`);
}

export async function resetPassword(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  const context = await adminContext();
  if (!context) return fail("Only an administrator can reset passwords.");
  const personId = await manageableTarget(context, text(formData, "person_id"));
  if (!personId) return fail("That account can't be reset here.");
  const password = text(formData, "password");
  const problem = passwordProblem(password, password);
  if (problem) return fail(problem);
  const { error } = await context.admin.auth.admin.updateUserById(personId, { password });
  return error ? fail(error.message) : ok("Temporary password set.");
}

export async function setSignIn(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  const context = await adminContext();
  if (!context) return fail("Only an administrator can change sign-in.");
  const personId = await manageableTarget(context, text(formData, "person_id"));
  if (!personId) return fail("That account can't be changed here.");
  const block = text(formData, "block") === "true";

  const auth = await context.admin.auth.admin.updateUserById(personId, { ban_duration: block ? SIGN_IN_BLOCK : "none" });
  if (auth.error) return fail(auth.error.message);
  // Inactive profiles drop out of follow-up lists. Training records are kept.
  const profile = await context.admin.from("profiles").update({ status: block ? "inactive" : "active" }).eq("id", personId);
  refresh();
  if (profile.error) return fail("Sign-in was changed, but the profile status wasn't. Try again.");
  return ok(block ? "Sign-in turned off." : "Sign-in turned on.");
}

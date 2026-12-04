import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service-role";

export type Account = { id: string; display_name: string; email: string; is_admin: boolean; sign_in_blocked: boolean };

/** Only call for a viewer already confirmed as an administrator. Returns null when account management isn't configured. */
export async function listAccounts(): Promise<Account[] | null> {
  const client = await createServerSupabaseClient();
  const admin = createServiceRoleSupabaseClient();
  if (!client || !admin) return null;

  const [profiles, roles, users] = await Promise.all([
    client.from("profiles").select("id, display_name").order("display_name"),
    client.from("profile_roles").select("user_id").eq("role", "admin"),
    admin.auth.admin.listUsers({ perPage: 1000 }),
  ]);
  if (profiles.error || roles.error || users.error) throw new Error("Couldn't load accounts.");

  const admins = new Set((roles.data ?? []).map((row) => row.user_id));
  const auth = new Map(users.data.users.map((user) => [user.id, user]));
  return (profiles.data ?? []).map((profile) => {
    const user = auth.get(profile.id);
    const bannedUntil = user?.banned_until;
    return {
      id: profile.id,
      display_name: profile.display_name,
      email: user?.email ?? "",
      is_admin: admins.has(profile.id),
      sign_in_blocked: Boolean(bannedUntil && new Date(bannedUntil).getTime() > Date.now()),
    };
  });
}

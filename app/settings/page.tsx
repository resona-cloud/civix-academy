import { PageHeader } from "@/components/page-header";
import { AccountList, AddPersonForm, NameForm, PasswordForm } from "@/components/settings/settings-forms";
import { hasRole } from "@/lib/auth/guards";
import { requireAuth } from "@/lib/auth/session";
import { listAccounts } from "@/lib/settings/queries";

export const dynamic = "force-dynamic";

const card = "rounded-xl border border-slate-200 bg-white p-6";

export default async function SettingsPage() {
  const user = await requireAuth();
  const isAdmin = hasRole(user, "admin");
  const accounts = isAdmin ? await listAccounts() : null;
  const others = accounts?.filter((account) => account.id !== user.id && !account.is_admin) ?? [];

  return (
    <>
      <PageHeader title="Settings" description={isAdmin ? "Your account, and who can sign in." : "Your account."} />
      <div className="grid gap-6">
        <section className={card}>
          <h2 className="text-lg font-semibold">Profile</h2>
          <p className="mt-1 text-sm text-slate-500">Signed in as {user.email}</p>
          <NameForm name={user.display_name} />
        </section>
        <section className={card}>
          <h2 className="text-lg font-semibold">Password</h2>
          <PasswordForm />
        </section>
        {isAdmin && !accounts ? <section className={card}><h2 className="text-lg font-semibold">Accounts</h2><p className="mt-2 text-sm text-slate-500">Account management isn’t configured here. The server needs its Supabase service role key.</p></section> : null}
        {accounts ? (
          <>
            <section className={card}>
              <h2 className="text-lg font-semibold">Add a person</h2>
              <AddPersonForm />
            </section>
            <section className={card}>
              <h2 className="text-lg font-semibold">Accounts</h2>
              <p className="mt-1 text-sm text-slate-500">Administrator accounts, including yours, aren’t listed.</p>
              {others.length === 0 ? <p className="mt-3 text-sm text-slate-500">No other accounts yet.</p> : <AccountList accounts={others} />}
            </section>
          </>
        ) : null}
      </div>
    </>
  );
}

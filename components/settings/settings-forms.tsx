"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { addPerson, changePassword, resetPassword, setSignIn, updateName, type SettingsState } from "@/app/settings/actions";
import { MAX_NAME_LENGTH, MIN_PASSWORD_LENGTH } from "@/lib/settings/rules";
import type { Account } from "@/lib/settings/queries";

const initial: SettingsState = { error: null, message: null };
const field = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal";
const button = "justify-self-start rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50";

function Result({ state }: { state: SettingsState }) {
  if (state.error) return <p className="text-sm text-red-700" role="alert">{state.error}</p>;
  return state.message ? <p className="text-sm text-emerald-700" role="status">{state.message}</p> : null;
}

function Label({ title, children }: { title: string; children: ReactNode }) {
  return <label className="text-sm font-medium">{title}{children}</label>;
}

export function NameForm({ name }: { name: string }) {
  const [state, action, pending] = useActionState(updateName, initial);
  return (
    <form action={action} className="mt-4 grid max-w-md gap-3">
      <Label title="Display name"><input className={field} defaultValue={name} key={name} maxLength={MAX_NAME_LENGTH} name="display_name" required /></Label>
      <p className="text-xs text-slate-500">Shown to your team and printed on your certificates.</p>
      <button className={button} disabled={pending} type="submit">Save name</button>
      <Result state={state} />
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form action={action} className="mt-4 grid max-w-md gap-3">
      <Label title="Current password"><input autoComplete="current-password" className={field} name="current_password" required type="password" /></Label>
      <Label title="New password"><input autoComplete="new-password" className={field} minLength={MIN_PASSWORD_LENGTH} name="new_password" required type="password" /></Label>
      <Label title="Repeat new password"><input autoComplete="new-password" className={field} minLength={MIN_PASSWORD_LENGTH} name="confirm_password" required type="password" /></Label>
      <button className={button} disabled={pending} type="submit">Change password</button>
      <Result state={state} />
    </form>
  );
}

export function AddPersonForm() {
  const [state, action, pending] = useActionState(addPerson, initial);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state.message) form.current?.reset(); }, [state]);
  return (
    <form action={action} className="mt-4 grid max-w-md gap-3" ref={form}>
      <Label title="Name"><input className={field} maxLength={MAX_NAME_LENGTH} name="display_name" required /></Label>
      <Label title="Email"><input autoComplete="off" className={field} name="email" required type="email" /></Label>
      <Label title="Temporary password"><input autoComplete="off" className={field} minLength={MIN_PASSWORD_LENGTH} name="password" required type="text" /></Label>
      <p className="text-xs text-slate-500">No email is sent. They start as a trainee, enrolled in Resona Foundations.</p>
      <button className={button} disabled={pending} type="submit">Add person</button>
      <Result state={state} />
    </form>
  );
}

function AccountRow({ account }: { account: Account }) {
  const [resetState, reset, resetting] = useActionState(resetPassword, initial);
  const [signInState, toggle, toggling] = useActionState(setSignIn, initial);
  const blocked = account.sign_in_blocked;
  return (
    <li className="py-4">
      <p className="text-sm font-medium">{account.display_name}{blocked ? <span className="ml-2 rounded bg-rose-100 px-2 py-0.5 text-xs text-rose-800">Sign-in off</span> : null}</p>
      <p className="text-xs text-slate-500">{account.email}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <form action={reset} className="flex flex-wrap items-center gap-2">
          <input name="person_id" type="hidden" value={account.id} />
          <input aria-label={`Temporary password for ${account.display_name}`} autoComplete="off" className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" minLength={MIN_PASSWORD_LENGTH} name="password" placeholder="New temporary password" required type="text" />
          <button className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold disabled:opacity-50" disabled={resetting} type="submit">Reset password</button>
        </form>
        <form action={toggle} onSubmit={(event) => { if (!blocked && !window.confirm(`Turn off sign-in for ${account.display_name}? Their training records are kept.`)) event.preventDefault(); }}>
          <input name="person_id" type="hidden" value={account.id} />
          <input name="block" type="hidden" value={String(!blocked)} />
          <button className={`text-sm font-medium hover:underline disabled:opacity-50 ${blocked ? "text-sky-700" : "text-red-700"}`} disabled={toggling} type="submit">{blocked ? "Turn sign-in on" : "Turn sign-in off"}</button>
        </form>
      </div>
      <div className="mt-1"><Result state={resetState} /><Result state={signInState} /></div>
    </li>
  );
}

export function AccountList({ accounts }: { accounts: Account[] }) {
  return <ul className="mt-3 divide-y divide-slate-100">{accounts.map((account) => <AccountRow account={account} key={account.id} />)}</ul>;
}

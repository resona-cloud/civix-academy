"use client";

import { useActionState } from "react";
import { addMember, createCohort, createFlag, removeMember, resolveFlag, setCohortArchived, type CohortActionState } from "@/app/instructor/actions";
import type { Member } from "@/lib/cohorts/types";

const initial: CohortActionState = { error: null };
const field = "rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm";
const button = "rounded-lg bg-sky-700 px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-50";

const Problem = ({ state }: { state: CohortActionState }) => (state.error ? <p className="w-full text-sm text-red-700" role="alert">{state.error}</p> : null);

export function NewCohortForm() {
  const [state, action, pending] = useActionState(createCohort, initial);
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <label className="grid gap-1 text-xs text-slate-600">Name<input className={field} maxLength={80} name="name" required /></label>
      <label className="grid gap-1 text-xs text-slate-600">Starts<input className={field} name="start_date" required type="date" /></label>
      <label className="grid gap-1 text-xs text-slate-600">Ends<input className={field} name="end_date" required type="date" /></label>
      <button className={button} disabled={pending} type="submit">Create cohort</button>
      <Problem state={state} />
    </form>
  );
}

export function AddMemberForm({ cohortId, memberType, people, label }: { cohortId: string; memberType: "instructor" | "trainee"; people: Member[]; label: string }) {
  const [state, action, pending] = useActionState(addMember, initial);
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input name="cohort_id" type="hidden" value={cohortId} />
      <input name="member_type" type="hidden" value={memberType} />
      <select aria-label={label} className={field} defaultValue="" name="user_id" required>
        <option disabled value="">{label}</option>
        {people.map((person) => <option key={person.id} value={person.id}>{person.display_name}</option>)}
      </select>
      <button className={button} disabled={pending} type="submit">Add</button>
      <Problem state={state} />
    </form>
  );
}

export function RemoveMemberButton({ cohortId, person }: { cohortId: string; person: Member }) {
  const [state, action, pending] = useActionState(removeMember, initial);
  return (
    <form action={action} className="inline">
      <input name="cohort_id" type="hidden" value={cohortId} />
      <input name="user_id" type="hidden" value={person.id} />
      <button aria-label={`Remove ${person.display_name}`} className="text-xs font-medium text-red-700 hover:underline disabled:opacity-50" disabled={pending} type="submit">Remove</button>
      <Problem state={state} />
    </form>
  );
}

export function ArchiveButton({ cohortId, archived }: { cohortId: string; archived: boolean }) {
  const [state, action, pending] = useActionState(setCohortArchived, initial);
  return (
    <form action={action} onSubmit={(event) => { if (!archived && !window.confirm("Archive this cohort? Its managers lose access to its learners.")) event.preventDefault(); }}>
      <input name="cohort_id" type="hidden" value={cohortId} />
      <input name="archived" type="hidden" value={String(!archived)} />
      <button className="text-sm font-medium text-slate-600 hover:underline disabled:opacity-50" disabled={pending} type="submit">{archived ? "Restore" : "Archive"}</button>
      <Problem state={state} />
    </form>
  );
}

export function FlagForm({ learnerId }: { learnerId: string }) {
  const [state, action, pending] = useActionState(createFlag, initial);
  return (
    <form action={action} className="mt-4 flex flex-wrap items-center gap-2">
      <input name="learner_id" type="hidden" value={learnerId} />
      <input aria-label="Flag title" className={`${field} min-w-60 flex-1`} maxLength={120} name="title" placeholder="What needs attention?" required />
      <select aria-label="Category" className={field} defaultValue="progress" name="category">
        <option value="progress">Progress</option><option value="inactivity">Inactivity</option><option value="assessment">Assessment</option><option value="other">Other</option>
      </select>
      <select aria-label="Severity" className={field} defaultValue="medium" name="severity">
        <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
      </select>
      <textarea aria-label="Details" className={`${field} w-full`} maxLength={1000} name="description" placeholder="Details (optional). The person flagged can access this, so keep it factual." rows={2} />
      <button className={button} disabled={pending} type="submit">Add flag</button>
      <Problem state={state} />
    </form>
  );
}

export function ResolveButton({ flagId }: { flagId: string }) {
  const [state, action, pending] = useActionState(resolveFlag, initial);
  return (
    <form action={action}>
      <input name="flag_id" type="hidden" value={flagId} />
      <button className="text-sm font-medium text-sky-700 hover:underline disabled:opacity-50" disabled={pending} type="submit">Resolve</button>
      <Problem state={state} />
    </form>
  );
}

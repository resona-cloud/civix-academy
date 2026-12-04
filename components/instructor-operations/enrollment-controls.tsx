"use client";

import { useActionState } from "react";
import { assignCourse, setZoneManager, withdrawCourse, type EnrollmentActionState } from "@/app/people/[personId]/actions";
import type { AssignableCourse } from "@/lib/people/types";

const initial: EnrollmentActionState = { error: null };

export function AssignCourses({ personId, courses }: { personId: string; courses: AssignableCourse[] }) {
  const [state, action, pending] = useActionState(assignCourse, initial);
  return (
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold">Assign a course</h2>
      {courses.length === 0 ? <p className="mt-2 text-sm text-slate-500">Every published course is already assigned.</p> : null}
      <ul className="mt-3 grid gap-2">
        {courses.map((course) => (
          <li className="flex flex-wrap items-center justify-between gap-3" key={course.id}>
            <div>
              <p className="text-sm font-medium">{course.title}</p>
              {course.will_be_locked ? <p className="text-xs text-slate-500">Stays locked until Resona Foundations is complete.</p> : null}
            </div>
            <form action={action}>
              <input name="person_id" type="hidden" value={personId} />
              <input name="course_id" type="hidden" value={course.id} />
              <button className="rounded-lg bg-sky-700 px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-50" disabled={pending} type="submit">Assign</button>
            </form>
          </li>
        ))}
      </ul>
      {state.error ? <p className="mt-3 text-sm text-red-700" role="alert">{state.error}</p> : null}
    </section>
  );
}

export function WithdrawButton({ personId, courseId, courseTitle }: { personId: string; courseId: string; courseTitle: string }) {
  const [state, action, pending] = useActionState(withdrawCourse, initial);
  return (
    <form action={action} className="mt-4" onSubmit={(event) => { if (!window.confirm(`Withdraw from ${courseTitle}? Progress is kept.`)) event.preventDefault(); }}>
      <input name="person_id" type="hidden" value={personId} />
      <input name="course_id" type="hidden" value={courseId} />
      <button className="text-sm font-medium text-red-700 hover:underline disabled:opacity-50" disabled={pending} type="submit">Withdraw from course</button>
      {state.error ? <p className="mt-1 text-sm text-red-700" role="alert">{state.error}</p> : null}
    </form>
  );
}

export function ZoneManagerAccess({ personId, name, enabled }: { personId: string; name: string; enabled: boolean }) {
  const [state, action, pending] = useActionState(setZoneManager, initial);
  const question = enabled
    ? `Remove zone manager access from ${name}?`
    : `Make ${name} a zone manager? Every published course opens to them, even before Foundations is complete, and they can see learners in cohorts they lead.`;
  return (
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold">Zone manager access</h2>
      <p className="mt-1 text-sm text-slate-500">{enabled ? "This person is a zone manager. Add them to a cohort on the Instructor page." : "Lets this person lead cohorts and see their learners’ progress. It also opens every published course to them."}</p>
      <form action={action} className="mt-3" onSubmit={(event) => { if (!window.confirm(question)) event.preventDefault(); }}>
        <input name="person_id" type="hidden" value={personId} />
        <input name="enabled" type="hidden" value={String(!enabled)} />
        <button className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold disabled:opacity-50" disabled={pending} type="submit">{enabled ? "Remove access" : "Make zone manager"}</button>
      </form>
      {state.error ? <p className="mt-2 text-sm text-red-700" role="alert">{state.error}</p> : null}
    </section>
  );
}

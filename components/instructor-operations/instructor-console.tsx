import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { AddMemberForm, ArchiveButton, NewCohortForm, RemoveMemberButton } from "./cohort-forms";
import { FlagList } from "./flag-list";
import { formatWhen } from "@/lib/people/format";
import type { Cohort, InstructorOverview } from "@/lib/cohorts/types";
import type { FollowUpReason } from "@/lib/reports/build";

const reasonLabel: Record<FollowUpReason, string> = { stalled: "Stalled", exam_due: "Exam not passed", not_started: "Not started" };
const date = (value: string) => new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const card = "rounded-xl border border-slate-200 bg-white p-6";

function CohortCard({ cohort, canManage }: { cohort: Cohort; canManage: boolean }) {
  return (
    <article className={card}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{cohort.name}{cohort.archived ? <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">Archived</span> : null}</h3>
          <p className="mt-1 text-sm text-slate-500">{date(cohort.start_date)} to {date(cohort.end_date)}</p>
        </div>
        {canManage ? <ArchiveButton archived={cohort.archived} cohortId={cohort.id} /> : null}
      </div>

      {canManage ? (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Zone managers</p>
          {cohort.managers.length === 0 ? <p className="mt-1 text-sm text-slate-500">None assigned.</p> : (
            <ul className="mt-1 grid gap-1">{cohort.managers.map((person) => <li className="flex items-center gap-3 text-sm" key={person.id}>{person.display_name}<RemoveMemberButton cohortId={cohort.id} person={person} /></li>)}</ul>
          )}
          {!cohort.archived && cohort.addable_managers.length > 0 ? <div className="mt-2"><AddMemberForm cohortId={cohort.id} label="Add a zone manager" memberType="instructor" people={cohort.addable_managers} /></div> : null}
        </div>
      ) : null}

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Learners ({cohort.learners.length})</p>
        {cohort.learners.length === 0 ? <p className="mt-1 text-sm text-slate-500">No learners yet.</p> : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs text-slate-500"><tr><th className="pb-2 pr-4">Name</th><th className="pb-2 pr-4">Courses done</th><th className="pb-2 pr-4">Progress</th><th className="pb-2 pr-4">Last active</th><th className="pb-2 pr-4">Follow-ups</th>{canManage ? <th className="pb-2"><span className="sr-only">Actions</span></th> : null}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {cohort.learners.map((learner) => (
                  <tr key={learner.id}>
                    <td className="py-2 pr-4"><Link className="font-medium text-sky-700 hover:underline" href={`/people/${learner.id}`}>{learner.display_name}</Link></td>
                    <td className="py-2 pr-4">{learner.courses_completed} of {learner.courses_total}</td>
                    <td className="py-2 pr-4">{learner.average_percent === null ? "–" : `${learner.average_percent}%`}</td>
                    <td className="py-2 pr-4">{formatWhen(learner.last_active)}</td>
                    <td className="py-2 pr-4">{learner.follow_ups || "–"}</td>
                    {canManage ? <td className="py-2 text-right"><RemoveMemberButton cohortId={cohort.id} person={learner} /></td> : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {canManage && !cohort.archived && cohort.addable_learners.length > 0 ? <div className="mt-3"><AddMemberForm cohortId={cohort.id} label="Add a learner" memberType="trainee" people={cohort.addable_learners} /></div> : null}
      </div>
    </article>
  );
}

export function InstructorConsole({ overview, canManage }: { overview: InstructorOverview; canManage: boolean }) {
  const active = overview.cohorts.filter((cohort) => !cohort.archived);
  const archived = overview.cohorts.filter((cohort) => cohort.archived);
  return (
    <>
      <PageHeader title="Instructor" description={canManage ? "Group learners into cohorts, give zone managers their learners, and track who needs help." : "Your cohorts, and who in them needs help."} />
      <div className="grid gap-3 sm:grid-cols-4">
        <StatCard label="Active cohorts" value={String(active.length)} />
        <StatCard label="Learners in cohorts" value={String(overview.learner_count)} />
        <StatCard label="Follow-ups" value={String(overview.follow_ups.length)} />
        <StatCard label="Open flags" value={String(overview.flags.length)} />
      </div>

      <section className="mt-8 grid gap-4">
        <h2 className="text-xl font-semibold">Cohorts</h2>
        {canManage ? <div className={card}><NewCohortForm /><p className="mt-3 text-xs text-slate-500">A cohort controls who a zone manager can see. It doesn’t assign courses. To give someone zone manager access, open their page under People.</p></div> : null}
        {active.length === 0 ? <p className="text-sm text-slate-500">{canManage ? "No cohorts yet." : "You aren’t leading a cohort yet. An administrator can add you to one."}</p> : null}
        {active.map((cohort) => <CohortCard canManage={canManage} cohort={cohort} key={cohort.id} />)}
        {archived.length > 0 ? <details><summary className="cursor-pointer text-sm font-medium text-slate-600">Archived cohorts ({archived.length})</summary><div className="mt-3 grid gap-4">{archived.map((cohort) => <CohortCard canManage={canManage} cohort={cohort} key={cohort.id} />)}</div></details> : null}
      </section>

      <section className={`mt-8 ${card}`}>
        <h2 className="text-lg font-semibold">Open flags</h2>
        {overview.flags.length === 0 ? <p className="mt-2 text-sm text-slate-500">No open flags. Add one from a person’s page.</p> : <FlagList flags={overview.flags} />}
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <h2 className="text-lg font-semibold">Follow-ups</h2>
          {overview.follow_ups.length === 0 ? <p className="mt-2 text-sm text-slate-500">Nobody needs a follow-up.</p> : (
            <ul className="mt-3 divide-y divide-slate-100">
              {overview.follow_ups.slice(0, 10).map((item) => (
                <li className="py-2 text-sm" key={`${item.person_id}-${item.course_title}`}>
                  <Link className="font-medium text-sky-700 hover:underline" href={`/people/${item.person_id}`}>{item.display_name}</Link>
                  <span className="text-slate-600"> · {item.course_title}</span>
                  <p className="text-xs text-slate-500">{reasonLabel[item.reason]} · {item.reason === "not_started" ? "Enrolled" : "Last active"} {formatWhen(item.since)}</p>
                </li>
              ))}
            </ul>
          )}
          {overview.follow_ups.length > 10 ? <p className="mt-2 text-xs text-slate-500">Showing the 10 longest waiting of {overview.follow_ups.length}.</p> : null}
        </section>
        <section className={card}>
          <h2 className="text-lg font-semibold">Recent exam attempts</h2>
          {overview.recent_exams.length === 0 ? <p className="mt-2 text-sm text-slate-500">No exam attempts yet.</p> : (
            <ul className="mt-3 divide-y divide-slate-100">
              {overview.recent_exams.map((exam) => (
                <li className="flex justify-between gap-3 py-2 text-sm" key={`${exam.person_id}-${exam.course_title}-${exam.submitted_at}`}>
                  <div><Link className="font-medium text-sky-700 hover:underline" href={`/people/${exam.person_id}`}>{exam.display_name}</Link><p className="text-xs text-slate-500">{exam.course_title} · {formatWhen(exam.submitted_at)}</p></div>
                  <span className={exam.passed ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"}>{exam.score ?? "–"}% {exam.passed ? "passed" : "not passed"}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { formatWhen } from "@/lib/people/format";
import { STALLED_AFTER_DAYS, type FollowUpReason, type Report } from "@/lib/reports/build";

const reasons: { key: FollowUpReason; title: string; empty: string; since: string }[] = [
  { key: "stalled", title: `Stalled for more than ${STALLED_AFTER_DAYS} days`, empty: "Nobody is stalled.", since: "Last active" },
  { key: "exam_due", title: "Lessons finished, exam not passed", empty: "No exams are outstanding.", since: "Last active" },
  { key: "not_started", title: "Open but not started", empty: "Everyone with an open course has started it.", since: "Enrolled" },
];

export function ReportingDashboard({ report }: { report: Report }) {
  const { totals } = report;
  return (
    <>
      <PageHeader title="Reports" description="Course completion, exam results, and who needs a follow-up." />
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Enrollments" value={String(totals.enrollments)} />
        <StatCard label="Completed" value={String(totals.completed)} />
        <StatCard label="In progress" value={String(totals.in_progress)} />
        <StatCard label="Not started" value={String(totals.not_started)} />
        <StatCard label="Locked" value={String(totals.locked)} />
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">By course</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
              <tr><th className="pb-3 pr-4">Course</th><th className="pb-3 pr-4">Enrolled</th><th className="pb-3 pr-4">Completed</th><th className="pb-3 pr-4">In progress</th><th className="pb-3 pr-4">Not started</th><th className="pb-3 pr-4">Locked</th><th className="pb-3 pr-4">Average progress</th><th className="pb-3 pr-4">Exam passed</th><th className="pb-3">Average best score</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.courses.map((course) => (
                <tr key={course.course_id}>
                  <td className="py-3 pr-4 font-medium">{course.title}</td>
                  <td className="py-3 pr-4">{course.enrolled}</td>
                  <td className="py-3 pr-4">{course.completed}</td>
                  <td className="py-3 pr-4">{course.in_progress}</td>
                  <td className="py-3 pr-4">{course.not_started}</td>
                  <td className="py-3 pr-4">{course.locked}</td>
                  <td className="py-3 pr-4">{course.average_percent === null ? "–" : `${course.average_percent}%`}</td>
                  <td className="py-3 pr-4">{course.exam_takers ? `${course.exam_passed} of ${course.exam_takers}` : "No attempts"}</td>
                  <td className="py-3">{course.average_best_score === null ? "–" : `${course.average_best_score}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-8 grid gap-6">
        {reasons.map((reason) => {
          const items = report.follow_ups.filter((item) => item.reason === reason.key);
          return (
            <section className="rounded-xl border border-slate-200 bg-white p-6" key={reason.key}>
              <h2 className="text-lg font-semibold">{reason.title} <span className="text-slate-400">({items.length})</span></h2>
              {items.length === 0 ? <p className="mt-2 text-sm text-slate-500">{reason.empty}</p> : (
                <ul className="mt-3 divide-y divide-slate-100">
                  {items.map((item) => (
                    <li className="flex flex-wrap items-baseline justify-between gap-2 py-2 text-sm" key={`${item.person_id}-${item.course_title}`}>
                      <div>
                        <Link className="font-medium text-sky-700 hover:underline" href={`/people/${item.person_id}`}>{item.display_name}</Link>
                        <span className="text-slate-600"> · {item.course_title}</span>
                        {reason.key === "stalled" && item.current_lesson ? <p className="text-xs text-slate-500">{item.percent}% done, stopped at {item.current_lesson}</p> : null}
                      </div>
                      <span className="text-xs text-slate-500">{reason.since}: {formatWhen(item.since)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

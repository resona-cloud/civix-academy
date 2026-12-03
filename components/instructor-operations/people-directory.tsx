import Link from "next/link";
import { formatWhen, stateLabel, stateStyle } from "@/lib/people/format";
import type { PersonSummary } from "@/lib/people/types";

export function PeopleDirectory({ people }: { people: PersonSummary[] }) {
  const enrolled = people.reduce((sum, person) => sum + person.courses.length, 0);
  const inProgress = people.reduce((sum, person) => sum + person.courses.filter((course) => course.state === "in_progress").length, 0);
  const completed = people.reduce((sum, person) => sum + person.courses.filter((course) => course.state === "completed").length, 0);

  return (
    <>
      <header className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight">People</h1>
        <p className="mt-2 text-slate-600">Who is enrolled in what, and where each person is in it.</p>
      </header>
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        {[["People", people.length], ["Enrollments", enrolled], ["In progress", inProgress], ["Completed", completed]].map(([label, value]) => (
          <div className="rounded-xl border border-slate-200 bg-white p-4" key={label}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[56rem] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr><th className="px-4 py-3">Person</th><th className="px-4 py-3">Course</th><th className="px-4 py-3">Progress</th><th className="px-4 py-3">Up next / current</th><th className="px-4 py-3">Exam</th><th className="px-4 py-3">Last active</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {people.map((person) => {
              const rows = person.courses.length ? person.courses : [null];
              return rows.map((course, index) => (
                <tr className="align-top" key={`${person.id}-${course?.course_id ?? "none"}`}>
                  <td className="px-4 py-3">
                    {index === 0 ? (
                      <>
                        <Link className="font-medium text-sky-700 hover:underline" href={`/people/${person.id}`}>{person.display_name}</Link>
                        <p className="text-xs text-slate-500">{person.email}</p>
                        <p className="text-xs text-slate-400">{person.roles.join(", ") || "No role"}</p>
                      </>
                    ) : null}
                  </td>
                  {course ? (
                    <>
                      <td className="px-4 py-3">
                        <p className="font-medium">{course.course_title}</p>
                        <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${course.locked ? "bg-amber-100 text-amber-800" : stateStyle[course.state]}`}>{course.locked ? "Locked" : stateLabel[course.state]}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-2 w-36 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-sky-600" style={{ width: `${course.percent}%` }} /></div>
                        <p className="mt-1 text-xs text-slate-500">{course.completed_lessons} of {course.total_lessons} lessons ({course.percent}%)</p>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {course.current_lesson ? (<><p>{course.current_lesson.title}</p><p className="text-xs text-slate-500">{course.current_lesson.module_title}{course.current_lesson.started ? " · started" : ""}</p></>) : "Finished"}
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {course.exam.attempts.length ? `${course.exam.passed ? "Passed" : "Not passed"} · best ${course.exam.best_score ?? "–"}` : "Not taken"}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{formatWhen(course.last_active)}</td>
                    </>
                  ) : (
                    <td className="px-4 py-3 text-slate-500" colSpan={5}>Not enrolled in any course</td>
                  )}
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>
      {people.length === 0 ? <p className="mt-4 text-sm text-slate-500">No people to show.</p> : null}
    </>
  );
}

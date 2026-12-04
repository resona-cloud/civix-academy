import Link from "next/link";
import { AssignCourses, WithdrawButton, ZoneManagerAccess } from "./enrollment-controls";
import { FlagForm } from "./cohort-forms";
import { FlagList } from "./flag-list";
import type { Flag } from "@/lib/cohorts/types";
import { formatWhen, stateLabel, stateStyle } from "@/lib/people/format";
import type { LessonStatus, PersonDetail } from "@/lib/people/types";

const lessonMark: Record<LessonStatus, string> = { completed: "bg-emerald-500", in_progress: "bg-sky-500", not_started: "bg-slate-300" };
const lessonText: Record<LessonStatus, string> = { completed: "Completed", in_progress: "In progress", not_started: "Not started" };

export function LearnerProfile({ person, canManage, isSelf, flags }: { person: PersonDetail; canManage: boolean; isSelf: boolean; flags: Omit<Flag, "learner_name">[] }) {
  return (
    <>
      <Link className="text-sm font-medium text-sky-700" href="/people">← All people</Link>
      <header className="mt-3 rounded-2xl bg-slate-950 p-7 text-white">
        <h1 className="text-2xl font-semibold">{person.display_name}</h1>
        <p className="mt-1 text-slate-300">{person.email}</p>
        <p className="mt-3 text-sm text-slate-400">Roles: {person.roles.join(", ") || "none"} · Last active: {formatWhen(person.last_active)}</p>
      </header>
      {isSelf ? null : (
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Flags</h2>
          {flags.length === 0 ? <p className="mt-1 text-sm text-slate-500">No open flags.</p> : <FlagList flags={flags} />}
          <FlagForm learnerId={person.id} />
        </section>
      )}
      {canManage ? <AssignCourses courses={person.assignable} personId={person.id} /> : null}
      {canManage && !person.roles.includes("admin") ? <ZoneManagerAccess enabled={person.roles.includes("zone_manager")} name={person.display_name} personId={person.id} /> : null}
      {person.courses.length === 0 ? <p className="mt-6 text-slate-600">Not enrolled in any course.</p> : null}
      <div className="mt-6 grid gap-6">
        {person.courses.map((course) => (
          <section className="rounded-xl border border-slate-200 bg-white p-6" key={course.course_id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{course.course_title}</h2>
                <p className="mt-1 text-sm text-slate-500">Enrolled {formatWhen(course.enrolled_at)} · Last active {formatWhen(course.last_active)}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${course.locked ? "bg-amber-100 text-amber-800" : stateStyle[course.state]}`}>{course.locked ? "Locked until Foundations is complete" : stateLabel[course.state]}</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-sky-600" style={{ width: `${course.percent}%` }} /></div>
            <p className="mt-1 text-sm text-slate-600">{course.completed_lessons} of {course.total_lessons} lessons complete ({course.percent}%)</p>
            <p className="mt-3 text-sm"><span className="font-medium">{course.current_lesson?.started ? "Currently on:" : "Up next:"}</span> {course.current_lesson ? `${course.current_lesson.title} (${course.current_lesson.module_title})` : "Course finished"}</p>
            <p className="mt-1 text-sm"><span className="font-medium">Exam:</span> {course.exam.attempts.length ? course.exam.attempts.map((attempt) => `Attempt ${attempt.attempt_number}: ${attempt.score ?? "–"}${attempt.passed ? " (passed)" : ""}`).join(" · ") : "Not taken"}</p>
            {course.certificate ? <p className="mt-1 text-sm"><span className="font-medium">Certificate:</span> <Link className="text-sky-700" href={`/certifications/${course.certificate.id}`}>{course.certificate.certificate_number}</Link>{course.certificate.status === "revoked" ? " (revoked)" : ""}</p> : null}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {course.modules.map((module) => (
                <div key={module.id}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{module.title}</p>
                  <ul className="mt-2 grid gap-1.5">
                    {module.lessons.map((lesson) => (
                      <li className="flex items-center gap-2 text-sm" key={lesson.id}>
                        <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${lessonMark[lesson.status]}`} />
                        <span className={lesson.status === "not_started" ? "text-slate-500" : "text-slate-800"}>{lesson.title}</span>
                        <span className="sr-only">{lessonText[lesson.status]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {canManage && !course.required ? <WithdrawButton courseId={course.course_id} courseTitle={course.course_title} personId={person.id} /> : null}
          </section>
        ))}
      </div>
    </>
  );
}

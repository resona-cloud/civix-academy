import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { formatIssued } from "@/lib/certifications/format";
import type { CourseCertification } from "@/lib/certifications/queries";

function Requirement({ met, label }: { met: boolean; label: string }) {
  return (
    <li className="flex items-center gap-2">
      <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${met ? "bg-emerald-500" : "bg-slate-300"}`} />
      <span>{label}</span>
      <span className="sr-only">{met ? "Met" : "Not met"}</span>
    </li>
  );
}

export function CertificationList({ items }: { items: CourseCertification[] }) {
  return (
    <>
      <PageHeader title="Certifications" description="Each course has its own certificate. Finish every lesson and score 80% or higher on the course exam. Certificates don't expire." />
      {items.length === 0 ? <p className="text-sm text-slate-500">You have no assigned courses yet.</p> : null}
      <div className="grid gap-4">
        {items.map((item) => {
          const lessonsDone = item.total_lessons > 0 && item.completed_lessons === item.total_lessons;
          const revoked = item.certificate?.status === "revoked";
          return (
            <section className="rounded-xl border border-slate-200 bg-white p-6" key={item.course_id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-xl font-semibold">{item.course_title}</h2>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${revoked ? "bg-rose-100 text-rose-800" : item.certificate ? "bg-emerald-100 text-emerald-800" : item.locked ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                  {revoked ? "Revoked" : item.certificate ? "Certified" : item.locked ? "Locked" : "Not yet earned"}
                </span>
              </div>
              {item.certificate ? (
                <p className="mt-3 text-sm text-slate-600">
                  Issued {formatIssued(item.certificate.issued_at)} · {item.certificate.certificate_number} · <Link className="font-semibold text-sky-700" href={`/certifications/${item.certificate.id}`}>View certificate</Link>
                </p>
              ) : item.locked ? (
                <p className="mt-3 text-sm text-slate-600">Opens once Resona Foundations is complete.</p>
              ) : (
                <>
                  <ul className="mt-4 grid gap-2 text-sm text-slate-700">
                    <Requirement label={`Lessons: ${item.completed_lessons} of ${item.total_lessons} complete`} met={lessonsDone} />
                    <Requirement label={item.exam ? `Exam: ${item.exam.passing_score}% to pass${item.exam.best_score === null ? ", not taken" : `, best score ${item.exam.best_score}%`}` : "Exam: not available yet"} met={item.exam?.passed ?? false} />
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-sky-700">
                    {!lessonsDone ? <Link href={`/training/${item.course_id}`}>Go to course -&gt;</Link> : null}
                    {item.exam && !item.exam.passed ? <Link href={`/study/assessments/${item.exam.id}`}>Take the exam -&gt;</Link> : null}
                  </div>
                </>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

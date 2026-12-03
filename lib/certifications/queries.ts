import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getLockedCourseIds } from "@/lib/training/queries";

export type Certificate = { id: string; certificate_number: string; status: string; issued_at: string };

export type CourseCertification = {
  course_id: string;
  course_title: string;
  locked: boolean;
  total_lessons: number;
  completed_lessons: number;
  exam: { id: string; passing_score: number; best_score: number | null; passed: boolean } | null;
  certificate: Certificate | null;
};

export type CertificateDetail = Certificate & { title: string; holder: string };

type CourseRow = { id: string; title: string; position: number; certification_id: string | null; modules: { lessons: { id: string }[] }[] };

// The signed-in user's own certificate standing, one entry per course they are
// enrolled in or already hold a certificate for. Every query filters by user id
// because admins can otherwise read everyone's rows.
export async function getMyCertifications(): Promise<CourseCertification[]> {
  const client = await createServerSupabaseClient();
  if (!client) return [];
  const { data: { user } } = await client.auth.getUser();
  if (!user) return [];

  const [courses, enrollments, certificates, progress, assessments, attempts] = await Promise.all([
    client.from("courses").select("id, title, position, certification_id, modules ( lessons ( id ) )").eq("status", "published").order("position"),
    client.from("enrollments").select("course_id").eq("user_id", user.id).neq("status", "withdrawn"),
    client.from("certificates").select("id, certification_id, certificate_number, status, issued_at").eq("user_id", user.id),
    client.from("user_progress").select("lesson_id").eq("user_id", user.id).eq("status", "completed").limit(1000),
    client.from("assessments").select("id, course_id, passing_score").eq("assessment_type", "exam").eq("status", "published"),
    client.from("assessment_attempts").select("assessment_id, score, passed").eq("user_id", user.id),
  ]);
  const failed = [courses, enrollments, certificates, progress, assessments, attempts].find((result) => result.error);
  if (failed?.error) throw new Error(`Couldn't load certifications: ${failed.error.message}`);

  const enrolled = new Set((enrollments.data ?? []).map((row) => row.course_id));
  const completed = new Set((progress.data ?? []).map((row) => row.lesson_id));
  const mine = ((courses.data ?? []) as unknown as CourseRow[])
    .map((course) => ({ course, certificate: (certificates.data ?? []).find((item) => item.certification_id === course.certification_id) ?? null }))
    .filter(({ course, certificate }) => enrolled.has(course.id) || certificate);
  const locked = await getLockedCourseIds(mine.map(({ course }) => course.id));

  return mine.map(({ course, certificate }) => {
    const lessons = course.modules.flatMap((module) => module.lessons);
    const exam = (assessments.data ?? []).find((item) => item.course_id === course.id);
    const taken = exam ? (attempts.data ?? []).filter((item) => item.assessment_id === exam.id) : [];
    const scores = taken.map((item) => item.score).filter((score): score is number => score !== null);
    return {
      course_id: course.id,
      course_title: course.title,
      locked: locked.has(course.id),
      total_lessons: lessons.length,
      completed_lessons: lessons.filter((lesson) => completed.has(lesson.id)).length,
      exam: exam ? { id: exam.id, passing_score: exam.passing_score ?? 80, best_score: scores.length ? Math.max(...scores) : null, passed: taken.some((item) => item.passed) } : null,
      certificate,
    };
  });
}

// RLS limits this to the holder and admins.
export async function getCertificate(certificateId: string): Promise<CertificateDetail | null> {
  const client = await createServerSupabaseClient();
  if (!client) return null;
  const { data } = await client.from("certificates").select("id, user_id, certificate_number, status, issued_at, certifications ( title )").eq("id", certificateId).maybeSingle();
  if (!data) return null;
  const { data: profile } = await client.from("profiles").select("display_name").eq("id", data.user_id).maybeSingle();
  return {
    id: data.id,
    certificate_number: data.certificate_number,
    status: data.status,
    issued_at: data.issued_at,
    title: (data.certifications as { title: string } | null)?.title ?? "Certificate",
    holder: profile?.display_name ?? "CIVIX learner",
  };
}

import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service-role";
import type { CourseProgress, LessonStatus, PersonDetail, PersonSummary } from "./types";

type LessonRef = { id: string; title: string; position: number; is_check: boolean };
type ModuleRef = { id: string; title: string; position: number; lessons: LessonRef[] };
type CourseRef = { id: string; slug: string; title: string; modules: ModuleRef[] };

type Snapshot = {
  people: { id: string; display_name: string; classification: string | null; status: string }[];
  roles: Map<string, string[]>;
  emails: Map<string, string>;
  courses: CourseRef[];
  enrollments: { user_id: string; course_id: string; status: string; enrolled_at: string }[];
  progress: Map<string, { status: string; completed_at: string | null; updated_at: string }>;
  attempts: { user_id: string; assessment_id: string; score: number | null; passed: boolean | null; attempt_number: number; submitted_at: string | null; started_at: string }[];
  assessments: Map<string, { course_id: string; assessment_type: string; passing_score: number | null }>;
};

const byPosition = <T extends { position: number }>(items: readonly T[]) => [...items].sort((a, b) => a.position - b.position);

// RLS decides what the signed-in viewer can see: admins get everyone,
// zone managers only their assigned learners.
async function loadSnapshot(onlyUserId?: string): Promise<Snapshot | null> {
  const client = await createServerSupabaseClient();
  if (!client) return null;

  const scope = <T extends { eq: (column: string, value: string) => T }>(query: T) => (onlyUserId ? query.eq("user_id", onlyUserId) : query);

  const [profiles, roles, courses, enrollments, progress, attempts, assessments] = await Promise.all([
    onlyUserId
      ? client.from("profiles").select("id, display_name, classification, status").eq("id", onlyUserId)
      : client.from("profiles").select("id, display_name, classification, status").order("display_name"),
    scope(client.from("profile_roles").select("user_id, role")),
    client.from("courses").select("id, slug, title, position, modules ( id, title, position, lessons ( id, title, position, is_check ) )").order("position"),
    scope(client.from("enrollments").select("user_id, course_id, status, enrolled_at")),
    scope(client.from("user_progress").select("user_id, lesson_id, status, completed_at, updated_at").limit(5000)),
    scope(client.from("assessment_attempts").select("user_id, assessment_id, score, passed, attempt_number, submitted_at, started_at")),
    client.from("assessments").select("id, course_id, assessment_type, passing_score"),
  ]);

  const roleMap = new Map<string, string[]>();
  for (const row of roles.data ?? []) roleMap.set(row.user_id, [...(roleMap.get(row.user_id) ?? []), row.role]);

  const progressMap = new Map<string, { status: string; completed_at: string | null; updated_at: string }>();
  for (const row of progress.data ?? []) progressMap.set(`${row.user_id}:${row.lesson_id}`, row);

  // Emails live in auth.users, which only the service role can read. This module is
  // server-only and only reachable from role-gated pages.
  const emails = new Map<string, string>();
  const admin = createServiceRoleSupabaseClient();
  if (admin) {
    const { data } = await admin.auth.admin.listUsers({ perPage: 1000 });
    for (const user of data?.users ?? []) if (user.email) emails.set(user.id, user.email);
  }

  return {
    people: profiles.data ?? [],
    roles: roleMap,
    emails,
    courses: ((courses.data ?? []) as unknown as CourseRef[]).map((course) => ({
      ...course,
      modules: byPosition(course.modules ?? []).map((module) => ({ ...module, lessons: byPosition(module.lessons ?? []) })),
    })),
    enrollments: enrollments.data ?? [],
    progress: progressMap,
    attempts: attempts.data ?? [],
    assessments: new Map((assessments.data ?? []).map((item) => [item.id, item])),
  };
}

function courseProgressFor(snapshot: Snapshot, userId: string, enrollment: Snapshot["enrollments"][number]): CourseProgress | null {
  const course = snapshot.courses.find((item) => item.id === enrollment.course_id);
  if (!course) return null;

  let lastActive: string | null = null;
  let currentLesson: CourseProgress["current_lesson"] = null;
  let completed = 0;
  let total = 0;

  const modules = course.modules.map((module) => ({
    id: module.id,
    title: module.title,
    lessons: module.lessons.map((lesson) => {
      const row = snapshot.progress.get(`${userId}:${lesson.id}`);
      const status: LessonStatus = row?.status === "completed" ? "completed" : row?.status === "in_progress" ? "in_progress" : "not_started";
      total += 1;
      if (status === "completed") completed += 1;
      if (row && (!lastActive || row.updated_at > lastActive)) lastActive = row.updated_at;
      if (!currentLesson && status !== "completed") currentLesson = { title: lesson.title, module_title: module.title, started: status === "in_progress" };
      return { id: lesson.id, title: lesson.title, is_check: lesson.is_check, status, completed_at: row?.completed_at ?? null };
    }),
  }));

  const examIds = [...snapshot.assessments.entries()].filter(([, a]) => a.course_id === course.id && a.assessment_type === "exam").map(([id]) => id);
  const examAttempts = snapshot.attempts
    .filter((attempt) => attempt.user_id === userId && examIds.includes(attempt.assessment_id) && attempt.submitted_at)
    .sort((a, b) => a.attempt_number - b.attempt_number)
    .map((attempt) => ({ attempt_number: attempt.attempt_number, score: attempt.score, passed: attempt.passed, submitted_at: attempt.submitted_at as string }));
  const bestScore = examAttempts.reduce<number | null>((best, attempt) => (attempt.score !== null && (best === null || attempt.score > best) ? attempt.score : best), null);

  return {
    course_id: course.id,
    course_title: course.title,
    enrolled_at: enrollment.enrolled_at,
    total_lessons: total,
    completed_lessons: completed,
    percent: total ? Math.round((completed / total) * 100) : 0,
    state: total > 0 && completed === total ? "completed" : completed > 0 || lastActive ? "in_progress" : "not_started",
    current_lesson: currentLesson,
    last_active: lastActive,
    exam: { attempts: examAttempts, best_score: bestScore, passed: examAttempts.some((attempt) => attempt.passed) },
    modules,
  };
}

function personFrom(snapshot: Snapshot, person: Snapshot["people"][number]): PersonDetail {
  const courses = snapshot.enrollments
    .filter((enrollment) => enrollment.user_id === person.id)
    .map((enrollment) => courseProgressFor(snapshot, person.id, enrollment))
    .filter((item): item is CourseProgress => item !== null);
  const lastActive = courses.reduce<string | null>((latest, course) => (course.last_active && (!latest || course.last_active > latest) ? course.last_active : latest), null);
  return {
    id: person.id,
    display_name: person.display_name,
    email: snapshot.emails.get(person.id) ?? "",
    status: person.status,
    roles: snapshot.roles.get(person.id) ?? [],
    last_active: lastActive,
    courses,
  };
}

export async function listPeople(): Promise<PersonSummary[]> {
  const snapshot = await loadSnapshot();
  if (!snapshot) return [];
  return snapshot.people.map((person) => {
    const { courses, ...rest } = personFrom(snapshot, person);
    return { ...rest, courses: courses.map(({ modules: _modules, ...course }) => course) };
  });
}

export async function getPerson(personId: string): Promise<PersonDetail | null> {
  const snapshot = await loadSnapshot(personId);
  const person = snapshot?.people[0];
  return snapshot && person ? personFrom(snapshot, person) : null;
}

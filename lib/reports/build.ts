import type { PersonSummary } from "@/lib/people/types";

/** An in-progress course with no activity for this many days counts as stalled. */
export const STALLED_AFTER_DAYS = 14;

export type CourseRef = { id: string; title: string };

export type CourseReport = {
  course_id: string;
  title: string;
  enrolled: number;
  completed: number;
  in_progress: number;
  not_started: number;
  locked: number;
  average_percent: number | null;
  exam_takers: number;
  exam_passed: number;
  average_best_score: number | null;
};

export type FollowUpReason = "stalled" | "not_started" | "exam_due";

export type FollowUp = {
  person_id: string;
  display_name: string;
  course_title: string;
  reason: FollowUpReason;
  percent: number;
  current_lesson: string | null;
  /** Last activity, or the enrollment date for a course that was never started. */
  since: string;
};

export type Report = {
  totals: { people: number; enrollments: number; completed: number; in_progress: number; not_started: number; locked: number };
  courses: CourseReport[];
  follow_ups: FollowUp[];
};

const average = (values: number[]) => (values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null);

// Locked enrollments are counted on their own: nobody can start them yet, so
// they are neither "not started" nor part of average progress.
export function buildReport(people: PersonSummary[], courses: CourseRef[], now: Date = new Date()): Report {
  const rows = people.flatMap((person) => person.courses.map((course) => ({ person, course })));
  const stalledBefore = new Date(now.getTime() - STALLED_AFTER_DAYS * 86_400_000).getTime();

  const courseReports = courses.map((ref) => {
    const enrolled = rows.filter((row) => row.course.course_id === ref.id).map((row) => row.course);
    const open = enrolled.filter((course) => !course.locked);
    const takers = enrolled.filter((course) => course.exam.attempts.length > 0);
    return {
      course_id: ref.id,
      title: ref.title,
      enrolled: enrolled.length,
      completed: open.filter((course) => course.state === "completed").length,
      in_progress: open.filter((course) => course.state === "in_progress").length,
      not_started: open.filter((course) => course.state === "not_started").length,
      locked: enrolled.length - open.length,
      average_percent: average(open.map((course) => course.percent)),
      exam_takers: takers.length,
      exam_passed: takers.filter((course) => course.exam.passed).length,
      average_best_score: average(takers.map((course) => course.exam.best_score).filter((score): score is number => score !== null)),
    };
  });

  const followUps: FollowUp[] = [];
  for (const { person, course } of rows) {
    if (course.locked || person.status !== "active") continue;
    let reason: FollowUpReason | null = null;
    if (course.state === "not_started") reason = "not_started";
    else if (course.state === "completed" && course.exam.available && !course.exam.passed) reason = "exam_due";
    else if (course.state === "in_progress" && course.last_active && new Date(course.last_active).getTime() < stalledBefore) reason = "stalled";
    if (!reason) continue;
    followUps.push({
      person_id: person.id,
      display_name: person.display_name,
      course_title: course.course_title,
      reason,
      percent: course.percent,
      current_lesson: course.current_lesson?.title ?? null,
      since: course.last_active ?? course.enrolled_at,
    });
  }
  followUps.sort((a, b) => a.since.localeCompare(b.since));

  const sum = (key: "enrolled" | "completed" | "in_progress" | "not_started" | "locked") => courseReports.reduce((total, course) => total + course[key], 0);
  return {
    totals: { people: people.length, enrollments: sum("enrolled"), completed: sum("completed"), in_progress: sum("in_progress"), not_started: sum("not_started"), locked: sum("locked") },
    courses: courseReports,
    follow_ups: followUps,
  };
}

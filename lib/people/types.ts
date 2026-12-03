export type LessonStatus = "not_started" | "in_progress" | "completed";

export type CourseProgress = {
  course_id: string;
  course_title: string;
  required: boolean;
  certificate: { id: string; certificate_number: string; status: string } | null;
  locked: boolean;
  enrolled_at: string;
  total_lessons: number;
  completed_lessons: number;
  percent: number;
  state: "not_started" | "in_progress" | "completed";
  current_lesson: { title: string; module_title: string; started: boolean } | null;
  last_active: string | null;
  exam: { available: boolean; attempts: { attempt_number: number; score: number | null; passed: boolean | null; submitted_at: string }[]; best_score: number | null; passed: boolean };
  modules: { id: string; title: string; lessons: { id: string; title: string; is_check: boolean; status: LessonStatus; completed_at: string | null }[] }[];
};

export type AssignableCourse = { id: string; title: string; will_be_locked: boolean };

export type PersonDetail = {
  id: string;
  display_name: string;
  email: string;
  status: string;
  roles: string[];
  last_active: string | null;
  courses: CourseProgress[];
  assignable: AssignableCourse[];
};

export type PersonSummary = Omit<PersonDetail, "courses" | "assignable"> & { courses: Omit<CourseProgress, "modules">[] };

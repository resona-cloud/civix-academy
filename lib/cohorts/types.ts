import type { FollowUp } from "@/lib/reports/build";

export type Member = { id: string; display_name: string };

export type CohortLearner = Member & {
  courses_completed: number;
  courses_total: number;
  average_percent: number | null;
  last_active: string | null;
  follow_ups: number;
};

export type Cohort = {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  archived: boolean;
  managers: Member[];
  learners: CohortLearner[];
  /** People who could still be added. Empty for anyone who isn't an admin. */
  addable_learners: Member[];
  addable_managers: Member[];
};

export type Flag = {
  id: string;
  learner_id: string;
  learner_name: string;
  category: string;
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
  created_at: string;
};

export type ExamResult = { person_id: string; display_name: string; course_title: string; score: number | null; passed: boolean | null; submitted_at: string };

export type InstructorOverview = {
  cohorts: Cohort[];
  learner_count: number;
  follow_ups: FollowUp[];
  flags: Flag[];
  recent_exams: ExamResult[];
};

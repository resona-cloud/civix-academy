import "server-only";

import { listPeople } from "@/lib/people/queries";
import type { PersonSummary } from "@/lib/people/types";
import { buildReport } from "@/lib/reports/build";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Cohort, CohortLearner, Flag, InstructorOverview, Member } from "./types";

const empty: InstructorOverview = { cohorts: [], learner_count: 0, follow_ups: [], flags: [], recent_exams: [] };
const severityRank = { high: 0, medium: 1, low: 2 } as const;
const byName = <T extends Member>(items: T[]) => items.sort((a, b) => a.display_name.localeCompare(b.display_name));
const member = (person: PersonSummary): Member => ({ id: person.id, display_name: person.display_name });

function learnerSummary(person: PersonSummary): CohortLearner {
  const open = person.courses.filter((course) => !course.locked);
  return {
    ...member(person),
    courses_completed: open.filter((course) => course.state === "completed").length,
    courses_total: person.courses.length,
    average_percent: open.length ? Math.round(open.reduce((sum, course) => sum + course.percent, 0) / open.length) : null,
    last_active: person.last_active,
    follow_ups: buildReport([person], []).follow_ups.length,
  };
}

export async function listOpenFlags(learnerId?: string): Promise<Omit<Flag, "learner_name">[]> {
  const client = await createServerSupabaseClient();
  if (!client) return [];
  let query = client.from("risk_flags").select("id, learner_id, category, severity, title, description, created_at").neq("status", "resolved").order("created_at", { ascending: false });
  if (learnerId) query = query.eq("learner_id", learnerId);
  const { data, error } = await query;
  if (error) throw new Error(`Couldn't load flags: ${error.message}`);
  return (data ?? []).sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);
}

// RLS limits the people, progress and flags returned. The membership filter below
// additionally keeps a zone manager to the cohorts they lead.
export async function getInstructorOverview(viewer: { id: string; isAdmin: boolean }): Promise<InstructorOverview> {
  const client = await createServerSupabaseClient();
  if (!client) return empty;

  const [people, cohorts, memberships, flags] = await Promise.all([
    listPeople(),
    client.from("cohorts").select("id, name, start_date, end_date, status").order("start_date", { ascending: false }),
    client.from("cohort_members").select("cohort_id, user_id, member_type"),
    listOpenFlags(),
  ]);
  if (cohorts.error || memberships.error) throw new Error("Couldn't load cohorts.");

  const peopleById = new Map(people.map((person) => [person.id, person]));
  const rows = memberships.data ?? [];
  const visible = (cohorts.data ?? []).filter((cohort) =>
    viewer.isAdmin || (cohort.status !== "archived" && rows.some((row) => row.cohort_id === cohort.id && row.user_id === viewer.id && row.member_type === "instructor")),
  );

  const result: Cohort[] = visible.map((cohort) => {
    const inCohort = rows.filter((row) => row.cohort_id === cohort.id);
    const taken = new Set(inCohort.map((row) => row.user_id));
    const of = (type: "instructor" | "trainee") => inCohort.filter((row) => row.member_type === type).map((row) => peopleById.get(row.user_id)).filter((person): person is PersonSummary => Boolean(person));
    const addable = viewer.isAdmin ? people.filter((person) => !taken.has(person.id) && person.status === "active") : [];
    return {
      id: cohort.id,
      name: cohort.name,
      start_date: cohort.start_date,
      end_date: cohort.end_date,
      archived: cohort.status === "archived",
      // A zone manager can't read co-managers' profiles, so only they themselves list.
      managers: byName(of("instructor").map(member)),
      learners: byName(of("trainee").map(learnerSummary)),
      addable_learners: byName(addable.map(member)),
      addable_managers: byName(addable.filter((person) => person.roles.includes("zone_manager")).map(member)),
    };
  });

  const learnerIds = new Set(result.filter((cohort) => !cohort.archived).flatMap((cohort) => cohort.learners.map((learner) => learner.id)));
  // Admins oversee everyone, grouped or not; managers only their cohort learners.
  const scoped = viewer.isAdmin ? people : people.filter((person) => learnerIds.has(person.id));
  const scopedIds = new Set(scoped.map((person) => person.id));

  return {
    cohorts: result,
    learner_count: learnerIds.size,
    follow_ups: buildReport(scoped, []).follow_ups,
    flags: flags.filter((flag) => scopedIds.has(flag.learner_id)).map((flag) => ({ ...flag, learner_name: peopleById.get(flag.learner_id)?.display_name ?? "Unknown" })),
    recent_exams: scoped
      .flatMap((person) => person.courses.flatMap((course) => course.exam.attempts.map((attempt) => ({ person_id: person.id, display_name: person.display_name, course_title: course.course_title, score: attempt.score, passed: attempt.passed, submitted_at: attempt.submitted_at }))))
      .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))
      .slice(0, 8),
  };
}

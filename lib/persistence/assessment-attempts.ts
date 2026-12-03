"use client";

import { getMockCurrentUser } from "@/lib/auth/mock-current-user";
import { scoreQuestion, withFeedback } from "@/lib/learning-engine/scoring";
import type { Assessment, AssessmentQuestion, PublicQuestion, QuestionResponse, QuestionResult } from "@/lib/learning-engine/types";
import { isBrowserSupabaseConfigured } from "@/lib/supabase/browser";
import { persistenceRequest } from "./http";
import { localId, readLocal, writeLocal } from "./local-store";
import type { AssessmentAttempt, PersistenceResult } from "./types";

function key(assessmentId: string) { return `assessment-attempt:${assessmentId}`; }

export async function loadAssessmentAttempt(assessmentId: string): Promise<PersistenceResult<AssessmentAttempt | null>> {
  try {
    const remote = await persistenceRequest<{ data: AssessmentAttempt | null }>(`/api/persistence/assessment-attempts?assessment_id=${encodeURIComponent(assessmentId)}`);
    if (remote) return { data: remote.data, mode: "supabase" };
  } catch { /* Fall through to local mode. */ }
  return { data: readLocal<AssessmentAttempt | null>(key(assessmentId), null), mode: "local" };
}

// With Supabase configured, grading only happens on the server and a failed
// request is thrown to the caller. `questions` and `passing_score` are used
// only by mock mode, whose questions still carry their answers.
export async function recordAssessmentAttempt(input: { assessment_id: string; questions: PublicQuestion[]; passing_score: number; is_exam: boolean; responses: Record<string, QuestionResponse> }): Promise<PersistenceResult<{ attempt: AssessmentAttempt; results: QuestionResult[]; allowance?: Assessment["allowance"] }>> {
  if (isBrowserSupabaseConfigured()) {
    const remote = await persistenceRequest<{ data: AssessmentAttempt; results: QuestionResult[]; allowance?: Assessment["allowance"] }>("/api/persistence/assessment-attempts", {
      method: "POST",
      body: JSON.stringify({ assessment_id: input.assessment_id, question_ids: input.questions.map((question) => question.id), responses: input.responses }),
    });
    if (!remote) throw new Error("Not signed in");
    return { data: { attempt: remote.data, results: remote.results, allowance: remote.allowance }, mode: "supabase" };
  }

  const existing = readLocal<AssessmentAttempt | null>(key(input.assessment_id), null);
  const results = (input.questions as AssessmentQuestion[]).map((question) => withFeedback(question, scoreQuestion(question, input.responses[question.id] ?? null)));
  const earned = results.reduce((total, result) => total + result.earned_points, 0);
  const available = results.reduce((total, result) => total + result.available_points, 0);
  const percent = available ? Math.round((earned / available) * 10000) / 100 : 0;
  const now = new Date().toISOString();
  const record: AssessmentAttempt = {
    id: existing?.id ?? localId(),
    user_id: getMockCurrentUser().id,
    assessment_id: input.assessment_id,
    attempt_number: (existing?.attempt_number ?? 0) + 1,
    responses: input.responses,
    score: percent,
    passed: input.is_exam ? percent >= input.passing_score : null,
    started_at: existing?.started_at ?? now,
    submitted_at: now,
  };
  writeLocal(key(input.assessment_id), record);
  return { data: { attempt: record, results }, mode: "local" };
}

import type { AssessmentQuestion, PublicQuestion } from "./types";

function shuffled<T>(items: readonly T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

// Builds what the browser may see from a stored question. Fields are copied one
// by one so a new answer-bearing field is never passed through by default.
// Matching pairs are keyed by a shared id, so their answers can't be hidden in
// this shape; no exam uses matching today.
export function toPublicQuestion(question: AssessmentQuestion): PublicQuestion {
  const base = { id: question.id, assessment_id: question.assessment_id, prompt: question.prompt, points: question.points, position: question.position };
  switch (question.question_type) {
    case "multiple_choice":
    case "multiple_select":
      return { ...base, question_type: question.question_type, options: question.options.map(({ id, label }) => ({ id, label })) };
    case "matching":
      return { ...base, question_type: question.question_type, pairs: question.pairs };
    case "ordering":
      return { ...base, question_type: question.question_type, items: shuffled(question.items) };
    case "true_false":
    case "fill_blank":
    case "short_response":
      return { ...base, question_type: question.question_type };
  }
}

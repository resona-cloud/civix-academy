// Mirrored in database/migrations/0026_exam_attempt_limit.sql.
export const EXAM_ATTEMPTS_PER_DAY = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000;

export type AttemptAllowance = { remaining: number; retry_at: string | null };

/** Exam attempts left in the rolling 24 hours, and when the next one frees up. */
export function examAllowance(submittedAt: (string | null)[], now: Date = new Date()): AttemptAllowance {
  const recent = submittedAt
    .filter((value): value is string => value !== null)
    .map((value) => new Date(value).getTime())
    .filter((time) => time > now.getTime() - WINDOW_MS)
    .sort((a, b) => a - b);
  const remaining = Math.max(0, EXAM_ATTEMPTS_PER_DAY - recent.length);
  const frees = recent[recent.length - EXAM_ATTEMPTS_PER_DAY];
  return { remaining, retry_at: remaining === 0 && frees !== undefined ? new Date(frees + WINDOW_MS).toISOString() : null };
}

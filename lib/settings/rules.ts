export const MIN_PASSWORD_LENGTH = 10;
export const MAX_NAME_LENGTH = 80;
/** Supabase has no "ban forever"; this is roughly a century. */
export const SIGN_IN_BLOCK = "876000h";

export function passwordProblem(password: string, confirm: string) {
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  if (password !== confirm) return "The two passwords don't match.";
  return null;
}

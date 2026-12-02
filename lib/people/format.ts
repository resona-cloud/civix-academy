export function formatWhen(iso: string | null) {
  if (!iso) return "No activity yet";
  const date = new Date(iso);
  const days = Math.floor((Date.now() - date.getTime()) / 86_400_000);
  const label = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  if (days <= 0) return `Today (${label})`;
  if (days === 1) return `Yesterday (${label})`;
  if (days < 30) return `${days} days ago (${label})`;
  return label;
}

export const stateLabel = { not_started: "Not started", in_progress: "In progress", completed: "Completed" } as const;
export const stateStyle = {
  not_started: "bg-slate-100 text-slate-600",
  in_progress: "bg-sky-100 text-sky-800",
  completed: "bg-emerald-100 text-emerald-800",
} as const;

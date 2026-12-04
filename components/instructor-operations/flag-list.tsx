import Link from "next/link";
import { ResolveButton } from "./cohort-forms";
import { formatWhen } from "@/lib/people/format";
import type { Flag } from "@/lib/cohorts/types";

const severityStyle = { low: "bg-sky-100 text-sky-800", medium: "bg-amber-100 text-amber-800", high: "bg-rose-100 text-rose-800" } as const;

export function FlagList({ flags }: { flags: (Omit<Flag, "learner_name"> & { learner_name?: string })[] }) {
  return (
    <ul className="mt-3 divide-y divide-slate-100">
      {flags.map((flag) => (
        <li className="flex flex-wrap items-start justify-between gap-3 py-3" key={flag.id}>
          <div>
            <p className="text-sm font-medium"><span className={`mr-2 rounded px-2 py-0.5 text-xs capitalize ${severityStyle[flag.severity]}`}>{flag.severity}</span>{flag.title}</p>
            {flag.description ? <p className="mt-1 text-sm text-slate-600">{flag.description}</p> : null}
            <p className="mt-1 text-xs text-slate-500">
              {flag.learner_name ? <><Link className="text-sky-700 hover:underline" href={`/people/${flag.learner_id}`}>{flag.learner_name}</Link> · </> : null}
              <span className="capitalize">{flag.category}</span> · Added {formatWhen(flag.created_at)}
            </p>
          </div>
          <ResolveButton flagId={flag.id} />
        </li>
      ))}
    </ul>
  );
}

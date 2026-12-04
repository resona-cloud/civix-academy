"use client";

import { useActionState } from "react";
import { setArticleStatus, type PublishState } from "@/app/reference/[articleId]/actions";
import type { FieldbookStatus } from "@/lib/fieldbook/types";

const initial: PublishState = { error: null };

export function PublishControl({ articleId, status }: { articleId: string; status: FieldbookStatus }) {
  const [state, action, pending] = useActionState(setArticleStatus, initial);
  const published = status === "published";
  return (
    <form action={action} className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-600">{published ? "Published: every signed-in learner can read this." : "Draft: only administrators can see this. Review it before publishing."}</p>
      <input name="article_id" type="hidden" value={articleId} />
      <input name="status" type="hidden" value={published ? "draft" : "published"} />
      <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50" disabled={pending} type="submit">{published ? "Unpublish" : "Publish"}</button>
      {state.error ? <p className="w-full text-sm text-red-700" role="alert">{state.error}</p> : null}
    </form>
  );
}

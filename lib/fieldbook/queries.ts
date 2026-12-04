import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { FieldbookArticle, FieldbookArticleSummary, FieldbookContentBlock, GlossaryTerm } from "./types";

const COLUMNS = "id, title, summary, category, tags, status";

type Row = Omit<FieldbookArticleSummary, "category"> & { category: string | null };
const summary = (row: Row): FieldbookArticleSummary => ({ ...row, category: row.category ?? "General" });

// RLS decides visibility: learners get published articles, admins get drafts too.
export async function listFieldbook(): Promise<{ articles: FieldbookArticleSummary[]; terms: GlossaryTerm[] }> {
  const client = await createServerSupabaseClient();
  if (!client) return { articles: [], terms: [] };
  const [articles, terms] = await Promise.all([
    client.from("fieldbook_articles").select(COLUMNS).neq("status", "archived").order("category").order("title"),
    client.from("glossary_terms").select("id, term, definition").eq("status", "published").order("term"),
  ]);
  if (articles.error) throw new Error(`Couldn't load the Fieldbook: ${articles.error.message}`);
  return { articles: (articles.data as Row[]).map(summary), terms: terms.data ?? [] };
}

export async function getFieldbookArticle(id: string): Promise<{ article: FieldbookArticle; related: FieldbookArticleSummary[] } | null> {
  const client = await createServerSupabaseClient();
  if (!client || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await client.from("fieldbook_articles").select(`${COLUMNS}, content_blocks ( id, block_type, position, content )`).eq("id", id).maybeSingle();
  if (!data) return null;
  const row = data as unknown as Row & { content_blocks: FieldbookContentBlock[] };
  const { content_blocks, ...rest } = row;
  const article = { ...summary(rest), content_blocks: content_blocks.filter((block) => block.block_type === "rich_text" || block.block_type === "callout").sort((a, b) => a.position - b.position) };
  const { data: others } = await client.from("fieldbook_articles").select(COLUMNS).eq("category", row.category ?? "").neq("id", id).neq("status", "archived").limit(4);
  return { article, related: ((others ?? []) as Row[]).map(summary) };
}

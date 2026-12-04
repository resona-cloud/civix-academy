"use client";

import { useEffect, useMemo, useState } from "react";
import type { FieldbookArticleSummary, GlossaryTerm } from "@/lib/fieldbook/types";
import { loadBookmark, toggleBookmark as persistBookmark } from "@/lib/persistence/bookmarks";
import { ArticleCard } from "./article-card";
import { CategoryFilter } from "./category-filter";
import { GlossaryTermCard } from "./glossary-term-card";

const TERM_PREVIEW = 12;

export function FieldbookLanding({ articles, terms }: { articles: FieldbookArticleSummary[]; terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => new Set());
  const categories = useMemo(() => Array.from(new Set(articles.map((article) => article.category))), [articles]);
  const search = query.trim().toLocaleLowerCase();

  const filteredArticles = articles.filter((article) => (category === "All" || article.category === category) && (!search || [article.title, article.summary, article.category, ...article.tags].some((value) => value.toLocaleLowerCase().includes(search))));
  const matchingTerms = search ? terms.filter((term) => [term.term, term.definition].some((value) => value.toLocaleLowerCase().includes(search))) : terms;
  const shownTerms = search ? matchingTerms : matchingTerms.slice(0, TERM_PREVIEW);

  useEffect(() => {
    let active = true;
    void Promise.all(articles.map((article) => loadBookmark({ target_type: "fieldbook_article", target_id: article.id }))).then((results) => {
      if (active) setBookmarks(new Set(articles.filter((_, index) => results[index]?.data).map((article) => article.id)));
    });
    return () => { active = false; };
  }, [articles]);

  async function toggleBookmark(articleId: string) {
    const result = await persistBookmark({ target_type: "fieldbook_article", target_id: articleId, label: articles.find((article) => article.id === articleId)?.title });
    setBookmarks((current) => { const next = new Set(current); if (result.data) next.add(articleId); else next.delete(articleId); return next; });
  }

  return (
    <>
      <section className="rounded-2xl bg-slate-950 px-6 py-10 text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">Fieldbook</p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Guidance for work in the field</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">Search practical guides, review checklists, and refresh essential terminology.</p>
        <label className="mt-7 block max-w-2xl"><span className="sr-only">Search the Fieldbook</span><input className="w-full rounded-xl border border-slate-700 bg-white px-4 py-3 text-slate-950 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" onChange={(event) => setQuery(event.target.value)} placeholder="Search articles, categories, or tags" type="search" value={query} /></label>
      </section>

      <section className="mt-12"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Browse</p><h2 className="mt-1 text-2xl font-semibold">Fieldbook articles</h2></div><span className="text-sm text-slate-500">{filteredArticles.length} result{filteredArticles.length === 1 ? "" : "s"}</span></div><div className="mt-5"><CategoryFilter categories={categories} onSelect={setCategory} selected={category} /></div>{filteredArticles.length ? <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredArticles.map((article) => <ArticleCard article={article} bookmarked={bookmarks.has(article.id)} key={article.id} onToggleBookmark={toggleBookmark} />)}</div> : <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">{articles.length ? "No Fieldbook articles match this search and category." : "No articles have been published yet."}</div>}</section>

      <section className="mt-12"><p className="text-xs font-semibold uppercase tracking-wider text-violet-700">Quick reference</p><h2 className="mt-1 text-2xl font-semibold">Glossary terms</h2><div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{shownTerms.map((term) => <GlossaryTermCard key={term.id} term={term} />)}</div>{!search && terms.length > TERM_PREVIEW ? <p className="mt-3 text-sm text-slate-500">Showing {TERM_PREVIEW} of {terms.length} terms. Search to find others.</p> : null}{shownTerms.length === 0 ? <p className="mt-3 text-sm text-slate-500">No terms match.</p> : null}</section>
    </>
  );
}

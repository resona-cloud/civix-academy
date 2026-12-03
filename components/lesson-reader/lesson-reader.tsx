"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { LessonReaderData } from "@/lib/lesson-reader/types";
import { loadActivityAttempt } from "@/lib/persistence/activity-attempts";
import { loadBookmark, toggleBookmark as persistBookmark } from "@/lib/persistence/bookmarks";
import { deleteNote, loadNotes, saveNote } from "@/lib/persistence/notes";
import { loadProgress, saveProgress } from "@/lib/persistence/progress";
import type { PersistenceMode } from "@/lib/persistence/types";
import type { QuestionResponse } from "@/lib/learning-engine/types";
import { ContentBlockRenderer } from "./content-block-renderer";
import { LessonSidebar } from "./lesson-sidebar";
import { NotesPanel } from "./notes-panel";
import { ProgressBar } from "./progress-bar";

function gatingBlockIds(lesson: LessonReaderData) {
  return lesson.pages.flatMap((page) => page.content_blocks.filter((block) => block.block_type === "activity" && block.content.gates_progress).map((block) => block.id));
}

export function LessonReader({ lesson, completedLessonIds }: { lesson: LessonReaderData; completedLessonIds: string[] }) {
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [visitedPages, setVisitedPages] = useState(() => new Set(lesson.pages[0] ? [lesson.pages[0].id] : []));
  const [completedPages, setCompletedPages] = useState<Set<string>>(() => new Set());
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => new Set());
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [noteIds, setNoteIds] = useState<Record<string, string>>({});
  const [savingNote, setSavingNote] = useState(false);
  const [persistenceMode, setPersistenceMode] = useState<PersistenceMode>("local");
  const [passedGateIds, setPassedGateIds] = useState<Set<string>>(() => new Set());
  const [passedResponses, setPassedResponses] = useState<Record<string, QuestionResponse>>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const activePage = lesson.pages[activePageIndex];
  const activePageGateIds = activePage?.content_blocks.filter((block) => block.block_type === "activity" && block.content.gates_progress).map((block) => block.id) ?? [];
  const isActivePageLocked = activePageGateIds.some((id) => !passedGateIds.has(id));
  const isLastPage = activePageIndex === lesson.pages.length - 1;
  // A page is reachable only if every page before it is marked complete --
  // not just the currently active one -- so a direct sidebar jump can't skip
  // past pages that were never marked complete (marking a page complete is
  // the one universal gate for advancing, whether or not it has an activity).
  function isPageReachable(index: number) {
    for (let i = 0; i < index; i += 1) {
      const priorPage = lesson.pages[i];
      if (!priorPage || !completedPages.has(priorPage.id)) return false;
    }
    return true;
  }
  const lockedPageIds = new Set(lesson.pages.filter((_, index) => !isPageReachable(index)).map((page) => page.id));
  const orderedLessonIds = lesson.modules.flatMap((module_) => module_.lessons.map((item) => item.id));
  const nextLessonId = (() => {
    const currentIndex = orderedLessonIds.indexOf(lesson.lesson.id);
    return currentIndex >= 0 && currentIndex < orderedLessonIds.length - 1 ? orderedLessonIds[currentIndex + 1] : null;
  })();

  useEffect(() => {
    let active = true;
    async function hydrate() {
      const gateIds = gatingBlockIds(lesson);
      const [progressResult, noteResults, bookmarkResults, attemptResults] = await Promise.all([
        loadProgress(lesson.lesson.id),
        Promise.all(lesson.pages.map((page) => loadNotes({ lesson_page_id: page.id }))),
        Promise.all(lesson.pages.map((page) => loadBookmark({ target_type: "lesson_page", target_id: page.id }))),
        Promise.all(gateIds.map((id) => loadActivityAttempt(id))),
      ]);
      if (!active) return;
      const nextPassedGateIds = new Set<string>();
      const nextPassedResponses: Record<string, QuestionResponse> = {};
      gateIds.forEach((id, index) => {
        const attempt = attemptResults[index]?.data;
        if (attempt?.status === "passed") {
          nextPassedGateIds.add(id);
          nextPassedResponses[id] = attempt.response;
        }
      });
      setPassedGateIds(nextPassedGateIds);
      setPassedResponses(nextPassedResponses);
      setPersistenceMode(progressResult.mode);
      const progress = progressResult.data;
      if (progress) {
        setVisitedPages(new Set(progress.visited_page_ids));
        // Until a lesson is complete, a page whose required activity has no
        // recorded pass has to be done again, or the lesson could never save.
        const redo = new Set(progress.status === "completed" ? [] : lesson.pages.filter((page) => page.content_blocks.some((block) => block.block_type === "activity" && block.content.gates_progress && !nextPassedGateIds.has(block.id))).map((page) => page.id));
        setCompletedPages(new Set(progress.completed_page_ids.filter((id) => !redo.has(id))));
        const lastIndex = lesson.pages.findIndex((page) => page.id === progress.last_page_id);
        if (lastIndex >= 0) setActivePageIndex(lastIndex);
      }
      const hydratedNotes: Record<string, string> = {};
      const hydratedNoteIds: Record<string, string> = {};
      noteResults.forEach((result, index) => {
        const page = lesson.pages[index];
        const note = result.data[0];
        if (page && note) { hydratedNotes[page.id] = note.body; hydratedNoteIds[page.id] = note.id; }
        if (result.mode === "supabase") setPersistenceMode("supabase");
      });
      setNotes(hydratedNotes);
      setNoteIds(hydratedNoteIds);
      setBookmarks(new Set(bookmarkResults.flatMap((result, index) => result.data && lesson.pages[index] ? [lesson.pages[index].id] : [])));
    }
    void hydrate();
    return () => { active = false; };
  }, [lesson]);

  if (!activePage) return <p>This lesson has no pages.</p>;

  async function persistLessonProgress(lastPageId: string, visited: Set<string>, completed: Set<string>) {
    const progressPercent = lesson.pages.length ? Math.round((completed.size / lesson.pages.length) * 100) : 0;
    try {
      const result = await saveProgress({ lesson_id: lesson.lesson.id, last_page_id: lastPageId, status: completed.size === lesson.pages.length ? "completed" : "in_progress", progress_percent: progressPercent, visited_page_ids: Array.from(visited), completed_page_ids: Array.from(completed) });
      setPersistenceMode(result.mode);
      setSaveError(null);
      return true;
    } catch {
      setSaveError("Your progress couldn't be saved. Check your connection and try again.");
      return false;
    }
  }

  function goToPage(index: number) {
    const page = lesson.pages[index];
    if (!page) return;
    if (index > activePageIndex && !isPageReachable(index)) return;
    setActivePageIndex(index);
    const nextVisited = new Set(visitedPages).add(page.id);
    setVisitedPages(nextVisited);
    void persistLessonProgress(page.id, nextVisited, completedPages);
  }

  async function toggleBookmark() {
    const result = await persistBookmark({ target_type: "lesson_page", target_id: activePage.id, label: activePage.title });
    setPersistenceMode(result.mode);
    setBookmarks((current) => { const next = new Set(current); if (result.data) next.add(activePage.id); else next.delete(activePage.id); return next; });
  }

  async function saveCurrentNote() {
    setSavingNote(true);
    const body = notes[activePage.id]?.trim() ?? "";
    const existingId = noteIds[activePage.id];
    if (!body && existingId) {
      const result = await deleteNote(existingId);
      setPersistenceMode(result.mode);
      setNoteIds((current) => { const next = { ...current }; delete next[activePage.id]; return next; });
    } else if (body) {
      const result = await saveNote({ id: existingId, lesson_page_id: activePage.id, body });
      setPersistenceMode(result.mode);
      setNoteIds((current) => ({ ...current, [activePage.id]: result.data.id }));
    }
    setSavingNote(false);
  }

  async function markPageComplete() {
    const previous = completedPages;
    const nextCompleted = new Set(completedPages).add(activePage.id);
    const nextVisited = new Set(visitedPages).add(activePage.id);
    setCompletedPages(nextCompleted);
    setVisitedPages(nextVisited);
    if (!(await persistLessonProgress(activePage.id, nextVisited, nextCompleted))) setCompletedPages(previous);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="border-b border-slate-200 px-5 py-5 sm:px-7">
        <Link className="text-sm font-medium text-slate-500 hover:text-slate-800" href={`/training/${lesson.course.id}`}>&lt;- Back to course</Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-sm font-medium text-sky-700">{lesson.course.title}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">{lesson.lesson.title}</h1></div>
          <button aria-pressed={bookmarks.has(activePage.id)} className={`rounded-lg border px-4 py-2 text-sm font-medium ${bookmarks.has(activePage.id) ? "border-amber-300 bg-amber-50 text-amber-900" : "border-slate-300 bg-white text-slate-700"}`} onClick={toggleBookmark} type="button">
            {bookmarks.has(activePage.id) ? "Bookmarked" : "Bookmark page"}
          </button>
        </div>
        <div className="mt-5 max-w-md"><ProgressBar completed={completedPages.size} total={lesson.pages.length} /><p className="mt-2 text-xs text-slate-400">{visitedPages.size} pages visited - {persistenceMode === "supabase" ? "persisted" : "local mock mode"}</p></div>
      </header>

      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_18rem]">
        <LessonSidebar activeLessonId={lesson.lesson.id} activePageIndex={activePageIndex} bookmarks={bookmarks} completedLessonIds={new Set(completedLessonIds)} lockedPageIds={lockedPageIds} modules={lesson.modules} onPageSelect={goToPage} pages={lesson.pages} />

        <article className="min-w-0 px-6 py-8 sm:px-10 lg:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Page {activePage.position} of {lesson.pages.length}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">{activePage.title}</h2>
          <div className="mt-8 space-y-7">{activePage.content_blocks.map((block) => <ContentBlockRenderer alreadyPassed={passedGateIds.has(block.id)} block={block} initialResponse={passedResponses[block.id]} key={block.id} onActivityPassed={(blockId) => setPassedGateIds((current) => new Set(current).add(blockId))} />)}</div>
          {isActivePageLocked ? <p className="mt-4 text-sm text-amber-700">Answer the activity above correctly to continue.</p> : !completedPages.has(activePage.id) ? <p className="mt-4 text-sm text-amber-700">Mark this page complete to continue.</p> : null}
          <button className={`mt-8 rounded-lg px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 ${completedPages.has(activePage.id) ? "bg-emerald-50 text-emerald-800" : "bg-emerald-700 text-white"}`} disabled={completedPages.has(activePage.id) || isActivePageLocked} onClick={markPageComplete} type="button">{completedPages.has(activePage.id) ? "Page completed" : "Mark page complete"}</button>

          {saveError ? <p className="mt-3 text-sm text-rose-700" role="alert">{saveError}</p> : null}

          <nav aria-label="Lesson page navigation" className="mt-12 flex items-center justify-between border-t border-slate-200 pt-6">
            <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40" disabled={activePageIndex === 0} onClick={() => goToPage(activePageIndex - 1)} type="button">&lt;- Previous</button>
            <span className="text-sm text-slate-500">{activePageIndex + 1} / {lesson.pages.length}</span>
            {isLastPage && completedPages.has(activePage.id) ? (
              nextLessonId ? (
                <Link className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white" href={`/training/${lesson.course.id}/lessons/${nextLessonId}`}>Next lesson -&gt;</Link>
              ) : (
                <Link className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white" href={`/training/${lesson.course.id}`}>Finish course -&gt;</Link>
              )
            ) : (
              <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40" disabled={isLastPage || !isPageReachable(activePageIndex + 1)} onClick={() => goToPage(activePageIndex + 1)} type="button">Next -&gt;</button>
            )}
          </nav>
        </article>

        <div className="lg:col-span-2 xl:col-span-1">
          <NotesPanel note={notes[activePage.id] ?? ""} onChange={(note) => setNotes((current) => ({ ...current, [activePage.id]: note }))} onSave={saveCurrentNote} pageTitle={activePage.title} persistenceMode={persistenceMode} saving={savingNote} />
        </div>
      </div>
    </div>
  );
}

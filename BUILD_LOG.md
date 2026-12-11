# Build log

Checkpoint record of completed work, for tracking builds and merge points.

## 2026-07-29

- Added `organizations` table, seeded with Resona; added `org_id` tenancy
  columns to `profiles`, `cohorts`, `certifications`, `enrollments`, and
  `certificates` (migration `0007_organizations.sql`).
- Replaced the generic training-platform role vocabulary
  (`instructor`/`reviewer`/`certified_agent`) with Resona's real org roles:
  `zone_manager`, `sales_rep`, `sourcing_operator`, `developer`, `founder`
  (`admin` and `trainee` unchanged). `zone_manager` now holds the
  cohort-lead and lab-review capabilities (migrations `0008_org_roles.sql`,
  `0009_org_roles_policies.sql`).
- Fixed the account header avatar rendering a hardcoded "EB" regardless of
  the signed-in user; it now shows the real current user's initials.
- Genericized mock course/certification/lab/fieldbook catalog content and
  demo users (Elena Brooks et al. -> Admin User / Learner A-D / Team Lead
  A-B) to remove the inherited GovCon/procurement framing. Deep lesson/lab
  body prose intentionally left for a later real-content pass.
- Confirmed via diagnostics: no domain has been cut over from mock data to
  real Supabase queries yet (only auth/session, notes/bookmarks/progress,
  and admin diagnostics are Supabase-backed). Courses, certifications,
  labs, fieldbook, admin user management, and instructor-ops remain
  mock-data-driven.

## 2026-08-24

- Corrected Resona Foundations Lessons 1.1, 1.4, and 2.1, plus Module 1
  Check's Q1, per a re-audit of the handoff content against the live
  resonabrands.com site (migration `0012_resona_foundations_v2_corrections.sql`).
  Lesson 1.1's process narrative moved from the retired 3-phase shorthand
  (Strategy -> Architecture -> Execution) to the real 4-phase process
  (Discovery -> Architecture -> Brand & Execution -> Systemize), with the
  mission quote, diagram, and retrieval question updated to match; Lesson
  1.4 got a new product-failure-rate stats callout and a corrected "3x"
  stat (time-to-market, not decision speed); Lesson 2.1 and the Module 1
  Check question were brought in line with the same 4-phase process.
  Applied as `UPDATE`s against already-live rows (course=1, lessons=15,
  content_blocks=92, 4 enrolled users) rather than a fresh seed --
  `0011_resona_foundations_content.sql` was confirmed live in production,
  not merely present as a local file.
- Study Center domain schema (migration `0013_study_center_schema.sql`):
  new `assessments` (exam | quick_review), `assessment_questions`, and
  `assessment_attempts` tables; `courses.initial_review_interval_days` /
  `repeat_review_interval_days`; `enrollments.next_quick_review_due_at`;
  `glossary_terms.category`. Quick-review questions are sampled at attempt
  time from the course's single exam-type assessment's question pool --
  quick_review assessments own no questions of their own, enforced by a
  trigger on `assessment_questions`. `assessment_attempts` RLS mirrors the
  existing `activity_attempts` pattern: clients can insert a started
  attempt but can never self-report `score`/`passed`; grading happens
  server-side. Regenerated `lib/database.types.ts` from the live schema;
  `tsc --noEmit` is clean. Schema + RLS only -- no domain queries (progress
  aggregation, quick-review sampling, due-date recalculation) or UI wiring
  yet; Study Center's five panels are still fully mock-data-driven. The
  Resona Foundations course-end cumulative review is now unblocked as a
  real `assessments` row but was not authored in this pass (content
  authoring is out of scope for a schema handoff).
- Study Center domain queries + UI wiring: added `lib/study-center/queries.ts`
  (mirrors `lib/training/queries.ts`'s mock-fallback pattern) covering course
  progress aggregation, recommended-lesson lookup, quick-reviews-due, saved
  bookmarks (real 3-hop join for `lesson_page` targets; `fieldbook_article`/
  `lab_scenario` targets fall back to the bookmark's own label since those
  domains have no Supabase query layer built yet), flashcards from
  `glossary_terms`, and assessment display (with quick-review question
  sampling). Added `app/api/persistence/assessment-attempts/route.ts`,
  mirroring `activity-attempts`'s pattern exactly: the client echoes which
  question ids it answered, the server re-fetches and grades them, and the
  graded row is written via the service-role client (RLS blocks a client
  from ever self-reporting `score`/`passed`). Wired `/study` and
  `/study/assessments/[id]` to real data; `AssessmentRenderer` now persists
  attempts on submit.
  Filled a real gap found during this work: nothing previously rolled
  per-lesson `user_progress` completion up to `enrollments` -- added that
  rollup to `app/api/persistence/progress/route.ts` (via the existing
  `has_completed_course()` RPC), since Quick Review's `next_quick_review_due_at`
  has no trigger point without it.
  Verified: `tsc --noEmit` clean; migration/RLS behavior confirmed live
  against the real project by simulating an authenticated session in SQL
  (`set local request.jwt.claims`) -- read access, the RLS block on
  client-set `score`/`passed`, and the bookmark join all confirmed correct
  against real rows, using temporary test data that was deleted afterward.
  **Not verified**: the actual Next.js route handlers end-to-end, because
  `SUPABASE_SERVICE_ROLE_KEY` is absent from this machine's `.env.local` --
  `createServiceRoleSupabaseClient()` returns null locally, which would also
  block the pre-existing `activity-attempts` grading route the same way.
  This needs a real service-role key in the environment before the
  write/grading paths can be considered live-tested.
- `SUPABASE_SERVICE_ROLE_KEY` added to `.env.local`, unblocking the write
  paths above. Verified end-to-end through the real dev server against a
  temporary test user (removed afterward, alongside temporary test
  assessments and scratch scripts): lesson completion correctly rolls the
  enrollment to `completed` and sets `next_quick_review_due_at` at +30
  days; exam attempts grade correctly server-side (mixed-correctness
  attempt -> `score: 83.33, passed: true`, matching the hand-computed
  expected value); quick-review attempts sample from the exam's pool,
  stay ungated (`passed: null`), and reschedule the due date to +90 days,
  correctly overwriting the completion rollup's value. Also untracked
  `tsconfig.tsbuildinfo` (TypeScript's incremental-compile cache -- churns
  on every `tsc` run regardless of code changes, doesn't belong in git)
  and reverted an unrelated local `package-lock.json` lockfile-format diff
  (no dependency actually changed, just a different local npm version's
  serialization).
- Dropped "IO" from every "Resona IO" reference in the live Resona
  Foundations course, per user request (migration
  `0014_resona_io_to_resona.sql`): the course description, Module 2's
  title, and six `content_blocks` across Lessons 2.1/2.2 -- including the
  text baked into one lesson's SVG diagram. Confirmed via `ilike` sweep
  across every content table that nothing else in the live course
  mentions "Resona IO"; zero hits remain after the migration. Left the
  original v1 handoff doc under `Courses/Resona Foundations Course/`
  untouched -- it's a historical planning record, not live content.
- Authored the Resona Foundations course-end cumulative review (migration
  `0015_resona_foundations_cumulative_review.sql`), per Decision 4 from
  the Study Center handoff -- a real `exam`-type `assessments` row (80%
  to pass, 12 freshly-worded questions spanning all four modules, 13
  points) plus a `quick_review`-type row that samples 5 questions from
  that same pool at attempt time and owns none of its own. Content stays
  within the standing gate (no internal financial/competitive detail).
  Verified live: both rows and all 12 questions are readable by an
  enrolled user under real RLS. Study Center's exam/quick-review panels
  now have real content to show; flashcards still have none, since
  `glossary_terms` has zero published rows.
- Seeded 17 `glossary_terms` (migration
  `0016_resona_foundations_glossary_terms.sql`) so the flashcard panel
  has real content, grouped by category (Methodology, Values, Company &
  Products, Culture, Growth) for the panel's client-side filter. Flagged
  before seeding: `glossary_terms` has no `course_id` column -- it's a
  single shared terminology source of truth across Fieldbook and Study
  Center by design, not structurally scoped per course -- so these terms
  are course-specific in content only (drawn directly from what
  Foundations teaches), not enforced at the schema level. Worth a
  revisit if/when a second course needs its own distinct glossary.
  Verified live (17 rows, correct category counts) after retrying once
  past a transient 502 from the MCP proxy.
- Authored the Procurement Foundations course (migration
  `0018_procurement_foundations_course.sql`, requires `0017`; **applied live**) from the eight source modules under
  `Courses/Procurement Foundations/`: 8 modules, 30 lessons, 8 module-check
  lessons (`is_check`), a 12-question cumulative review (`exam`, 80% to pass)
  plus a `quick_review` row that draws 7 of the 12 questions, and 74
  `glossary_terms` (scoped to this course via `course_id`, see `0017`). Decisions made with the
  user up front: every activity gates at 100% like Foundations (the source's
  80% module-check pass mark was a placeholder, so each check question is
  its own gating block); the source's open-ended retrieval prompts became
  one gated multiple-choice question per lesson, since the activity engine
  can only grade MCQs; **no auto-enrollment** -- enrollments are assigned
  manually, and `can_access_course()` still requires Foundations to be
  complete first (admin/zone_manager bypass unchanged); seeded as
  `published`. The course is titled "Procurement Foundations" (the source
  files say "Procurement Essentials"). Source tables are flattened into
  `rich_text` entries (no table/list renderer), the eight mermaid diagrams
  are hand-authored static SVGs, and each module's glossary table is not
  rendered as a page -- those terms went to `glossary_terms` instead. Check
  and review answer positions were rebalanced across A-D (the source skewed
  to B/C). Verified first against a stub of the content schema in PGlite
  (constraints, positions, one correct option per question, image data
  URIs).
  **Before relying on the content, re-verify** (the lessons label these as
  illustrative or "as of", but they go stale): Module 3 threshold
  illustrations (E&I Dec 2024, ELGL) and the "roughly 80%" / months-to-years
  figures; the named cooperatives in 3.4 (NASPO ValuePoint, Sourcewell,
  U.S. Communities); the sole-source/emergency, T&M, unit-price and BPA
  descriptions, which the source author flagged as not drawn from a fetched
  source; Module 6 is conduct guidance, not legal advice, and the source
  asks for counsel review of 6.3 and 6.4 plus confirmation that "offer
  nothing of value" matches company gift policy; Module 7's $15,000 /
  $350,000 thresholds (as of Oct. 1, 2025), small-business goals (CRS, July
  2026) and FAR Overhaul status. Known limits: the 12-question review pool means Quick Review repeats
  questions quickly (the source suggests growing it further), and several
  review questions closely echo module-check questions; `normalized_term`
  is still globally unique, so two courses can't define the same term;
  Study Center's "current course" logic picks the first non-completed
  enrollment, so a user enrolled in both courses sees Procurement only
  after finishing Foundations.
- Added `glossary_terms.course_id` (migration `0017_glossary_terms_course_id.sql`,
  **applied live**), closing the gap flagged under `0016`. Nullable: null
  means a shared term (Fieldbook), a set value scopes the term to a course.
  Backfills the 17 Foundations terms from `0016` by category. The read
  policy now requires `can_access_course(course_id)` for scoped terms, so
  the flashcard deck (`getFlashcards`, unchanged) only shows a course's
  terms to people who can open that course -- enforced by RLS, not the
  query. Updated `lib/database.types.ts` and `docs/data-model.md` by hand;
  `tsc --noEmit` clean.
- Applied `0017` and `0018` to the live Civix project. The project had been
  paused (INACTIVE) and was restored first. `0018` is 209 KB, too large for
  one MCP call, so it went in as nine migrations (course + Module 1, then
  one per module 2-8, then the review + glossary), each its own transaction
  and generated from the same data as the repo file. The repo keeps the
  single `0018` file as the source of truth; the live migration history has
  the nine parts instead (history was empty before, so earlier migrations
  were never tracked there either). Verified live: per-module content hashes
  (block count + md5 of every block, in order) matched the single-file run
  locally for all 8 modules, as did the assessments, questions, glossary and
  course row; 74 Procurement and 17 Foundations terms scoped, none shared;
  80 gated activities all well-formed. RLS simulated with real JWT claims
  (rolled back): a learner mid-Foundations sees 17 Foundations terms and no
  Procurement terms or course; a user who finished Foundations but isn't
  enrolled in Procurement sees none; admin sees all 74. No enrollments in
  Procurement exist yet (manual enrollment, as decided).
- Tone and copy pass on both live courses, following
  `Courses/CIVIX_Academy_Style_Guide.md` (voice, sentence rhythm, contractions
  in explanation but not in compliance lines, machine tells removed, bold and
  cross-references trimmed, takeaways and callouts as full sentences with a
  reason). Facts, legal cautions, source flags, fictional-example labels and
  correct-answer concepts were not changed.
  - **Procurement Foundations.** The eight modules were rewritten into
    `Courses/Procurement Foundations/Revised/` (originals untouched). The
    generator now reads `Revised/`, so `0018_procurement_foundations_course.sql`
    was regenerated from it and is still the single source of truth for a
    fresh install. Live: nobody was enrolled and no attempts or progress
    existed, so the course was deleted and re-seeded in nine parts (same
    structure: 8 modules, 38 lessons, 125 pages, 316 blocks, 80 gated
    activities, exam 12 / Quick Review 7, 74 scoped terms). Per-module content
    hashes match the local single-file run. The 30 per-lesson retrieval
    questions were rewritten (correct answer no longer the longest option,
    explanations give the reason), the three-column tables now flatten to
    "Label: value" lines instead of " -- ", and key positions are spread
    A to D (21/19/21/19). Table-derived lines read as reference text because
    `rich_text` has no table or list support.
  - **Resona Foundations** (4 enrolled, 2 completed, 22 activity attempts).
    `0019_foundations_copy_style_pass.sql`, applied live, is text-only and
    locates content by position or question id, so it also applies to a fresh
    seed. Block, option and term ids, page order, gating and correct answers
    are unchanged on any question a learner has answered. On the 21
    unanswered lesson questions and on the cumulative review (no attempts) the
    correct option was moved to a different letter, because 36 of 38 lesson
    answers were B; the live distribution is now a:7 b:19 c:6 d:6, still B-heavy
    because the 17 answered questions were left as they were. Glossary
    definitions were rewritten to start with the kind of thing the term is.
    The two true/false review questions are both "false" and were left alone
    because changing that means rewriting the claims.
  - **Not done.** Sales Essentials (`Courses/Sales Essentials/`) is not in
    Civix, so it was not touched. Module-check and review explanations are
    still the stub "Correct answer: ..." text; the source has no explanations.
    The style guide is Sales-specific in places (customer callout, Lena/Marco/
    Jordan, 8 questions per check, "Procurement in Practice" numbering) and
    contradicts itself in a few spots; Procurement and Foundations followed
    its voice rules and kept their own structure.
- Added the **Sales Essentials** course (migration `0020_sales_essentials_course.sql`,
  **applied live**). Source: the eight drafts in `Courses/Sales Essentials/`, rewritten
  with the style guide into `Courses/Sales Essentials/Revised/` (originals untouched; the
  generator reads `Revised/`). Same model and decisions as Procurement Foundations: 8
  modules, 40 lessons (32 lessons + 8 `is_check` module checks), 220 pages, 483 blocks,
  96 gated activities (32 per-lesson retrieval MCQs + 64 check questions, correct answers
  spread A to D evenly), one SVG (the buyer's journey), a 12-question Course-End Review
  as the exam and a 7-question Quick Review. 89 glossary terms scoped to the course. The
  course row is `published`, position 3, 293 estimated minutes. No auto-enrollment, so no
  learner can see it until someone is enrolled (and has finished Resona Foundations).
  Applied as nine migrations (`sales_essentials_part1_course_and_module1` through
  `part9_review_and_glossary`); per-module content hashes match the local single-file run.
  - **Glossary collision.** "Discovery" already exists as a Resona Foundations term and
    `normalized_term` is globally unique, so the Sales definition was skipped (89 of 90
    inserted). Sales learners see the Foundations definition of "Discovery" in the
    flashcards only if they can open Foundations, which they must have completed.
  - **Content gate.** The drafts are internal-training copy with no financial sequencing
    or competitive standing; the fixed-pricing, 365-day data and escalation rules are
    carried through verbatim in meaning and still worded as firm rules.
  - **Open items before enrolling anyone** (all from the source author's notes): a named
    role for non-standard requests; a written contact policy for calls, texts and email;
    an approved-claims list and a reviews/testimonials policy; published plan and
    promotion names; approved referrals for poor-fit customers and any referral reward
    program; and counsel review of 2.2 (privacy and retention), 3.4, 5.3, 7.3 and 8.1 to
    8.3. Several legal summaries rest on single law-firm or vendor pages and are labeled
    that way in the lessons (Cooling-Off Rule thresholds, ROSCA and click-to-cancel
    status, the 2024 reviews rule, TSR and TCPA status). The Close, Rework, HubSpot,
    DNC.com and Think Insights links were written from research notes and have not been
    checked to resolve.
  - **Known limits.** Module-check and review explanations are the stub "Correct answer:
    ..." text (the source has none). The 12-question review pool is small for a Quick
    Review of 7. `Courses/Sales Essentials/` references a "Resona Product Demo" course
    that does not exist yet (Lesson 5.4 says so).

## 2026-12-02

- Course assignment from People. Admins can assign and withdraw courses on a
  person's page, including before that person finishes Resona Foundations; the
  course stays locked until they do (enforced by `can_access_course()`,
  unchanged). Withdrawal is a status change, so progress and attempts are kept;
  Foundations can't be withdrawn. Zone managers can view but not change.
- Migration `0022_assigned_course_visibility.sql` (**not yet applied**) lets a
  learner read the title and description of an assigned course so Training can
  show it as locked. Modules, lessons, assessments and glossary terms stay gated.
- Verified: `tsc --noEmit` and `next build` clean. The policy and RLS were run
  against the live database in a forced-rollback transaction (admin can assign,
  learner can't self-assign, unfinished learner sees the course row but no
  content, finished learner gets access, withdrawn course is hidden).
  **Not verified**: the new screens and server actions in a browser.
- Restricted `/instructor`, `/reports`, `/reviews` and `/reviews/[submissionId]`
  to admins. They still run on mock data and were visible to zone managers.
  `/people` is unchanged (live data, admins and zone managers).

## 2026-12-03

- `/reports` now runs on live data (admin-only, added to the nav): totals,
  a per-course table (enrolled, completed, in progress, not started, locked,
  average progress, exam results) and follow-up lists (stalled 14+ days,
  lessons finished but exam not passed, open but not started). Locked and
  inactive-account enrollments are left out of follow-ups.
- People and Reports now read `user_progress` and `assessment_attempts` in
  pages; one request is capped by Supabase, which would have undercounted.
- Verified: `tsc --noEmit` and `next build` clean; report calculations checked
  with a throwaway script on made-up records. **Not verified**: the page in a
  signed-in browser.
- Certifications now run on live data and are in the nav for everyone. One
  certificate per course: every lesson complete plus a passing exam attempt
  (80%), no expiry. `/certifications` shows the signed-in user's standing and
  `/certifications/[certificateId]` a certificate; admins also see certificate
  numbers on People. Replaced the mock certification pages and components.
- Migration `0023_course_certificates.sql` (**not yet applied**): the database
  issues certificates from triggers on progress and exam attempts, backfills
  anyone who already qualifies, and leaves revoked certificates alone.
- Fixed exam grading: exams are now scored against every question, not only the
  ids the browser sent.
- Known limits: a learner can still write their own `user_progress` rows
  directly, and exam answers are sent to the browser, so certificates aren't
  tamper-proof.
- Verified: `tsc --noEmit` and `next build` clean; `0023` tested against a stub
  schema in PGlite. **Not verified**: against the live database or in a
  signed-in browser.
- Security hardening.
  - `0024_security_hardening.sql` (**not yet applied**): signed-out callers lose
    execute on the SECURITY DEFINER functions; a trigger rejects a learner
    marking a lesson complete unless the course is open to them and every gating
    activity has a server-graded pass; completed lessons can't revert.
    Completions that already exist are kept, including 24 from before
    2026-08-26 that lack recorded passes.
  - Exam answer keys no longer reach the browser. Questions are read and graded
    server-side; explanations are sent only after the exam is passed.
    `0025_hide_exam_answers.sql` removes learners' direct read of
    `assessment_questions` and must be applied **after** the code is deployed.
  - Graded answers, lesson progress and exams no longer fall back to local
    storage when Supabase is configured; a failed save is shown to the user.
  - Verified: `tsc --noEmit` and `next build` clean; `0024`/`0025` tested
    against a stub schema in PGlite. **Not verified**: live database or a
    signed-in browser.
  - Open: leaked-password protection (dashboard setting); lesson activity
    answers are still sent to the browser; exam retakes are unlimited and show
    which questions were wrong.
- Exam retake limit: three graded attempts per person per exam in any 24 hours,
  shown on the exam page. `0026_exam_attempt_limit.sql` (**not yet applied**)
  enforces it in the database; the app also checks it before grading. Quick
  reviews now open only after the course exam is passed, since they draw on the
  same questions.
  - Verified: `tsc --noEmit` and `next build` clean; the allowance calculation
    and `0026` tested locally. **Not verified**: signed-in browser.
- Fieldbook now runs on live data and is in the nav for everyone: search,
  category filter, saved bookmarks and notes, and the glossary terms the viewer
  can already access. Admins see drafts and publish or unpublish from the
  article page. Mock Fieldbook data removed.
- `0027_fieldbook_draft_articles.sql` (**not yet applied**) seeds six articles
  as drafts, condensed from the revised Procurement Foundations and Sales
  Essentials modules. Needs human review before publishing, in particular the
  unverified contract-type definitions and the Resona rules article. Published
  articles are readable by every signed-in user, regardless of course access.
  - Verified: `tsc --noEmit` and `next build` clean; seed tested locally.
    **Not verified**: live database or a signed-in browser.
- Instructor page now runs on live data and is in the nav for admins and zone
  managers: cohorts (create, archive, add and remove members), per-learner
  progress, follow-ups, recent exam attempts and open flags. Flags are added from
  a person's page. Admins grant zone manager access there too. Mock console
  removed.
- `0028_cohort_leadership.sql` (**not yet applied**) lets zone managers read
  their assigned learners' progress, exam attempts, certificates and roles
  (previously only names, enrollments and flags), and ends that access when a
  cohort is archived. Apply it before granting anyone zone manager access.
  - Zone managers bypass the Foundations lock on published courses
    (`can_access_course`). Flagged learners can read their own flags.
  - Verified: `tsc --noEmit` and `next build` clean; `0028` policies tested
    against a stub schema in PGlite. **Not verified**: live database or a
    signed-in browser.
- Settings now works and is in the nav for everyone: change display name and
  password (current password required). Admins can add people (no email sent),
  set a temporary password, and turn sign-in off or on for non-admin accounts.
  Uses the service role key server-side; no migration needed.
  - Turning sign-in off blocks new sign-ins and token refresh; a session that is
    already open can last until its token expires (about an hour by default).
  - Verified: `tsc --noEmit` and `next build` clean. **Not verified**: against
    live Supabase Auth or in a signed-in browser.

## 2026-12-10

- Added the **High Yield Sales** course as `0029_high_yield_sales_course.sql`
  (**not yet applied**, 294 KB), generated from the eight modules in
  `Courses/High Yield Sales/` by the new, reusable
  `database/generators/course_from_markdown.py` (config and retrieval questions
  beside it). The sources were already written to the style guide, so there was
  no rewrite pass. Same model and decisions as Procurement Foundations and Sales
  Essentials: 8 modules, 40 lessons (32 plus 8 module checks), 197 pages,
  96 gated activities (32 new per-lesson retrieval questions plus 64 check
  questions), a 12-question course-end review as the exam (80%) and a 7-question
  Quick Review, 97 scoped glossary terms ("Discovery" already exists as a shared
  term and is skipped), about 239 minutes. Published but unreachable until
  someone is assigned; Resona Foundations still has to be finished first.
  - Retrieval questions were written for this pass: answers spread 8/8/8/8 over
    A to D, and the correct option is the longest in 10 of 32. Module check and
    review answers come from the source; explanations are still the stub
    "Correct answer: ...".
  - Verified: migration run against a copy of the live table definitions in
    PGlite (counts, one correct option per question, unique question ids, no
    markdown left in the text). **Not verified**: live database or a signed-in
    browser.
  - **Open items from the author's notes, before assigning anyone:** counsel
    review of 1.4, 2.2, 3.4 (all of it), 5.1, 5.3, 6.2 to 6.4, 7.3 and 8.2 to
    8.3 (including Georgia B2B auto-renewal); a written contact policy, research
    and data policy, field-visit policy and approved tools; an approved-claims
    list and reference permission process; who may sign for Resona; published
    team and enterprise terms; who answers security questionnaires and whether
    Resona holds any certification; who owns onboarding for team customers; a
    gifts policy (the lesson's rules are conservative defaults). Lessons name
    "Resona's Business Owner (Joseph)" as the person who handles non-standard
    terms; update 1.4, the module headers and 6.3 if that changes. Gartner and
    CIENCE figures are labeled in the lessons and should be confirmed or removed.

## 2026-12-10 — Relationship Building course (migration 0030)

Generated from `Courses/Relationship Building/` with `database/generators/course_from_markdown.py` (config `courses_relationship-building.json`, retrieval questions `retrieval_relationship-building.json`). Not applied until the owner runs it.

- 6 modules, 24 lessons plus 6 module checks, 139 pages, 72 activities, 12-question course-end review, Quick Review 7, 70 glossary terms, about 181 minutes.
- Same decisions as High Yield Sales: every activity gates at 100%, one authored multiple-choice retrieval question per lesson, no auto-enrollment, author's notes not published.
- Lesson 5.2 (Meeting Potential Talent) carried an editor note: **counsel must review it before anyone is assigned this course** (how work is described and how workers are classified). Not published as text.
- Open items: counsel review of 5.2 (and 6.1–6.3 on gifts, recording and records); the person who handles partnership notes ("Business Owner"), sponsorship and public-statement decisions, and talent offers must be named by Resona; a company gifts policy and a records location are assumed by the lessons.

## 2026-12-10 — Procurement in Practice course (migration 0031)

Generated from `Courses/Procurement In Practice/` (config `courses_procurement-in-practice.json`, retrieval questions `retrieval_procurement-in-practice.json`). Not applied until the owner runs it. About 400 KB, so run it from the Supabase SQL editor.

- 11 modules, 52 lessons plus 11 module checks, 288 pages, 140 activities, a 20-question course-end review (the source's own length; Quick Review 7), 132 glossary terms, about 310 minutes.
- Module checks have 6–10 questions each, as authored. The source put the right answer on B or C almost every time, so the generator now rotates the right answer evenly across A–D (module checks and the review). The generator's `shuffle_answers` option does this and skips any question that refers to other options ("neither", "both").
- The source calls the prerequisite "Procurement Essentials"; the live course is Procurement Foundations, so the text is replaced. **Module-number cross-references ("Procurement Foundations, Module 3/5/6") were written against the source's numbering and have not been checked against the live course.**
- Open items from the author's notes: counsel review of the lessons on gifts, lobbying and conflicts (11.3), teaming fronts and pass-throughs (9.4), and bid coordination (8.4–8.5); the 11.5 position table is based on a verbal description of Zone Leader, Rep and Operator and should be checked against the real roles; the mandatory-versus-preferred wording note (4.2) rests on common practice, not a single authoritative source.

## 2026-12-10 — Procurely User and Admin courses (migrations 0032, 0033)

Generated from `Courses/Procurely - User/` and `Courses/Procurely - Admin/` (configs `courses_procurely-user.json`, `courses_procurely-admin.json`; retrieval questions in `retrieval_procurely-*.json`). The generator's `"format": "procurely"` option converts the draft layout (U1.1 / A1.1 lessons, answer keys in author's notes). Not applied until the owner runs them.

- **User course (0032):** 4 modules, 16 lessons plus 4 checks, 42 pages, 12-question end review, 57 glossary terms, about 124 minutes. **Admin course (0033):** 5 modules, 20 lessons plus 5 checks, 60 pages, 12-question end review, 68 glossary terms, about 146 minutes. Admin stays one course for every staff role so Operators and Agents learn each other's duties.
- Edits made to the source drafts at the owner's direction: promo-code table and promo mentions removed; weekly scorecard targets removed; agent-submission fee: staff no longer state or collect anything, and every fee/payment question goes to the Business Owner (Joseph) (A5.3 says an Agent marks Paid only once the Business Owner has confirmed the fee was settled; owner to confirm that wording); the 48-hour reply promise is worded as what customers are told, not a staff commitment; the A1.3 takeaway no longer says everyone must use two-factor sign-in (required for Zone Leaders and Superadmins only); the line saying every staff member signs an acknowledgment was softened to "may ask you to confirm in writing".
- Practice tasks and labs from the source are not built (labs on hold; they need labelled test accounts and cleanup).
- **Product facts to recheck against the live app before anyone is trained on them** (written from the Procurely manual on 2026-11-30): plan prices and limits (Free $0 / 3, Scout $29 / 7, Agent $149 and Team $199 unlimited, extra seat $99, annual prices), Alliance commit allowances (10, 25, 50), readiness and compatibility point values and thresholds, Qualify bands, the 30-day trial, 8-hour impersonation limit, 30-day portal link, 20-recipient report limit, 7-day lead release, 60-point publish threshold, the 7 a.m. Eastern digest, zone names and county counts.
- **Owner to confirm with engineering:** the manual disagrees on contract-worth scoring when a company has no revenue range (Radar chapter says 0, profile chapter says a neutral 5 of 10; the lessons teach 5).
- **Counsel review:** Alliance message privacy (superadmin-only access, promised in the Terms and Privacy Policy), call-recording consent, texting/autodialing rules, and the Privacy Policy's promise about telling people where their details came from.
- **Decisions still open:** whether Zone Leaders see Zone Health and Benchmark detail in the course or only in the product; who stores signed rules acknowledgments (draft form is in the A1 author's notes); naming the providers that need multi-factor sign-in; Stale status wording in A5; whether Zone Leaders need a short "what runs overnight" lesson; separate platform administration course (old A6) and customer-facing onboarding version are not written.

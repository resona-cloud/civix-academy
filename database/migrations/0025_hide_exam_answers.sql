begin;

-- APPLY ONLY AFTER the matching app code is deployed. Older code reads exam
-- questions with the learner's own session and would show empty exams.
--
-- assessment_questions rows contain the answer keys. The app now reads them
-- server-side, strips the answers, and grades there, so learners need no
-- direct read access. The admin policy is unchanged.
drop policy "Authorized users read published assessment questions" on public.assessment_questions;

commit;

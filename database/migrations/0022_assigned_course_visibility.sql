begin;

-- Courses can now be assigned before Resona Foundations is complete. The
-- learner needs to see that the course is waiting for them, so an active
-- enrollment makes the course row (title, description) readable. Content stays
-- locked: modules, lessons, pages, assessments and glossary terms all still go
-- through can_access_course(), which requires Foundations to be complete.
create policy "Enrolled users see their assigned courses"
  on public.courses for select to authenticated
  using (
    status = 'published'
    and exists (
      select 1 from public.enrollments e
      where e.course_id = courses.id
        and e.user_id = auth.uid()
        and e.status <> 'withdrawn'
    )
  );

commit;

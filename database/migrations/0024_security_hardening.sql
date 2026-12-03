begin;

-- 1. SECURITY DEFINER functions were executable without signing in.
-- Signed-in users keep execute on the helpers because RLS policies call them.
revoke execute on function public.can_access_course(uuid) from public, anon;
revoke execute on function public.has_completed_course(uuid) from public, anon;
revoke execute on function public.has_role(public.app_role) from public, anon;
revoke execute on function public.instructor_can_access_learner(uuid) from public, anon;
revoke execute on function public.is_cohort_member(uuid) from public, anon;
grant execute on function public.can_access_course(uuid) to authenticated, service_role;
grant execute on function public.has_completed_course(uuid) to authenticated, service_role;
grant execute on function public.has_role(public.app_role) to authenticated, service_role;
grant execute on function public.instructor_can_access_learner(uuid) to authenticated, service_role;
grant execute on function public.is_cohort_member(uuid) to authenticated, service_role;
-- Trigger-only: firing the trigger doesn't need execute permission.
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- 2. Learners write their own user_progress rows, so "completed" has to be
-- checked here: the course must be open to them and every gating activity in
-- the lesson must have a passing attempt (attempts are only graded by the
-- server). Lessons already completed are left as they are, and a completed
-- lesson can't slip back to in progress.
create or replace function public.guard_lesson_completion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_course uuid;
begin
  -- Server-side writes and admins editing someone else's record are trusted.
  if auth.uid() is null or new.user_id <> auth.uid() then
    return new;
  end if;

  if tg_op = 'UPDATE' and old.status = 'completed' and old.lesson_id = new.lesson_id and new.status <> 'completed' then
    new.status := old.status;
    new.progress_percent := old.progress_percent;
    new.completed_at := old.completed_at;
    new.completed_page_ids := old.completed_page_ids;
    return new;
  end if;

  if new.status <> 'completed' or exists (
    select 1 from public.user_progress up
    where up.user_id = new.user_id and up.lesson_id = new.lesson_id and up.status = 'completed'
  ) then
    return new;
  end if;

  select m.course_id into target_course
  from public.lessons l join public.modules m on m.id = l.module_id
  where l.id = new.lesson_id;

  if target_course is null or not public.can_access_course(target_course) then
    raise exception 'This lesson is not open to you.' using errcode = '42501';
  end if;

  if exists (
    select 1
    from public.lesson_pages p
    join public.content_blocks b on b.lesson_page_id = p.id
    where p.lesson_id = new.lesson_id
      and b.block_type = 'activity'
      and b.content ->> 'gates_progress' = 'true'
      and not exists (
        select 1 from public.activity_attempts a
        where a.content_block_id = b.id and a.user_id = new.user_id and a.status = 'passed'
      )
  ) then
    raise exception 'Pass every required activity before completing this lesson.' using errcode = '23514';
  end if;

  return new;
end;
$$;

revoke execute on function public.guard_lesson_completion() from public, anon, authenticated;

create trigger user_progress_guard_completion
  before insert or update on public.user_progress
  for each row execute function public.guard_lesson_completion();

commit;

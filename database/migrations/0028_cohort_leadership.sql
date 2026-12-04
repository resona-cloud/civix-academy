-- Zone managers could already read their assigned learners' names, enrollments
-- and flags, but not the progress, exam results or certificates behind them.
begin;

-- Archiving a cohort now ends the access it granted.
create or replace function public.instructor_can_access_learner(target_learner_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.has_role('zone_manager') and exists (
    select 1
    from public.cohort_members instructor_membership
    join public.cohort_members learner_membership
      on learner_membership.cohort_id = instructor_membership.cohort_id
    join public.cohorts cohort
      on cohort.id = instructor_membership.cohort_id
    where instructor_membership.user_id = auth.uid()
      and instructor_membership.member_type = 'instructor'
      and learner_membership.user_id = target_learner_id
      and learner_membership.member_type = 'trainee'
      and cohort.status <> 'archived'
  );
$$;

drop policy if exists "Zone managers read assigned learner progress" on public.user_progress;
create policy "Zone managers read assigned learner progress"
  on public.user_progress for select to authenticated
  using (public.instructor_can_access_learner(user_id));

drop policy if exists "Zone managers read assigned learner attempts" on public.assessment_attempts;
create policy "Zone managers read assigned learner attempts"
  on public.assessment_attempts for select to authenticated
  using (public.instructor_can_access_learner(user_id));

drop policy if exists "Zone managers read assigned learner certificates" on public.certificates;
create policy "Zone managers read assigned learner certificates"
  on public.certificates for select to authenticated
  using (public.instructor_can_access_learner(user_id));

drop policy if exists "Zone managers read assigned learner roles" on public.profile_roles;
create policy "Zone managers read assigned learner roles"
  on public.profile_roles for select to authenticated
  using (public.instructor_can_access_learner(user_id));

commit;

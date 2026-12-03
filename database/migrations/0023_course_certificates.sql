begin;

-- One certificate per course. Earned when every lesson in the course is
-- complete and its exam has a passing attempt (assessments.passing_score, 80).
-- Certificates don't expire. They are issued by the database, so no client can
-- create one directly.

create unique index certificates_user_certification_unique_idx
  on public.certificates (user_id, certification_id);

create or replace function public.issue_course_certificate(p_user_id uuid, p_course_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  course record;
  cert_id uuid;
  learner_org uuid;
begin
  select c.id, c.slug, c.title, c.certification_id into course
  from public.courses c
  where c.id = p_course_id and c.status = 'published';
  if not found then return; end if;

  -- Every lesson complete (and there is at least one).
  if not exists (
    select 1 from public.lessons l join public.modules m on m.id = l.module_id
    where m.course_id = p_course_id
  ) or exists (
    select 1 from public.lessons l join public.modules m on m.id = l.module_id
    where m.course_id = p_course_id
      and not exists (
        select 1 from public.user_progress up
        where up.lesson_id = l.id and up.user_id = p_user_id and up.status = 'completed'
      )
  ) then return; end if;

  -- A passing exam attempt. passed is only ever written by server-side grading.
  if not exists (
    select 1 from public.assessment_attempts t
    join public.assessments a on a.id = t.assessment_id
    where a.course_id = p_course_id and a.assessment_type = 'exam'
      and t.user_id = p_user_id and t.passed
  ) then return; end if;

  select org_id into learner_org from public.profiles where id = p_user_id;
  if learner_org is null then return; end if;

  cert_id := course.certification_id;
  if cert_id is null then
    insert into public.certifications (org_id, slug, title, description, status, passing_score, valid_for_months)
    values (
      learner_org, course.slug || '-certificate', course.title || ' Certificate',
      'Awarded for completing ' || course.title || ' and passing its exam.', 'published', 80, null
    )
    on conflict (slug) do update set slug = excluded.slug
    returning id into cert_id;
    update public.courses set certification_id = cert_id where id = p_course_id;
  end if;

  -- An existing certificate, including a revoked one, is left as it is.
  insert into public.certificates (org_id, certification_id, user_id, certificate_number, expires_at)
  values (learner_org, cert_id, p_user_id, 'CVX-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)), null)
  on conflict (user_id, certification_id) do nothing;
end;
$$;

-- A failure to issue must never lose the progress or exam attempt being saved.
create or replace function public.issue_certificate_on_progress()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform public.issue_course_certificate(new.user_id, m.course_id)
    from public.lessons l join public.modules m on m.id = l.module_id
    where l.id = new.lesson_id;
  exception when others then
    raise warning 'certificate issue failed: %', sqlerrm;
  end;
  return new;
end;
$$;

create or replace function public.issue_certificate_on_attempt()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform public.issue_course_certificate(new.user_id, a.course_id)
    from public.assessments a
    where a.id = new.assessment_id;
  exception when others then
    raise warning 'certificate issue failed: %', sqlerrm;
  end;
  return new;
end;
$$;

revoke execute on function public.issue_course_certificate(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.issue_certificate_on_progress() from public, anon, authenticated;
revoke execute on function public.issue_certificate_on_attempt() from public, anon, authenticated;

create trigger user_progress_issue_certificate
  after insert or update on public.user_progress
  for each row when (new.status = 'completed')
  execute function public.issue_certificate_on_progress();

create trigger assessment_attempts_issue_certificate
  after insert or update on public.assessment_attempts
  for each row when (new.passed)
  execute function public.issue_certificate_on_attempt();

-- Anyone who already qualifies gets their certificate now.
select public.issue_course_certificate(t.user_id, a.course_id)
from public.assessment_attempts t
join public.assessments a on a.id = t.assessment_id
where t.passed and a.assessment_type = 'exam'
group by t.user_id, a.course_id;

commit;

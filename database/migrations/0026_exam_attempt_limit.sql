begin;

-- At most three graded exam attempts per person per exam in any 24 hours. The
-- app checks this too; the trigger holds it when requests arrive together.
-- Keep the numbers in step with lib/learning-engine/attempt-limit.ts.
create or replace function public.enforce_exam_attempt_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.submitted_at is null or not exists (
    select 1 from public.assessments a where a.id = new.assessment_id and a.assessment_type = 'exam'
  ) then
    return new;
  end if;

  perform pg_advisory_xact_lock(hashtext(new.user_id::text || new.assessment_id::text));

  if (
    select count(*) from public.assessment_attempts t
    where t.user_id = new.user_id and t.assessment_id = new.assessment_id
      and t.submitted_at > now() - interval '24 hours'
  ) >= 3 then
    raise exception 'Exam attempt limit reached.' using errcode = '23514';
  end if;

  return new;
end;
$$;

revoke execute on function public.enforce_exam_attempt_limit() from public, anon, authenticated;

create trigger assessment_attempts_enforce_limit
  before insert on public.assessment_attempts
  for each row execute function public.enforce_exam_attempt_limit();

commit;

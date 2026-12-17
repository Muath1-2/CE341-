-- CE341 Study Tutor: run once in this project's Supabase SQL Editor.
-- Adds only CE341's progress table/policies/function. No student history is deleted.
begin;

create table if not exists public.ce341_study_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision integer not null default 1 check (revision > 0),
  values_json jsonb not null default '{}'::jsonb check (jsonb_typeof(values_json) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.ce341_study_progress enable row level security;
alter table public.ce341_study_progress force row level security;
revoke all on public.ce341_study_progress from public, anon, authenticated;
grant usage on schema public to authenticated;
grant select, insert, update on public.ce341_study_progress to authenticated;

drop policy if exists ce341_read_own_progress on public.ce341_study_progress;
create policy ce341_read_own_progress on public.ce341_study_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists ce341_insert_own_progress on public.ce341_study_progress;
create policy ce341_insert_own_progress on public.ce341_study_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists ce341_update_own_progress on public.ce341_study_progress;
create policy ce341_update_own_progress on public.ce341_study_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create or replace function public.ce341_save_progress(p_expected_revision integer, p_study_values jsonb)
returns integer language plpgsql security invoker
set search_path = pg_catalog, public
as $$
declare
  owner_id uuid := auth.uid();
  saved_revision integer;
  item record;
  parsed jsonb;
begin
  if owner_id is null then
    raise exception 'Sign in to save progress' using errcode = '42501';
  end if;
  if p_expected_revision is null or p_expected_revision < 0
    or p_study_values is null or jsonb_typeof(p_study_values) <> 'object'
    or octet_length(p_study_values::text) > 4000000 then
    raise exception 'Invalid progress' using errcode = '22023';
  end if;
  for item in select * from jsonb_each(p_study_values) loop
    if item.key not in ('ce341_progress_v2', 'ce341_reading_v1')
      or jsonb_typeof(item.value) <> 'string' then
      raise exception 'Invalid progress key' using errcode = '22023';
    end if;
    parsed := (item.value #>> '{}')::jsonb;
    if jsonb_typeof(parsed) <> 'object' or not (parsed ? 'version')
      or (item.key = 'ce341_progress_v2' and parsed->'version' <> '2'::jsonb)
      or (item.key = 'ce341_reading_v1' and parsed->'version' <> '1'::jsonb) then
      raise exception 'Invalid progress format' using errcode = '22023';
    end if;
  end loop;
  if p_expected_revision = 0 then
    insert into public.ce341_study_progress(user_id, revision, values_json)
      values (owner_id, 1, p_study_values)
      on conflict (user_id) do nothing
      returning revision into saved_revision;
  else
    update public.ce341_study_progress
      set revision = revision + 1, values_json = p_study_values, updated_at = now()
      where user_id = owner_id and revision = p_expected_revision
      returning revision into saved_revision;
  end if;
  if saved_revision is null then
    raise exception 'Progress changed in another window' using errcode = '40001';
  end if;
  return saved_revision;
end;
$$;
revoke all on function public.ce341_save_progress(integer, jsonb) from public, anon, authenticated;
grant execute on function public.ce341_save_progress(integer, jsonb) to authenticated;
notify pgrst, 'reload schema';
commit;

-- Read-only setup verification. All three policies must have owner checks;
-- both RLS flags must be true; anon privileges must be false.
select relrowsecurity as rls_enabled, relforcerowsecurity as rls_forced
  from pg_class where oid = 'public.ce341_study_progress'::regclass;
select policyname, cmd, roles, qual, with_check from pg_policies
  where schemaname = 'public' and tablename = 'ce341_study_progress';
select has_table_privilege('anon', 'public.ce341_study_progress', 'SELECT') as anon_can_read,
  has_table_privilege('anon', 'public.ce341_study_progress', 'INSERT') as anon_can_insert,
  has_function_privilege('anon', 'public.ce341_save_progress(integer,jsonb)', 'EXECUTE') as anon_can_save;

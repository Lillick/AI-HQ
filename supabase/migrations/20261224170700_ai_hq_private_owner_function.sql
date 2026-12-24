-- Move the SECURITY DEFINER owner helper out of the exposed public API schema.
-- Keep it executable by authenticated sessions only because the RLS policies invoke it.
create schema if not exists private authorization postgres;
revoke all on schema private from public;
revoke all on schema private from anon;
grant usage on schema private to authenticated;

create or replace function private.ai_hq_is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.ai_hq_owners
    where user_id = (select auth.uid())
  );
$function$;

revoke all on function private.ai_hq_is_owner() from public;
revoke all on function private.ai_hq_is_owner() from anon;
grant execute on function private.ai_hq_is_owner() to authenticated;

drop policy if exists "AI HQ allowlisted owner only" on public.ai_hq_activity;
create policy "AI HQ allowlisted owner only" on public.ai_hq_activity
  for all to authenticated
  using (private.ai_hq_is_owner() and owner_id = (select auth.uid()))
  with check (private.ai_hq_is_owner() and owner_id = (select auth.uid()));

drop policy if exists "AI HQ allowlisted owner only" on public.ai_hq_approvals;
create policy "AI HQ allowlisted owner only" on public.ai_hq_approvals
  for all to authenticated
  using (private.ai_hq_is_owner() and owner_id = (select auth.uid()))
  with check (private.ai_hq_is_owner() and owner_id = (select auth.uid()));

drop policy if exists "AI HQ allowlisted owner only" on public.ai_hq_finance_entries;
create policy "AI HQ allowlisted owner only" on public.ai_hq_finance_entries
  for all to authenticated
  using (private.ai_hq_is_owner() and owner_id = (select auth.uid()))
  with check (private.ai_hq_is_owner() and owner_id = (select auth.uid()));

drop policy if exists "AI HQ allowlisted owner only" on public.ai_hq_jobs;
create policy "AI HQ allowlisted owner only" on public.ai_hq_jobs
  for all to authenticated
  using (private.ai_hq_is_owner() and owner_id = (select auth.uid()))
  with check (private.ai_hq_is_owner() and owner_id = (select auth.uid()));

drop policy if exists "AI HQ allowlisted owner only" on public.ai_hq_leads;
create policy "AI HQ allowlisted owner only" on public.ai_hq_leads
  for all to authenticated
  using (private.ai_hq_is_owner() and owner_id = (select auth.uid()))
  with check (private.ai_hq_is_owner() and owner_id = (select auth.uid()));

drop policy if exists "AI HQ allowlisted owner only" on public.ai_hq_tasks;
create policy "AI HQ allowlisted owner only" on public.ai_hq_tasks
  for all to authenticated
  using (private.ai_hq_is_owner() and owner_id = (select auth.uid()))
  with check (private.ai_hq_is_owner() and owner_id = (select auth.uid()));

revoke all on function public.ai_hq_is_owner() from public;
revoke all on function public.ai_hq_is_owner() from anon;
revoke all on function public.ai_hq_is_owner() from authenticated;
drop function public.ai_hq_is_owner();

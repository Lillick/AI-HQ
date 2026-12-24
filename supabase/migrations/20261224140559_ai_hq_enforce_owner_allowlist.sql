-- Enforce the AI HQ owner allowlist consistently.
-- The "AI HQ allowlisted owner only" ALL policies remain in place on each table.
-- Remove older owner_id = auth.uid() policies that would otherwise be OR-combined
-- with the allowlist policies and permit any authenticated user to access own rows.

drop policy if exists "owner inserts own AI HQ activity" on public.ai_hq_activity;
drop policy if exists "owner reads own AI HQ activity" on public.ai_hq_activity;

drop policy if exists "owner deletes own AI HQ approvals" on public.ai_hq_approvals;
drop policy if exists "owner updates own AI HQ approvals" on public.ai_hq_approvals;

drop policy if exists "owner deletes own AI HQ finance" on public.ai_hq_finance_entries;
drop policy if exists "owner updates own AI HQ finance" on public.ai_hq_finance_entries;

drop policy if exists "owner deletes own AI HQ jobs" on public.ai_hq_jobs;
drop policy if exists "owner inserts own AI HQ jobs" on public.ai_hq_jobs;
drop policy if exists "owner reads own AI HQ jobs" on public.ai_hq_jobs;
drop policy if exists "owner updates own AI HQ jobs" on public.ai_hq_jobs;

drop policy if exists "owner deletes own AI HQ leads" on public.ai_hq_leads;
drop policy if exists "owner updates own AI HQ leads" on public.ai_hq_leads;

drop policy if exists "owner deletes own AI HQ tasks" on public.ai_hq_tasks;
drop policy if exists "owner updates own AI HQ tasks" on public.ai_hq_tasks;

-- Grant only the authenticated role the table privileges needed by the owner-verified API.
-- Every table remains protected by the owner_id RLS policies from migration 001.
grant select, insert, update, delete on public.ai_hq_tasks to authenticated;
grant select, insert, update, delete on public.ai_hq_leads to authenticated;
grant select, insert, update, delete on public.ai_hq_approvals to authenticated;
grant select, insert, update, delete on public.ai_hq_finance_entries to authenticated;
grant select, insert, update, delete on public.ai_hq_jobs to authenticated;
grant select, insert on public.ai_hq_activity to authenticated;
grant usage, select on sequence public.ai_hq_activity_id_seq to authenticated;

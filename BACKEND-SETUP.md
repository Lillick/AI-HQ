# AI HQ – backend setup and activation

## Verified status — 2026-12-19

- The dedicated AI HQ Supabase project is active and healthy in the EU region.
- The six workspace tables plus the owner allowlist table exist; RLS is enabled on all seven tables.
- The workspace currently contains eight tasks, eight queued AI jobs, and three activity records.
- Vercel has the Supabase URL, public anon key, and owner identity configuration for the AI HQ project.
- `OPENAI_API_KEY` is present as a variable name but its value is empty. Paid model execution is therefore not ready.
- The free-work endpoint creates clearly labelled, rule-based work templates without an OpenAI request or API charge. It is not autonomous AI research and does not verify prospects.
- The owner-only login and data APIs are implemented. External actions remain disabled and every AI result requires owner review.

**Next activation step:** the owner must add an OpenAI API key in the AI HQ Vercel project only, if paid model execution is wanted. Do not copy keys into chat or Git. No additional Supabase project is needed for the current AI HQ workspace.

**Current state:** backend code and database migration prepared; not connected to a live AI HQ database yet.

## Isolation rule
Create a brand-new Supabase project dedicated to AI HQ. Never select, pause, repurpose, or migrate NÄTVERKET or HÄNG. The owner has previously reached the two-project Free-tier organization limit, so project creation may require a deliberate decision about a separate organization or a paid plan. Do not incur a cost without explicit approval.

## Required Vercel environment variables
Set these for the AI HQ project only, in Vercel Project → Settings → Environment Variables:
- `SUPABASE_URL`: URL of the dedicated AI HQ Supabase project.
- `SUPABASE_ANON_KEY`: publishable/anon key for that project.
- `AI_HQ_OWNER_USER_ID`: exact UUID of the owner's Supabase Auth user. Find it in Supabase → Authentication → Users. Never guess it or share it in chat.
- `OPENAI_API_KEY`: OpenAI API secret. Server-side only; never prefix with `NEXT_PUBLIC_`, never put in HTML, Git, screenshots, or chat.

Do not populate these with NÄTVERKET or HÄNG credentials.

## Database installation
1. Create the separate AI HQ project after confirming a no-cost path and region.
2. Enable email/password Auth; disable public sign-ups after creating the owner account.
3. Apply `supabase/migrations/202612170001_ai_hq_private_workspace.sql` in the new project's SQL editor.
4. Confirm all five tables have RLS enabled and no anon/authenticated grants.
5. Add the four environment variables to Vercel; redeploy after verifying names and scopes.
6. Test with owner, a second authenticated account, and an unauthenticated request. Only the owner should receive data.
7. Do not load real customer, bank, or accounting data until restore and access tests pass.

## Server API
- `GET /api/ai-hq-health` reports configuration presence only; it never returns secrets.
- `GET /api/ai-hq-data?resource=tasks|leads|approvals|finance|jobs`
- `POST /api/ai-hq-data?resource=tasks|leads|approvals|finance|jobs`
- `PATCH /api/ai-hq-data?resource=...&id=<uuid>`
- `DELETE /api/ai-hq-data?resource=...&id=<uuid>`
- `POST /api/ai-hq-run` processes at most one queued AI job after an explicit cost confirmation. Results are saved as `needs_approval`; this endpoint cannot send email, publish, invoice, purchase or change production.

Every data and AI-job request requires `Authorization: Bearer <Supabase access token>`. The server validates the token with Supabase Auth and compares its user ID to `AI_HQ_OWNER_USER_ID`. Database access uses the authenticated user's token and RLS policies; no service-role key is needed. Missing owner configuration fails closed with HTTP 503. Non-owner sessions receive HTTP 403.

## AI job runtime
- The dashboard can create eight starter jobs for COO, Research, Analysis, Sales, Web, Marketing, Finance and QA.
- Each manual run makes one bounded OpenAI API request using `gpt-4.1-mini` with a 500-token output limit. OpenAI API usage is billed separately from ChatGPT.
- A job result is saved for owner review. No autonomous loop, web search, email, calendar, publishing, invoicing, payments or production deployment is enabled.
- Research jobs produce a research plan only; this runtime has no live web-search tool and must not invent prospects or evidence.
- The dashboard asks for confirmation before every model call. Do not add a cron worker until cost limits, monitoring and owner controls are separately reviewed.

## Important boundaries
- This API persists owner workspace records; it does not run AI agents.
- Approval records are a ledger only. They do not send email, publish content, issue invoices, buy services, or make production changes.
- Finance entries are planning data, not statutory bookkeeping.
- No AI provider key or model runtime is configured yet. Agent jobs can be persisted once the database is connected, but no worker executes them yet.
- Keep secrets out of Git and browser code.

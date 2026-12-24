# AI HQ — 2027 execution charter
**Decision date:** 2026-12-24  
**Status:** Approved by owner; execution started  
**Scope:** AI-WEBBYRÅN only. NÄTVERKET and HÄNG are excluded from this operating plan.

## Executive mandate
Turn AI HQ from a planning workspace into a controlled sales-and-delivery operating system. Sales is the highest priority; platform work proceeds in parallel only where it directly enables qualified prospecting, owner approvals, proposal preparation, delivery control or financial reporting.

## Baseline — do not rewrite history
At approval, the owner reports:
- 0 customers reached
- 0 customer conversations
- 0 offers sent
- 0 revenue

These are the business baseline, not a system-generated accounting statement. All future reporting must distinguish:
- prospect records created
- contacts actually sent by the owner
- replies and qualified conversations
- proposals drafted vs approved vs sent
- won work
- invoiced revenue excluding VAT
- cash received
- direct costs, estimated contribution and actual profit

Never count drafts, research, pipeline value or sent proposals as revenue.

## Commercial priorities
1. New and improved websites / landing pages for Swedish SMEs.
2. E-commerce improvements and conversion-focused fixes.
3. Recurring website service, content updates, SEO foundations and AI-assisted marketing.
4. B2B appointment-setting / external sales only for clients with a clear offer, target market, economics and lawful contact process.
5. Holiday-home host packages as a later, bounded test.
6. Meal plans only as a separate small demand test; no health claims or medical nutrition advice.

## Financial targets
- Initial operating target: SEK 30,000/month invoiced excluding VAT.
- Year-end 2027 target: SEK 50,000/month invoiced excluding VAT.
- These are targets, not existing revenue, forecasts or guarantees.
- Track invoiced, paid, overdue, direct costs, contribution margin and profit separately.
- Every offer requires a time estimate, direct costs, risk reserve, delivery capacity and explicit assumptions.

## Weekly operating targets
Targets are operating hypotheses to validate and adjust against actual conversion and capacity:
- Research: up to 20 new Swedish company prospects with evidence and source URLs.
- Analysis: qualify all shortlisted prospects; facts and hypotheses must be separated.
- Sales: prepare up to 10 personalized contact drafts and up to 3 proposal drafts when there is a real buyer signal. No generic quota-driven offers.
- Web production: one useful demo, mini-audit or delivery specification tied to a qualified opportunity.
- Marketing: two publish-ready owned-channel content drafts; nothing is published automatically.
- Finance: one weekly commercial and delivery-capacity review.
- QA: review every proposal and delivery plan before owner approval.
- COO: one weekly scorecard with blockers, decisions, owner and due date.

Do not pad the pipeline to hit targets. If fewer than 20 prospects meet the qualification standard, report the actual number and why.

## Qualification standard
A prospect is sales-qualified only when:
1. The business and official website are identified.
2. A concrete website or e-commerce improvement need is supported by a current observation from the company's own site or another reliable public source.
3. The observation is dated and linked to its source.
4. Facts are separated from hypotheses; no inferred buying intent is presented as fact.
5. A public business contact route or a credible decision path is identified.
6. The proposed first project is narrow, useful and deliverable.
7. The likely scope, hours, direct costs and price hypothesis are estimated.
8. The next owner decision is explicit.

Avoid companies with already functioning websites unless a specific improvement opportunity is demonstrated. Prefer the top three prospects for owner review rather than long generic lists.

## Sales process
Research → analysis/qualification → mini-audit → offer and contact draft → delivery feasibility → financial calculation → QA → owner approval → owner sends manually → conversation → proposal → owner approval → agreement → delivery → acceptance → invoice → payment → service renewal.

The AI team may research public business information, analyze, draft, scope, calculate and prepare. It must not send emails, call, book meetings, sign agreements, create/send invoices in external systems, purchase services, change customer websites or publish content.

Before any outreach campaign, review GDPR, the Swedish Marketing Act and channel-specific rules. No mass outreach or spam. Use only appropriate public business contact routes and respect objections. Do not put real customer or personal data into the AI HQ prototype.

## Owner approval boundaries
Approval is action-specific, not blanket permission. Each proposed external action must state the exact destination, recipient/channel, content, purpose and timing. No outbound contact or other external action is authorized by this charter.

## AI HQ technical priorities — parallel track
Preserve the existing repository and open draft PRs. Do not overwrite or merge them blindly.
1. Reconcile and review existing draft PRs #1, #2 and #3; keep them separate until preview and owner-flow tests pass.
2. Inspect current Vercel deployment and actual backend configuration. READY deployment state alone does not mean the app is live, secure or operational.
3. Verify the dedicated AI HQ Supabase project, migration status, RLS and owner-only authorization. Never reuse NÄTVERKET or HÄNG databases.
4. Verify owner login and owner UUID through an authenticated owner session; never guess or request secrets in chat.
5. Validate create/edit/filter/advance/archive lead workflows and approval audit trail.
6. Validate proposal states: draft, owner-approved, sent by owner, accepted, invoiced and paid.
7. Validate finance dashboard and distinguish forecast, pipeline, invoiced and collected amounts.
8. Add workflow handoffs only after persistence and owner access are tested.
9. Keep scheduled/automatic agent execution disabled until cost caps, logs, failure handling and owner controls are tested.

No new paid infrastructure, subscriptions, deployment upgrades or API spend without explicit owner approval.

## 14-day execution sprint
**Sales track**
- Build and verify the first 20-prospect batch, but present only the three strongest.
- Produce current mini-audits for the best opportunities.
- Prepare personalized drafts and narrow pilot scopes.
- Obtain owner review. No contact is sent by AI HQ.

**Platform track**
- Inventory existing PRs, deployments, environment readiness and database status.
- Test the existing preview safely with fictional data.
- Record every blocker and the exact owner action required.
- Prioritize CRM/approval/pipeline reliability over visual redesign.

## Weekly scorecard
Report actual counts and values, using “not measured” when data is unavailable:
- qualified prospects
- owner-approved drafts
- contacts actually sent by owner
- replies
- qualified conversations
- proposals drafted / approved / sent
- deals won / lost
- invoiced ex VAT
- cash received
- overdue receivables
- direct costs
- contribution margin
- recurring monthly revenue
- available delivery hours and committed hours
- platform blockers and test evidence

## Definition of progress
Progress is not a new strategy document, an AI role label or a draft lead. Progress is a verified prospect, a completed owner decision, a real customer conversation, a paid order, a successful delivery or a tested platform capability. Every weekly review must show evidence.

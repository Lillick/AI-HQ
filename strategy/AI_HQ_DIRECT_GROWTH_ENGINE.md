# AI-HQ: direct growth engine

## Purpose

AI-HQ is the private operating system for the owner's ventures. It is not a public marketplace and should not depend on third-party marketplaces to acquire customers. Its job is to help the owner identify opportunities, qualify prospects, prepare commercial proposals, coordinate delivery, and understand cash flow.

## Product boundaries

- AI-HQ is private and owner-operated.
- NORDLY DIGITAL is the customer-facing digital services brand. The internal project remains AI-WEBBYRÅN.
- CK Investment Group AB is the legal contracting and invoicing entity where applicable.
- NÄTVERKET and HÄNG remain separate products and repositories. AI-HQ may coordinate work for them, but must not merge their public product surfaces into the agency.
- External actions (email, publishing, purchases, invoicing, commitments) require an explicit owner approval and a connected, verified destination.

## Core operating loop

1. **Research** — find businesses through public, permitted sources and record source URL, date checked, and evidence. Do not invent contacts or claim a website audit was performed without evidence.
2. **Qualify** — score fit using observable signals: website status, clarity of offer, mobile usability, contact path, visible conversion friction, and relevance to current service packages.
3. **Prepare** — create a concise opportunity brief, suggested service, scope assumptions, exclusions, price rationale, and draft outreach. Mark every unverified assumption.
4. **Approve** — place external actions in the owner decision queue. Approval is specific to the action and destination; it is not blanket permission for future outreach.
5. **Deliver** — when a deal is accepted, create a delivery record with scope, milestones, required materials, acceptance criteria, and change-request handling.
6. **Measure** — track proposed, accepted, invoiced, and paid amounts separately. Never treat a sent offer as revenue.

## Agent responsibilities

| Role | Responsibility | Required output |
|---|---|---|
| Research | Discover and document prospects | Evidence-backed lead record |
| Analysis | Assess fit and opportunity | Score plus reasons and unknowns |
| Sales | Shape offer and communication | Draft proposal and follow-up plan |
| Web | Scope and build digital work | Delivery plan and acceptance checklist |
| Marketing | Prepare owned-channel content | Draft content and campaign plan |
| Finance | Track price, costs and cash | Margin assumptions and cash status |
| QA | Verify deliverables | Test evidence and defects |
| COO | Coordinate priorities and dependencies | Approved next actions |

## Lead record minimum fields

- Business name and public website
- Source URL and date checked
- Public business contact route, if verified
- Evidence notes and confidence
- Service fit and reason
- Lead stage: new, researching, qualified, draft prepared, approved to contact, contacted, meeting, offer sent, won, lost, parked
- Next action and owner approval state

Do not store sensitive personal information or scrape private contact details. Keep business contact data to what is necessary and lawfully available.

## Commercial guardrails

- Price proposals must state scope, exclusions, delivery assumptions, payment terms, and VAT treatment.
- Do not promise delivery dates before capacity and dependencies are checked.
- Keep offer value, invoiced value, paid value, direct costs, and estimated contribution margin separate.
- Never describe fictional demo records as real leads or customers.
- Do not send customer communications until the exact recipient and sending account are verified.

## First implementation sequence

1. Reconcile and validate the existing owner login, CRM and decision queue before merging PR #1.
2. Resolve the shared `byra/index.html` changes in PR #2 without overwriting PR #1 work.
3. Persist lead records and decision events through the existing Supabase schema and RLS; verify owner-only access.
4. Add evidence fields and a qualification checklist to the lead workflow.
5. Add proposal records with draft, approved, sent, accepted, invoiced and paid states.
6. Add a delivery workspace linked to accepted proposals.
7. Only then enable connected email or other external actions, each behind a specific approval.

## Definition of done for the first usable release

- Owner can sign in and only see their private workspace.
- Owner can create, edit, filter and archive leads.
- Each lead shows evidence, source, confidence and next action.
- Owner can prepare a proposal and review it before any sending.
- External actions are blocked unless account, recipient and approval are valid.
- Dashboard distinguishes pipeline, invoiced revenue and collected cash.
- No production merge or deployment occurs until the owner-flow tests pass.

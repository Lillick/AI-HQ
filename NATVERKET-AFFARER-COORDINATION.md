# NÄTVERKET AFFÄRER / ANBUD – AI HQ coordination

Status: coordination specification only. No production integrations or autonomous jobs enabled.

## System boundary
- NÄTVERKET remains the public product and system of record for public opportunities, organization-owned watchlists, partner requests, bid workspaces, and user permissions.
- AI HQ remains private and coordinates research, source verification, opportunity enrichment, matching suggestions, AI analysis jobs, approvals, and operational reporting.
- AI HQ must not become a public runtime dependency for browsing or logging into NÄTVERKET. If AI HQ is unavailable, NÄTVERKET core flows continue.
- Never duplicate NÄTVERKET CRM or create a second lead register in AI HQ.

## Proposed AI HQ work queues
1. Source research: identify official/licensed procurement and tender feeds; record API terms, reuse rights, update frequency, and attribution requirements.
2. Opportunity verification: deduplicate source notices, validate deadlines, buyer, geography, categories, and original source URLs.
3. Enrichment: create a plain-language summary and structured requirements with source citations.
4. Partner matching: propose companies based on documented capabilities, region, capacity and certifications; never disclose contact details automatically.
5. Bid analysis: parse uploaded tender documents, build requirement matrices, identify missing evidence, and draft non-binding text.
6. Approval: all publish, partner-contact, AI-generated bid draft, customer message, paid action and bid submission operations require explicit human approval.
7. Reporting: track opportunities imported, verified, viewed, saved, partner requests, bids prepared, wins/losses when voluntarily recorded, and revenue.

## Integration contract (future)
- Use authenticated server-to-server requests only; no service-role keys or AI keys in browser code.
- Every job carries NÄTVERKET opportunity/workspace IDs, organization ID, actor, purpose, created timestamp, and approval state.
- AI HQ returns structured results with source references, confidence/unknown fields, and a draft status.
- NÄTVERKET validates ownership and persists approved output. AI HQ cannot read arbitrary tenant data.
- Idempotency keys, audit log, retry limits, cost caps and dead-letter handling are required.
- Do not activate integration until runtime is deployed and credentials are configured on the server.

## First implementation priorities
1. Add an AI HQ project board/work queue for source research and manual opportunity verification.
2. Add a private AI HQ dashboard section for NÄTVERKET AFFÄRER/ANBUD, separate from the existing web-agency CRM.
3. Add a human approval gate and clear task states: research, verify, ready_for_review, approved, rejected, published.
4. Keep external sends, tender submissions, purchases and live deployments disabled by default.
5. Run a small pilot with 5–10 Swedish companies before paid launch.

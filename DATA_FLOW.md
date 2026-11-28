# Data flow

Credit Saint Relief is sandbox-only. Data does not leave the sandbox except through intentionally disabled/absent external integrations.

## Public eligibility and assessment

1. Applicant submits the anonymous assessment form.
2. Server validates debt categories, state, debt total, and selected debts.
3. `EligibilityDecision` and assessment snapshot are stored.
4. `/api/estimate` returns a preliminary decision without returning internal multipliers.
5. Applicant creates an account and verifies email via a route handler that sets the session cookie.

## Identity and personal information

1. Applicant uploads identity documents to private storage.
2. Admin reviews and accepts/rejects documents; each open/download is audited.
3. Applicant submits personal information including SSN.
4. SSN is encrypted at rest; only `ssnLastFour` is displayed.
5. Compliance reviews the submission and can reveal the full SSN only through `/api/admin/ssn-reveal` with re-authentication and audit.

## Offers and payments

1. Applicant enters the balance and credit limit for each selected debt.
2. Admin approves identity documents and personal information.
3. An admin with `offer:manage` prepares the final offer from the entered balances using the active ruleset.
4. Applicant accepts the offer and records a sandbox contribution.
5. Finance reviews and approves reconciliation; no creditor is paid automatically.

## Creditor operations and refunds

1. Admin prepares creditor allocations from verified debt balances and accepted assistance.
2. Creditor records must be approved before execution.
3. Admin executes sandbox creditor payments with fresh re-authentication; attempts and confirmations are recorded.
4. Refunds are flagged, approved, and executed in sandbox only, with provider references recorded.

## Audit

- Every state transition, document view, SSN reveal, payment attempt, creditor payment, refund, and staff change is recorded in `AuditEvent`.
- Events are hash-chained; `verifyAuditChain` validates recent history.
- Metadata is sanitized; secrets and document contents are excluded.

## Email

- `EMAIL_PROVIDER=local_outbox` writes emails to the local outbox for demonstration. No external delivery provider is configured.

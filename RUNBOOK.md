# Runbook

## Local development

```bash
cp .env.example .env
# Fill DATABASE_URL/DIRECT_URL, secrets, and SEED_ADMIN_PASSWORD
npm install
npm run setup
npm run dev
```

Open `http://localhost:3000`. Admin operations are under `/admin`.

## First admin sign-in

1. Open `/admin/login`.
2. Sign in with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`.
3. You are redirected to `/admin/security/setup` to enrol an authenticator app.
4. After MFA enrolment, access admin queues.

## Reset the database

```bash
npm run db:reset
```

This force-resets the Neon schema and re-seeds sandbox rulesets, creditors, and the admin user. Existing application data is destroyed.

## Common admin sequences

| Goal | Steps |
|---|---|
| Advance an application to offer preparation | Approve identity documents, then approve personal information in compliance. |
| Prepare an offer | Use **Prepare final offer** on the application page after personal information is approved. |
| Record a contribution | Applicant accepts the offer and uses `/dashboard/pay`. |
| Finance reconciliation | Finance reviewer approves `/admin/finance/[id]` with fresh re-authentication. |
| Pay a creditor | Prepare the allocation, approve the creditor record, then execute sandbox payment with fresh re-authentication. |
| Refund | Flag a refund case, approve it, then execute sandbox refund with fresh re-authentication. |

## Stuck queues

- If **Prepare final offer** is unavailable, check that personal information is approved and the application is in offer preparation.
- If creditor execution is blocked, check that sandbox mode is enabled, live-money flags are off, and the creditor record is approved.
- If refund execution is blocked, check that the refund is approved and sandbox mode is enabled.
- If an admin cannot sign in, check that MFA is enrolled and the account is active in Staff management.

## Auditing

- Open `/admin/audit` to review recent events and hash-chain validity.
- Audit metadata is redacted; full SSNs are never displayed outside `/api/admin/ssn-reveal`.

## Incidents

- Suspected unauthorized access: deactivate the staff member in `/admin/staff`, which revokes their sessions.
- Suspected SSN exposure: review `/api/admin/ssn-reveal` audit entries; rotate `SSN_ENCRYPTION_KEY` only with a coordinated re-encryption plan (not implemented in this sandbox).
- Payment discrepancy: compare sandbox receipts, creditor payment attempts, and finance review records before adjusting application status.

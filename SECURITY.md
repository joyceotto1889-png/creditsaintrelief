# Security

Credit Saint Relief is a sandbox application. Do not use it for real money, real identity data, or production legal obligations until the production-readiness gate in `Credit_Saint_Relief_OpenCode_Build_Spec.md` is satisfied.

## Authentication and access

- Applicant accounts use password hashing (bcryptjs), email verification, and signed identity-document links.
- Applicant sessions are server-side; cookies are not set during server-component rendering.
- Administrator accounts require MFA enrolment on first sign-in.
- Admin roles are least-privilege: `SUPER_ADMIN`, `COMPLIANCE_REVIEWER`, `FINANCE_REVIEWER`, `OPERATIONS_ADMIN`, `CUSTOMER_SUPPORT`, and `AUDITOR_READ_ONLY`.
- Admin access to protected routes requires an active session; `AUDITOR_READ_ONLY` can read applications and audit but cannot change state.

## Sensitive data

- SSNs are encrypted at rest with `SSN_ENCRYPTION_KEY` and indexed with `SSN_BLIND_INDEX_KEY`; only the last four digits are displayed outside audited reveal paths.
- Full SSN reveal requires `ssn:reveal` permission, a documented reason of at least 8 characters, fresh password and TOTP re-authentication, and an append-only audit entry. Responses are `no-store`.
- Identity documents are stored in private storage and opened through audited admin endpoints.
- Audit metadata is sanitized before storage; SSNs, card data, and document contents must never be written to audit metadata or messages.

## Admin actions

- All admin mutations are server actions guarded by role permissions.
- High-risk actions (identity review, personal-information review, finance approval, creditor payment execution, refund execution, staff changes) require fresh re-authentication where implemented.
- Admin sessions are revoked on staff deactivation or role change.
- Audit events are hash-chained; the admin audit page verifies recent chain integrity.

## Configuration and secrets

- Core secrets (`APP_SECRET`, `SSN_ENCRYPTION_KEY`, `SSN_BLIND_INDEX_KEY`, `SIGNED_LINK_SECRET`) are required and must never be committed.
- `SEED_ADMIN_PASSWORD` is used only to bootstrap the sandbox admin user.
- Optional real integrations (Plaid, Resend, AWS S3/KMS) are absent in this sandbox.
- `.env` is gitignored; `.env.example` contains only placeholder values.

## Known limitations

- No durable job engine or production observability alerting is implemented in this build.
- No external email provider is configured; `EMAIL_PROVIDER=local_outbox` is used for demonstration.
- Test data includes fictional creditor names and demo admin credentials.

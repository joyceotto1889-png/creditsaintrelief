# Credit Saint Relief

Sandbox-first contribution-based debt assistance platform. This repository contains a Next.js 15 App Router web application backed by Neon PostgreSQL. All payment, creditor, and award functionality is **sandbox only**; no live money, card networks, stablecoins, or approved legal terms are included in this build.

## Status

- Build: `npm run build` passes
- Typecheck: `npm run typecheck` passes
- Lint: `npm run lint` passes
- Tests: `npm test` passes (41 baseline tests)
- Database: Neon PostgreSQL, isolated schema `credit_saint_relief`
- Live-money/award flags: disabled by default

## Prerequisites

- Node.js 22+
- A Neon PostgreSQL project (or local Postgres for development)
- Generated secrets for `APP_SECRET`, `SSN_ENCRYPTION_KEY`, `SSN_BLIND_INDEX_KEY`, and `SIGNED_LINK_SECRET`

## Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Fill `.env` with Neon pooled/direct database URLs, generated secrets, and `SEED_ADMIN_PASSWORD` (14+ characters).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma Client, push the schema, and seed sandbox data:
   ```bash
   npm run setup
   ```
5. Start the app:
   ```bash
   npm run dev
   ```

The seed creates `admin@creditsaintrelief.local` (or `SEED_ADMIN_EMAIL`) with the `SEED_ADMIN_PASSWORD`. The seeded administrator must enrol an authenticator app on the admin security-setup page before accessing operations.

## Available scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma Client and create a production build |
| `npm run start` | Start the production server |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push Prisma schema to Neon |
| `npm run db:seed` | Seed sandbox rulesets, creditors, and admin user |
| `npm run db:reset` | Force-reset the database and re-seed |

## Key workflows

1. **Public eligibility** — anonymous assessment produces a preliminary decision without creating an account.
2. **Account and email verification** — applicant signs up, verifies email, then identity documents are requested.
3. **Identity and personal information** — admins review ID documents, then compliance reviews encrypted personal information including masked SSN.
4. **Offer preparation** — admins use the card balances entered by the applicant to prepare a final sandbox offer; creditor statements are not requested.
5. **Sandbox contribution** — the applicant accepts the offer and records a sandbox contribution; finance reviews and approves reconciliation.
6. **Creditor operations** — administrators prepare creditor allocations, review creditor records, and execute sandbox creditor payments with fresh re-authentication.
7. **Refunds** — refunds are flagged, approved, and executed in sandbox only with fresh re-authentication.
8. **Admin operations** — application queues, audit log, integrations posture, ruleset review, and staff management.

## Security posture

- All live-money and live-award flags default to `false`.
- SSNs are encrypted at rest; only the last four are displayed outside audited reveal paths.
- SSN reveal requires permission, a documented reason, fresh password/TOTP re-authentication, and is append-only audited.
- Admin actions are role-based, audited, and high-risk actions require fresh re-authentication.
- Audit events form a hash chain and are verified on the admin audit page.
- Document storage uses a private local adapter in this sandbox; no external storage credentials are configured.
- No full card numbers or CVVs are stored.

## Production-readiness path

This build is sandbox-first, but it is provider-open: payments, creditor disbursements, and refunds use env-selected adapters (`CARD_ACQUIRER_PROVIDER`, `CREDITOR_PAYMENT_PROVIDER`). Set a provider to `mintagepay` and add the `MINTAGEPAY_*` env vars when your processor is ready; no business-logic changes are required.

Before going live you still need:
- Production legal terms, privacy notices, and brand approvals
- Real provider integrations (card acquirer, vault, settlement, email, storage, jobs) and security review
- `PROGRAMME_LIVE`, `CONTRIBUTION_CHECKOUT_ENABLED`, `CREDITOR_DISBURSEMENT_ENABLED`, and related flags flipped only after written approvals
- Durable background job/worker engine
- Final compliance, legal, and financial-programme approvals

See `SECURITY.md`, `DATA_FLOW.md`, `ENVIRONMENT.md`, and `RUNBOOK.md` for operational details.

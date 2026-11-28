# Environment

Credit Saint Relief requires Neon PostgreSQL. Do not use SQLite in this project.

## Required variables

| Variable | Purpose | Example |
|---|---|---|
| `APP_URL` | Application base URL for email links | `http://localhost:3000` |
| `DATABASE_URL` | Pooled Neon connection used at runtime | `postgresql://.../neondb?sslmode=require&schema=credit_saint_relief` |
| `DIRECT_URL` | Direct Neon connection for migrations/pushes | `postgresql://.../neondb?sslmode=require&schema=credit_saint_relief` |
| `APP_SECRET` | Session/signing secret | 32-byte base64 |
| `SSN_ENCRYPTION_KEY` | SSN encryption key | 32-byte base64 |
| `SSN_BLIND_INDEX_KEY` | SSN blind-index key | 32-byte base64 |
| `SIGNED_LINK_SECRET` | Signed identity-document link secret | 32-byte base64 |
| `WEBHOOK_SECRET` | Webhook signature secret | generated secret |
| `JOB_SECRET` | Job/queue secret placeholder | generated secret |
| `CREDITSANT_LEGAL_APPROVAL_REF` | Recorded legal/business approval for the production ruleset | required when `SANDBOX_MODE=false` |
| `SEED_ADMIN_EMAIL` | Sandbox admin email | `admin@creditsaintrelief.local` |
| `SEED_ADMIN_PASSWORD` | Sandbox admin password | 14+ characters |

## Sandbox flags

All default to `false` unless explicitly enabled. Outside sandbox mode, eligibility uses only an `APPROVED` ruleset with `approvedAt` and `CREDITSANT_LEGAL_APPROVAL_REF`; `TEST_ONLY` rulesets cannot drive production estimates.

- `SANDBOX_MODE` — enables fake-provider demos/tests only
- `DEMO_MAILBOX_ENABLED` — demo mailbox/local outbox behavior
- `PROGRAMME_LIVE`
- `CONTRIBUTION_CHECKOUT_ENABLED`
- `CREDITOR_DISBURSEMENT_ENABLED`
- `STABLECOIN_SETTLEMENT_ENABLED`
- `CUSTOMER_AWARD_DISPLAY_ENABLED`

## Provider switching (live-ready)

Payments, creditor disbursements, and refunds go through provider adapters selected by env, so you can switch from sandbox to MintagePay (or another provider) without changing business logic:

- `CARD_ACQUIRER_PROVIDER` — `sandbox` (default) or `mintagepay`
- `CREDITOR_PAYMENT_PROVIDER` — `sandbox` (default) or `mintagepay`
- `FINANCIAL_DATA_PROVIDER` — `sandbox` (default)

When you set a provider to `mintagepay`, also set the `MINTAGEPAY_*` vars below. Live execution additionally requires `PROGRAMME_LIVE=true` and the relevant `*_ENABLED` flag; all default to `false`.

## MintagePay env (add when switching providers)

| Variable | Purpose |
|---|---|
| `MINTAGEPAY_BASE_URL` | MintagePay API base URL |
| `MINTAGEPAY_API_KEY` | MintagePay API key |
| `MINTAGEPAY_API_SECRET` | MintagePay webhook/request signing secret |
| `MINTAGEPAY_MERCHANT_ID` | Your MintagePay merchant ID |
| `MINTAGEPAY_WEBHOOK_SECRET` | MintagePay webhook signature secret |

## Provider providers

All default to sandbox/disabled:

- `CARD_ACQUIRER_PROVIDER=sandbox`
- `CARD_VAULT_PROVIDER=sandbox`
- `MERCHANT_SETTLEMENT_PROVIDER=sandbox`
- `STABLECOIN_TREASURY_PROVIDER=disabled`
- `CREDITOR_PAYMENT_PROVIDER=sandbox`
- `FINANCIAL_DATA_PROVIDER=sandbox`
- `EMAIL_PROVIDER=local_outbox`
- `DOCUMENT_STORAGE_PROVIDER=local_private`

Generate secrets with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Database schema

The Prisma schema uses datasource schema `credit_saint_relief`. Push to Neon with:

```bash
npm run db:push
```

Seed sandbox rulesets, creditors, and admin user with:

```bash
npm run db:seed
```

Reset and reseed with:

```bash
npm run db:reset
```

## Secrets generation

Generate each base64 secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Never commit `.env`. Copy `.env.example` to `.env` and fill only the values needed for the target environment.

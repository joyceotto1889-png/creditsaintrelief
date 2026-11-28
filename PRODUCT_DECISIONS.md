# Product decisions

This file summarises the standing product decisions for Credit Saint Relief. The authoritative consolidated register is `Credit_Saint_Relief_OpenCode_Build_Spec.md`; this file records decisions made during implementation.

## Sandbox-first principle

- All payment, creditor, and award features are sandbox-only in this build.
- `SANDBOX_MODE` enables fake-provider demos/tests only.
- `PROGRAMME_LIVE`, `CONTRIBUTION_CHECKOUT_ENABLED`, `CREDITOR_DISBURSEMENT_ENABLED`, `STABLECOIN_SETTLEMENT_ENABLED`, and `CUSTOMER_AWARD_DISPLAY_ENABLED` default to `false`.

## Money and eligibility

- Money is stored as integer cents.
- The active ruleset `TEST-2026-11-a` is `TEST_ONLY` and not approved for production.
- Eligibility multipliers and assistance amounts are internal calculation details; they are not returned by `/api/estimate`.
- Minimum contribution is $50. Slider maximum is 60% of selected debt or $5,000, whichever is lower.
- Offer validity is 7 days in the test ruleset.
- Product-owner copy decision (26 Nov 2026): after the one-time contribution, customer-facing copy states that Credit Saint keeps handling approved card payments for $3/month. Billing code is not implemented in this build; legal approval is required before launch.

## Workflow decisions

- No middleware is used. Applicant and admin guards are implemented in server layouts/actions.
- Email verification uses a Next.js route handler so the session cookie can be set safely.
- Applicants are not asked for creditor statements. Final offers use the card balances they entered.
- Offer preparation validates card balances and ruleset configuration.
- Creditor payments require an approved creditor record, finance approval, fresh admin re-authentication, and sandbox mode.
- Refunds require flagging, approval, fresh re-authentication, and sandbox mode.

## Brand and copy

- Product-owner decision (26 Nov 2026): Relief messaging states that credit repair enrollment is included automatically and that Credit Saint handles only the card payments the applicant approves—not their other finances. Public copy, draft terms, and the draft privacy notice now use this language; legal approval is still required before launch.
- Brand colours are provisional: `#3C6F90`, `#B1D3EE`, `#905229`.
- Public legal copy uses production-style language, but final approval is still required. No final legal terms, phone numbers, emails, or addresses are invented.
- Sandbox/provider status is shown to administrators, not applicants.

## Provider architecture
- Payment methods, contributions, creditor payments, and refunds use provider adapters selected by env (`CARD_ACQUIRER_PROVIDER`, `CREDITOR_PAYMENT_PROVIDER`).
- Sandbox is the default. Set a provider to `mintagepay` and add `MINTAGEPAY_*` vars to switch; no business-logic changes are required.
- Live execution is gated by `PROGRAMME_LIVE`, `CONTRIBUTION_CHECKOUT_ENABLED`, and `CREDITOR_DISBURSEMENT_ENABLED`, all defaulting to `false`.

## Out of scope in this build

- Durable background job/workflow engine
- Real provider integrations
- Production migrations strategy beyond `prisma db push` for sandbox environments
- Final legal/compliance/finance approvals

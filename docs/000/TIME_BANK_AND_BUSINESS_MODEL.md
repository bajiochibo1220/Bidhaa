# BidhaaLink Time-Bank and Business Model

## Purpose and status

This document defines the intended commercial boundaries for promotional
visibility and records proposed revenue options and unresolved decisions. It
does not authorize a payment product, payment provider, regulated service,
price, license, or custodial arrangement.

The [source platform definition](../bidhaalink/001-platform-definition.md)
describes Time-Bank periods and proposed business models. The
[Shared Kernel catalogue](KERNEL_CAPABILITY_CATALOGUE.md) and
[Shared Kernel specification](../bidhaalink/002-shared-kernel.md) define the
separation between money, payment state, and promotional entitlements.

## Free and paid boundaries

### Intended free participation

Normal browsing, ordinary posting, and ordinary communication are intended to
remain free, subject to reasonable abuse-prevention and safety controls. A
person should not have to pay to receive genuine verification, an unbiased
review, or an organic discovery position.

Any charge for a core participation action—such as applying for a job or
opportunity—is **not approved** by this document. It requires separate product,
inclusion, and legal review before it is introduced.

### Proposed revenue options

The following are possibilities, not approved pricing, revenue forecasts, or
currently available products:

- Time-Bank packages for clearly labelled promotional visibility;
- permitted commissions for eligible transactions;
- enterprise tools;
- API access or licensing;
- white-label licensing;
- clearly labelled sponsorship; and
- aggregated insight products only after privacy and legal review.

No option may compromise safety, privacy, fair organic discovery, or applicable
sector controls. A revenue possibility must not be presented as a live payment
or a guaranteed business outcome.

## Time-Bank entitlement model

Time-Bank is a promotional-visibility entitlement measured in time. It is not
money, a wallet balance, stored value, a deposit, a refund balance, or a betting
stake.

### Package definition

A package is a permissioned offer that states, at minimum:

- the promotional placement or visibility scope it can activate;
- its duration and unit (hourly, daily, monthly, or yearly are source-proposed
  periods);
- the eligible account, organization, category, content, and location scope;
- the applicable price, currency, taxes or fees, and purchase terms once those
  have been approved;
- the placement's sponsorship label and applicable content rules; and
- any start, expiry, cancellation, or refund conditions.

Specific package names, amounts, discounts, targeting options, and duration
definitions remain open product and commercial decisions. The source's
illustrative KES 10/hour is **not an approved price** and must not be used as a
production default or price claim.

### Purchase, activation, and expiry

1. An authorized purchaser selects an available package for a specific
   organization or eligible content item and sees its scope, price, currency,
   terms, and sponsor label before confirming.
2. The platform records the purchase attempt as pending. Starting checkout or
   receiving a client-side success screen does not confirm payment.
3. Activation is allowed only after authoritative payment-provider confirmation
   and any required content, account, and placement eligibility checks.
   Record the entitlement's owner, scope, verified activation time, duration,
   and expiry time.
4. Show the start time, end time, remaining entitlement time, and current
   status. Display dates and time zones clearly. An entitlement is not active
   while payment or eligibility remains pending.
5. At expiry, the promotional placement stops and returns to ordinary
   eligibility rules. Do not silently extend, renew, or restart an entitlement.
6. Cancellation, pause, refund, partial use, and provider reversal behavior
   must follow terms shown before purchase and an approved policy. Those
   detailed rules are unresolved; no outcome is promised here.

Whether packages activate immediately or at a purchaser-selected scheduled
time is an open product decision. Until decided and implemented, do not imply
that a package can be scheduled.

### Sponsorship and ranking

- Every paid placement must be prominently and consistently labelled
  **Sponsored** or **Promoted** wherever the content appears.
- Paid visibility may affect only the explicitly purchased and eligible
  placement. It must not buy an organic ranking, recommendation, verification
  badge, review, professional credential, eligibility decision, moderation
  outcome, or staff action.
- Sponsored content remains subject to ordinary content screening, moderation,
  user preferences, privacy controls, and category or jurisdiction rules.
- Users must be able to distinguish sponsored placements from organic content.
  Explain why a placement is shown where feasible and provide meaningful
  controls.
- Payment does not guarantee impressions, clicks, engagement, conversion,
  sales, provider response, or service quality.

### Purchase history and audit

For each package attempt and entitlement, the purchaser should be able to see
the approved package and scope, responsible person or organization, price and
currency, fees/taxes when applicable, payment status, provider reference where
available, entitlement status, start/end/remaining time, and cancellation or
refund status.

Use explicit states such as **pending**, **confirmed**, **failed**, **refunded**,
or **reversed** only when supported by authoritative evidence. Keep payment
records and time entitlements as distinct records and types. A payment request
is not a settled payment; an entitlement record is not proof of money held.
Retain audit evidence according to an approved purpose and retention policy,
without exposing payment credentials or unnecessary sensitive data.

## Money, payment, and custody boundaries

Payment initiation, provider confirmation, settlement, refund, and promotional
entitlement activation are separate events. The responsible provider and the
authorized platform contract determine the observed state.

Before any checkout, commission, payout, refund, stored value, custody,
escrow, split settlement, lending, insurance, or other regulated financial
capability is enabled, the responsible owners must document the legal entity,
applicable authorization, provider agreement, safeguarding, reconciliation,
refund/chargeback, tax, audit, and support responsibilities. No provider or
license is assumed by this document.

Do not:

- describe Time-Bank time as money or let it be exchanged for cash by default;
- merge promotional entitlements with personal, business, banking, or betting
  balances;
- claim payment success without authoritative provider confirmation;
- enable custody, stored value, escrow, or settlement merely because a design
  mentions a “wallet”; or
- expose provider secrets or raw payment-card security codes.

## Open decisions and approval gates

| Decision | Current status | Required before launch |
|---|---|---|
| **Package prices, currencies, taxes, discounts, and duration definitions** | Open; source examples are illustrative only. | Authorized pricing owner, clear package terms, jurisdiction/tax review, and auditable configuration. |
| **Price-setting authority and change control** | Open; pricing authority must be permission-controlled and audited. | Name accountable roles, define approval and review process, and record each change. |
| **Immediate versus scheduled activation; pause and renewal** | Open. | Define activation trigger, time-zone handling, expiry, pause, renewal consent, and user-visible status. No silent auto-renewal. |
| **Cancellation, refunds, partial use, reversals, and disputes** | Open; no universal outcome is promised. | Publish terms before purchase; define provider evidence, timelines, support, dispute and appeal routes, and reconciliation. |
| **Job-application or opportunity charges** | Proposed idea, not approved. | Product and inclusion assessment plus legal review; do not charge by default. |
| **Verification fees** | Paid verification is not an approved product rule. | Determine whether any cost-recovery fee may exist through legal and inclusion review. No fee may buy a badge, favorable result, or faster eligibility decision. |
| **Custody, stored value, escrow, split settlement, lending, or insurance** | Not authorized by this document. | Applicable legal entity and permissions, provider contracts, safeguarding, operational controls, and documented approval for each capability. |
| **Sponsored-content targeting and measurement** | Open and subject to privacy, safety, and fairness constraints. | Define permitted signals, exclusions, labels, user controls, retention, and audit; exclude sensitive or unauthorized targeting. |
| **Commissions, enterprise tools, API/white-label licensing, and aggregated insights** | Proposed revenue options; none is confirmed. | Product approval, contracts, pricing authority, privacy/legal review, and evidence that each claim is accurate. |

Until the relevant decision is approved and its acceptance evidence exists, keep
the capability disabled or clearly identified as a proposal. Do not fill an
open decision with a guessed price, provider, license, or success state.

## Acceptance conditions

Before a Time-Bank or other paid-visibility capability is released, verify:

1. Money amounts and promotional time are represented and displayed separately;
   no entitlement is presented as a spendable balance.
2. Activation requires authoritative payment confirmation and eligibility;
   pending or failed payment cannot activate a placement.
3. Start, end, remaining time, expiry, sponsorship label, and purchase history
   are visible and consistent with the recorded entitlement state.
4. Expiry stops paid visibility; cancellation, renewal, and refund behavior
   follows approved, disclosed terms.
5. Paid placement does not buy verification, reviews, organic ranking,
   eligibility, moderation outcomes, or service guarantees.
6. Payment, refund, reversal, and custody states are not claimed without
   authoritative evidence and the required approval.

No price, revenue, payment provider, refund outcome, or regulated financial
permission is established by this document.

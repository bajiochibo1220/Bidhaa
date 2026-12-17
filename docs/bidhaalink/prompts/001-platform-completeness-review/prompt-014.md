# Supplemental prompt 014 — FINANCIAL INFRASTRUCTURE

> Original source prompt number: 96. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
We built the wallet, but not the financial operations behind it. This is what makes money move safely and legally.
Core systems:
Escrow — For high-value transactions (real estate, vehicles, events)
Multi-Currency Settlement — FX, rate locking, settlement
Reconciliation — Daily automated with all providers
Chargeback Management — Automated evidence, response
Tax Calculation — Per country, per category, per product
Tax Reporting — Monthly/quarterly/annual
E-Invoicing — Compliant per country
Settlement Accounts — Segregated, proper custody
Fraud Prevention — ML-based, per transaction
AML — Transaction monitoring, SAR filing
KYC — For high-value transactions
PCI-DSS — For card data

THE PROMPT
text
Build the Financial Infrastructure.
GOES IN: /kernel/financial-infra
PURPOSE: Move money safely. Comply with financial regulations. Prevent fraud. Reconcile automatically.
DELIVERABLES:
1. ESCROW SYSTEM
• Buyer pays into escrow
• Funds held (not accessible to seller)
• Seller delivers/fulfills
• Buyer confirms
• Funds released to seller
• Dispute → funds held until resolved
• Refund → funds returned to buyer
• Auto-release after X days
• Fees: 1-2% of transaction
Applies to:
• Real estate (property purchase)
• Vehicles (car, motorcycle)
• Events (high-value tickets)
• Large orders (over X amount)
• Freelance services
2. MULTI-CURRENCY SETTLEMENT
• Support KES, NGN, TZS, UGX, RWF, USD, EUR, GBP
• Real-time FX rates
• Rate locking for X minutes
• Settlement in seller's currency
• FX spread (small, transparent)
• Reporting per currency
• Compliance per currency
3. RECONCILIATION
Daily automated reconciliation with:
• Stripe

• M-Pesa
• Airtel Money
• PayPal
• Banks
• Insurers (FinTech)
• Loan providers (FinTech)
Report:
• Matched transactions
• Unmatched (flagged)
• Discrepancies (investigated)
• Settlement status
• Alerts on mismatch
4. CHARGEBACK MANAGEMENT
• Alert on chargeback
• Auto-collect evidence
• Response submission
• Track win/loss rate
• Prevent fraud (ML)
• Block repeat offenders
• Recover from business
5. TAX CALCULATION
Per country, per category, per product:
• VAT (Kenya 16%, etc.)
• GST (India)
• Sales tax (US)
• Digital services tax
• Withholding tax
• Category-specific taxes
Real-time calculation at checkout.
Tax report generation.
6. TAX REPORTING
• Monthly VAT returns
• Quarterly returns
• Annual returns
• Per jurisdiction

• E-filing integration (where available)
• Audit trail
7. E-INVOICING
• Compliant invoices per country
• Kenya: TIMS/eTIMS
• Nigeria: FIRS
• India: GST e-invoice
• EU: e-invoice standards
• Digital signature
• Submission to authority
• PDF for customer
8. SETTLEMENT ACCOUNTS
• Segregated accounts (proper custody)
• Client funds separate
• Daily sweep to businesses
• Payout schedule (T+1, T+2, T+7)
• Bank reconciliation
• Interest bearing (where possible)
9. FRAUD PREVENTION
• Real-time transaction scoring
• ML-based fraud detection
• Velocity checks
• Device fingerprinting
• Behavior analysis
• IP analysis
• Card testing detection
• Manual review queue
• Automatic blocking
10. AML/KYC
• Transaction monitoring
• Threshold alerts ($10k+)
• Structuring detection
• Sanctions screening
• PEP screening

• Adverse media
• SAR filing (to FRC)
• Record keeping (5+ years)
11. PCI-DSS
• Never store raw card data
• Tokenization via provider (Stripe)
• PCI-compliant infrastructure
• Annual attestation
• Quarterly scans
• Employee training
12. ADMIN UI
• Financial dashboard
• Reconciliation status
• Chargeback management
• Tax reports
• Settlement reports
• Fraud alerts
• AML queue
• Audit log
13. TEST
• Unit: escrow lifecycle
• Integration: full transaction flow
• Integration: reconciliation
• E2E: dispute → resolution
CONFIRMATION:
Report files, systems, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Financial Infrastructure:
text
n Financial Infrastructure
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Volume (24h): KES 24.5M
Transactions: 4,567
Success Rate: 99.2%

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Escrow:
Active: 45 (KES 8.4M)
Released (24h): 12
Disputed: 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Reconciliation:
Stripe: 3 matched
M-Pesa: 3 matched
Airtel: 3 matched
PayPal: 3 matched
Banks: 3 matched
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Tax (Month):
VAT collected: KES 2.4M
VAT remitted: KES 2.4M
Filing status: 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Chargebacks (24h):
Received: 3
Won: 2
Lost: 1
Win rate: 67%
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Fraud:
Blocked: 12 (24h)
Value saved: KES 456,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
AML:
Alerts: 5
Reviewed: 5
SARs filed: 0
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Escrow][Reconciliation][Chargebacks][Tax]
[Settlement][Fraud][AML][Reports]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs

Payment success: ≥ 99%
Reconciliation accuracy: 100%
Chargeback win rate: ≥ 60%
Tax filings on time: 100%
Fraud blocked: ≥ 90%
AML compliance: 100%
PCI-DSS: compliant
Zero regulatory fines


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

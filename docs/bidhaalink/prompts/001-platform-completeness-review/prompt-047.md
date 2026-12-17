# Supplemental prompt 047 — BUSINESS "VAULT" SECURITY (MFA & CRITICAL CHANGES)

> Original source prompt number: 147. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Business "Vault" Security Protocol.
GOES IN: /kernel/security/business-vault
PURPOSE: Prevent payment redirection and account takeover. Require strict dual-channel verification for all critical
business actions.
DELIVERABLES:
1. DUAL-CHANNEL LOGIN
• Every time a Business logs in with a password:
• Generate a 6-digit OTP.
• Send OTP to BOTH the registered Email and registered Phone Number.
• Do NOT allow login until the OTP is entered.
2. CRITICAL CHANGE PROTOCOL (Payment Details, Email, Phone)
When a business clicks "Edit" on Payment Details, Phone, or Email:
• **Step 1:** Re-enter Password.
• **Step 2:** Generate Code A (sent to the OLD Phone).
• **Step 3:** Generate Code B (sent to the OLD Email). *Note: Code A and Code B MUST be different.*
• **Step 4:** Enter both codes.
• **Step 5:** The change is applied.
3. THE 3-LAYER FORGOT PASSWORD (Business Only)
If a business clicks "Forgot Password":
• **Layer 1:** They must answer 3 custom security questions set during registration (e.g., "What is your mother's
maiden name?").
• **Layer 2:** They must upload their Business License or ID.
• **Layer 3:** The system sends a notification to the OLD email/phone ("A password reset was initiated").
• **Layer 4:** After manual approval by the Verification Team, the system sends 2 different codes to the NEW
email/phone to reset.
4. TESTS

• E2E: Try to change a payout number. Verify the system requires password + 2 different OTP codes.
• Security Test: Attempt to bypass OTP -> Blocked.
• Integration: Forgot password triggers a manual review by the Verification Team.
CONFIRMATION:
Report files, tests, workflows.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

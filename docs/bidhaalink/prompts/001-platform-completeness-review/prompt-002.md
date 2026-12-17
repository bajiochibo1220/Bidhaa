# Supplemental prompt 002 — ACCOUNT DELETION & DEACTIVATION

> Original source prompt number: 84. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 83 (Account Settings) is complete.
NOW BUILD: Account Deletion & Deactivation.
GOES IN: /kernel/settings/account
PURPOSE: Long, hard-to-find deletion process (like major platforms). Easy deactivation. Legal compliance. Data
retention.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. DEACTIVATION (Temporary)
• Easy to find in Settings → Account → Deactivate
• One step
• No cooling-off period
• Account hidden
• Notifications paused
• Data preserved
• Reactivate anytime with password
• Reasons (optional): taking a break, privacy, other
**Flow:**
1. User taps "Deactivate Account"
2. Screen explains what happens
3. User confirms
4. Account deactivated
5. Email confirmation
6. Reactivate link

2. DELETION (Permanent)
• Hard to find: Settings → Account → scroll to bottom → Danger Zone → Delete Account
• 7 steps
• Identity verification
• Warnings (specific to user's activity)
• Download data first (recommended)
• Type "DELETE MY ACCOUNT"
• 30-day cooling-off period
• After 30 days → permanent deletion
**Flow (7 steps):**
Step 1: Enter password
Step 2: Enter OTP (email or SMS)
Step 3: Review consequences (dynamic based on user's data):
• "You have 234 posts — they will be deleted"
• "You have 45 favourites — they will be lost"
• "You have KES 2,500 in your wallet — withdraw first"
• "You have 12 reviews — they will be anonymized"
• "You have 5 ongoing bookings — they will be cancelled"
• "You have medical records at 2 facilities — subject to legal retention (7 years)"
• "You have financial records — subject to legal retention (7 years)"
• "You have education records — subject to legal retention"
• "Your messages will be deleted except where law requires retention"
Step 4: Reason for leaving (dropdown):
• Too busy
• Privacy concerns
• Found alternative
• Not useful
• Technical issues
• Other
Step 5: Download your data (optional but recommended):
• [Download JSON] [Download CSV] [Download PDF]
Step 6: Type "DELETE MY ACCOUNT" to confirm
Step 7: Final confirmation
• Summary of what will be deleted
• Summary of what will be retained
• Button: [Permanently Delete in 30 days]

**After step 7:**
• 30-day cooling-off begins
• Email sent with "Cancel Deletion" link
• Account deactivated immediately
• Data retained for 30 days
• Cannot log in (but can request cancellation)
• After 30 days → permanent deletion
• Confirmation email at end
3. WHAT IS DELETED
• Profile (name, photo, bio, etc.)
• Contact info
• Posts
• Favourites
• Handoff logs (aggregated only)
• Messages (except legal retention)
• Consent history (except legal retention)
• Settings
• Devices
4. WHAT IS RETAINED
• Reviews (anonymized — for platform integrity)
• Financial records (7 years — tax law)
• Medical records (7+ years — health law)
• Education records (per education law)
• Tax records (7 years)
• AML/KYC records (5+ years — per regulation)
• Audit log (forever — for compliance)
5. DELETION PREVENTION TOOLS
• Show what user will lose (dynamic)
• Offer alternatives:
• Deactivate instead (preserves data)
• Pause notifications
• Download data
• Contact support
• Human support (for mental health crises)
• Referral to mental health resources (if reason suggests distress)

6. EMAILS
**Email 1 (Immediate):**
Subject: "Your deletion request has been received"
• Confirms request
• 30-day cooling-off period
• Cancel link
• What will happen
**Email 2 (Day 7):**
Subject: "Your account will be deleted in 23 days"
• Reminder
• Cancel link
**Email 3 (Day 23):**
Subject: "Your account will be deleted in 7 days"
• Reminder
• Cancel link
• Final warning
**Email 4 (Day 30):**
Subject: "Your account has been deleted"
• Confirmation
• What was deleted
• What was retained
• Export link (if requested)
7. DELETION FOR BUSINESSES
Businesses have additional considerations:
• Cannot delete if active bookings
• Cannot delete if pending orders
• Cannot delete if regulatory obligation
• Must transfer ownership (if co-admins)
• Must notify staff
• Must refund balances
• Must settle invoices
• 90-day cooling-off (instead of 30)
8. GDPR/ODPC COMPLIANCE
• Right to erasure honored (with legal exceptions)
• Right to be forgotten (for public content)

• Right to data portability (export)
• Legal retention documented
• Data processing agreement
• Data protection officer contact
9. TESTS
• Unit: each deletion step works
• Integration: deletion flow end-to-end
• Integration: legal retention enforced
• Integration: 30-day cooling-off
• E2E: full deletion flow
• E2E: cancellation during cooling-off
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, flow, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Deletion Flow (Step 3):
text
← Delete Account
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nn Before you delete
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Here's what will happen:
n Your profile will be deleted
(name, photo, bio)
n Your 234 posts will be deleted
n Your 45 favourites will be lost
n You have KES 2,500 in wallet
[Withdraw first →]
n Your 5 upcoming bookings will
be cancelled
n Your 12 reviews will be
anonymized (kept for integrity)

n Your medical records at 2
facilities will be retained
for 7 years (health law)
n Your financial records will
be retained for 7 years (tax law)
n Your education records will
be retained per education law
)n Your messages will be deleted
(except legal retention)
[Continue] [Cancel]
Phone — Deletion Step 6:
text
← Confirm Deletion
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
To confirm deletion, type:
DELETE MY ACCOUNT
[_________________________]
n I understand my data will be
permanently deleted after 30 days
n I understand I cannot recover
my account after that
[Delete My Account]
[Cancel]
Phone — Cooling-Off Notice:
text
← Account Scheduled for Deletion
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Your account will be deleted on
December 15, 2025.
30 days from now.
If you change your mind:

[Cancel Deletion]
What happens during this time:
• Your account is hidden
• You cannot log in
• Data retained
• Can be cancelled anytime
After December 15:
• Account permanently deleted
• Data removed (except legal retention)
• Cannot be recovered
[Close]
KPIs
Deactivation completion: ≤ 30s
Deletion flow completion: ≥ 40% (long flow by design)
Cancellation during cooling-off: ≤ 20%
Data export before deletion: ≥ 30%
GDPR/ODPC compliance: 100%
Legal retention honored: 100%
User support during process: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

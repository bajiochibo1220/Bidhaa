# Supplemental prompt 001 — ACCOUNT SETTINGS

> Original source prompt number: 83. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
The entire platform (kernel + social feed + 20 categories) is built.
NOW BUILD: Account Settings.

GOES IN: /kernel/settings (extends Identity kernel)
PURPOSE: Complete account settings for customers and businesses. Every toggle meaningful. Every default safe.
Complete control.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. CUSTOMER SETTINGS — 13 sections
**Section 1: Profile**
• Name (public/private/friends-only toggle)
• Photo (upload, public/private toggle)
• Bio (public/private)
• Username (changeable, 30-day cooldown)
• Date of birth (private; only age shown publicly)
• Gender (private; optional public)
• Language (public)
• Location (city public, exact private)
**Section 2: Contact Info**
• Phone number (nobody/friends/businesses/public)
• Email (nobody/friends/businesses/public)
• WhatsApp (nobody/friends/businesses/public)
• Backup contact (private)
• Verification status per contact
**Section 3: Privacy & Visibility**
• Profile visibility (public/followers/friends/private)
• Who can message me (everyone/followers/friends/nobody)
• Who can comment (everyone/followers/friends/nobody)
• Who can tag me (everyone/followers/friends/nobody)
• Who can mention me (everyone/followers/friends/nobody)
• Who can see my followers/following
• Who can see my favourites
• Who can see my reviews
• Who can see my activity
• Search engine indexing (allow/disallow)
• Show in recommendations (yes/no)
**Section 4: Notifications**
• Per type (30+ types)

• Per channel (in-app, push, SMS, email, WhatsApp)
• Quiet hours (start/end)
• Digest mode (instant/hourly/daily/weekly)
• Language
• Preview text (show/hide)
**Section 5: Security**
• Change password
• MFA (enable per method: TOTP, SMS, email)
• Active sessions (view all, revoke)
• Devices (view all, remove)
• Login alerts (yes/no)
• Login history
• Trusted devices
• Recovery email
• Recovery phone
• Connected apps (OAuth)
**Section 6: Data & Consent**
• Consent Center (per category, per facility, per data type)
• Download my data (JSON, CSV, PDF)
• View my activity
• Delete activity (per time range)
• Data retention preferences
• Data sharing with businesses
**Section 7: Payments & Wallet**
• Wallet balance
• Payment methods (add, remove, default)
• Transaction history (filter by category)
• Subscriptions (view, cancel)
• Receipts (download)
• Invoices
**Section 8: Family & Dependents**
• Linked family members (add, remove)
• Guardian controls (for minors)
• Emergency contacts
**Section 9: Blocked & Muted**
• Blocked users (manage)
• Muted users (manage)

• Blocked businesses (manage)
• Hidden content preferences
**Section 10: Interests & Recommendations**
• Topics I care about
• Categories to see more
• Categories to see less
• Reset recommendation history
• Turn off personalization
**Section 11: Accessibility**
• Language
• Font size (small/medium/large/extra-large)
• High contrast
• Reduced motion
• Dyslexia-friendly font
• Screen reader optimized
• Voice control
• Captions default
• Sign language preference
**Section 12: Verification**
• Verify email (send code, verify)
• Verify phone (send code, verify)
• Verify identity (upload ID for high-trust features)
• Public figure verification (if applicable)
**Section 13: Account**
• Change username
• Change email
• Change phone
• Download data
• Deactivate account
• Delete account (link to Prompt 84)
2. BUSINESS SETTINGS — 14 sections
**Section 1: Business Profile** (see Customer, plus business-specific)
• Business name
• Category (locked)
• Sub-type (locked)
• Description

• Logo, cover, gallery
• Vision, mission, history, motto, colors
• Social media links
**Section 2: Public/Private Toggles (per item)**
• Phone, email, WhatsApp, address
• Exact location (approximate/public/private)
• Prices (public/private/partial)
• Staff list
• Reviews
• History
• Partners
• Jobs
• News
• Photos
• Videos
• Requirements
• Insurance accepted
• Payment methods
• Handoffs
**Section 3: Contact & Hours**
• All contact channels
• Hours per day
• Holiday hours
• Emergency contact
• After-hours contact
**Section 4: Payment & Pricing**
• Payment methods accepted
• Bank details (private)
• Tax ID (private)
• Pricing display
• Discount policy
• Refund policy
• Cancellation policy
**Section 5: Team Management**
• Add staff
• Assign roles
• Permissions (per role)
• Suspend/activate

• Remove staff
• Transfer ownership
• Add co-admins
**Section 6: Notifications**
• Per type, per channel, quiet hours, digest
**Section 7: Security**
• Password, MFA, sessions, devices
• API keys (create, revoke)
• Webhooks (add, test, delete)
• IP allowlist (for API)
• Audit log access
**Section 8: Compliance & Verification**
• Business registration number
• Tax ID
• License numbers (per regulator)
• Certifications
• Insurance
• Submit for verification
• Track verification status
**Section 9: Integrations**
• Payment providers (Stripe, M-Pesa, etc.)
• SMS providers
• Email providers
• Accounting software
• CRM
• ERP
• Calendar
• Custom API
**Section 10: Handoffs**
• Add/edit/delete handoffs
• Order
• Disclaimers
• Analytics per handoff
**Section 11: Content**
• Post content
• Schedule posts
• Manage drafts

• Content calendar
• Media library
**Section 12: Analytics**
• Dashboard access
• Report schedules
• Export data
• API access
**Section 13: Data & Privacy**
• Consent log (per customer)
• Data processing agreement
• Data export
• Data deletion (per customer)
• GDPR/ODPC compliance tools
**Section 14: Account Status**
• Deactivate
• Reactivate
• Delete
3. PUBLIC/PRIVATE ARCHITECTURE
Every field has a visibility setting:
• Public
• Followers only
• Friends only
• Specific people only
• Businesses only
• Private (nobody)
The visibility propagates:
• To profile display
• To search index
• To feed display
• To business view
• To API
4. SETTINGS UI
**Phone:**
• List of sections
• Each section opens a screen

• Toggles prominent
• Save automatically
• Confirmation for major changes
**Desktop:**
• Two-column: left navigation (sections), right content
• Search within settings
• Quick links to frequent settings
5. AUDIT LOG
Every settings change is logged:
• What changed
• When
• Old value → new value
• IP
• Device
User can see their own settings audit log.
6. TESTS
• Unit: each setting saves and applies
• Integration: privacy toggle propagates
• E2E: change settings → verify effect
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, sections, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Settings Home:
text
← Settings
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Profile >
n Contact Info >
n Privacy & Visibility >
n Notifications >
n Security >
n Data & Consent >

n Payments & Wallet >
nnnnn Family & Dependents >
n Blocked & Muted >
n Interests & Recommendations >
n Accessibility >
n Verification >
nn Account >
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Log Out]
Phone — Privacy Settings:
text
← Privacy & Visibility
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Profile visibility
[Public] [Followers] [Friends] [Private]
l Public
Who can message me
[Everyone] [Followers] [Friends] [Nobody]
l Everyone
Who can comment on my posts
[Everyone] [Followers] [Friends] [Nobody]
l Friends
Who can tag me
[Everyone] [Followers] [Friends] [Nobody]
l Followers
Who can mention me
[Everyone] [Followers] [Friends] [Nobody]
l Followers
Who can see my followers
[Everyone] [Followers] [Friends] [Nobody]
l Public
Who can see my favourites
[Public] [Followers] [Friends] [Private]
l Private

Who can see my reviews
[Public] [Followers] [Friends] [Anonymous]
l Public
Search engine indexing
[Allow] [Disallow]
l Disallow
Show in recommendations
[Yes] [No]
l Yes
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — Business Settings:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Settings n Public Profile n
n n nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn n
n Profile n Visibility: n
n Contact n Phone: [Public n] n
n Privacy n Email: [Public n] n
n Team n WhatsApp: [Public n] n
n Security n Address: [Public n] n
n Compliance n Exact location: [Approximate n] n
n Integrationsn Prices: [Public n] n
n Handoffs n Staff list: [Public n] n
n Content n Reviews: [Public n] n
n Analytics n History: [Public n] n
n Data n Partners: [Public n] n
n Account n Jobs: [Public n] n
n n News: [Public n] n
n n n
n n [Save] [Reset] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Settings findability: ≤ 3 taps
Settings load: ≤ 500ms
Privacy toggle propagation: ≤ 1s

Settings save: ≤ 300ms
Audit log completeness: 100%
Default settings safe: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

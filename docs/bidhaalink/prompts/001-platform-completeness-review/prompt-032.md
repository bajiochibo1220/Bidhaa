# Supplemental prompt 032 — VULNERABLE POPULATIONS

> Original source prompt number: 114. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
The platform serves everyone, including those most at risk. Special design is needed for vulnerable groups.
Groups:
Domestic violence survivors
Refugees and displaced
Undocumented persons
Elderly
Mentally ill
Disabled
Minors
Human trafficking survivors
Addicts (drugs, gambling)
Very low income
THE PROMPT
text
Prompt 113 (ESG) is complete.
NOW BUILD: Vulnerable Populations Support.
GOES IN: /kernel/vulnerable-populations
PURPOSE: Protect and serve those most at risk. Safety, privacy, accessibility, dignity.
DELIVERABLES:
1. DOMESTIC VIOLENCE
• Hidden accounts (no trace)
• Safe messaging (no logs)
• Quick exit button
• Resource links
• Emergency contacts
• Location sharing off by default
• No contact with abuser

• Shelter finder
• Legal aid finder
• Safety planning tool
2. REFUGEES & DISPLACED
• Multi-language (refugee languages)
• No address required
• UNHCR integration
• Camp directory
• Services directory
• Family reunification
• Legal aid
• Healthcare access
• Education access
• Work permits info
3. UNDOCUMENTED
• Pseudonymous accounts
• No ID required for basics
• Services that don't require ID
• Legal aid
• Advocacy
• Healthcare access (where available)
• Education access (where available)
4. ELDERLY
• Simplified UI
• Large text default
• Scam protection
• Emergency contacts
• Health monitoring
• Medication reminders
• Family connection
• Loneliness support
5. MENTALLY ILL
• Crisis intervention
• Crisis hotline links

• Suicide prevention
• Mental health resources
• Therapist finder
• Support groups
• Medication info
• Trigger warnings
6. DISABLED
• Full WCAG AAA (not just AA)
• Assistive tech support
• Sign language videos
• Audio description
• Screen reader optimized
• Voice control
• Switch control
• Large touch targets
• High contrast
• Accessibility certified
7. MINORS
• Age verification
• Parental consent
• COPPA/GDPR-K compliance
• Safe mode
• Restricted content
• No targeted ads
• Data minimization
• Right to erasure
8. HUMAN TRAFFICKING
• Anonymous reporting
• Hotline links
• Resource directory
• Victim support
• Legal aid
• Safe housing
• Employment support
9. ADDICTION

• Gambling self-exclusion
• Spending limits
• Reality checks
• Helpline links
• Recovery resources
• Support groups
• Drug addiction resources
10. VERY LOW INCOME
• Free tier
• Data-light mode
• Offline mode
• SMS/USSD
• Voice IVR
• Local language
• Essential services
11. ADMIN UI
• Vulnerable population dashboard
• Safety features status
• Resource directory
• Incident response
12. TEST
• Integration: each group's features
• Privacy tests (no leaks)
• Safety tests
• Accessibility tests
CONFIRMATION:
Report files, features, tests, KPIs.
EXPECTED LAYOUT
Phone — Domestic Violence Mode:
text
← Safe Mode
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Quick Exit] ← Always visible

nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Resources:
n Hotline: 1195
n Shelters near you: [Map]
nn Legal aid: [Find]
n Support groups: [Find]
n Safety plan: [Create]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Privacy:
3 No logs of your activity
3 No location sharing
3 Hidden from contacts
3 Incognito browsing
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Emergency:
[Call 999] [Call 1195]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Elderly Mode:
text
← Home
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Large text enabled]
Good morning, Margaret
[Book Doctor] (large)
[Call Family] (large)
[My Medicines] (large)
[Emergency] (large, red)
Upcoming:
n Medicine at 8am
n Doctor tomorrow 3pm
n Daughter call Sunday
[Help]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Vulnerable population reach: ≥ 10% of users

Safety features adoption: ≥ 50% who need them
Accessibility (WCAG AAA): 100%
Crisis response: ≤ 1 min
No privacy leaks: 100%
Trust: ≥ 4.5/5


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

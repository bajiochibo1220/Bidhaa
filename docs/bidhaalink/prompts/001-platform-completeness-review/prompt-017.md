# Supplemental prompt 017 — CRISIS MANAGEMENT

> Original source prompt number: 99. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
Crises will happen. The question is whether the platform responds well.
Crisis types:
Data breach
Service outage (major)
Regulatory investigation

Cyberattack
PR crisis
Key person departure
Natural disaster (affects operations)
Political instability (affects operations)
Fraud ring
CSAM incident
Misinformation spread
Physical security incident
Supplier failure
Funding crisis
For each: Prepared response, clear communication, documented procedure, tested regularly.
THE PROMPT
text
Build the Crisis Management system.
GOES IN: /kernel/crisis
PURPOSE: Prepare for, respond to, and learn from crises. Minimize impact. Maintain trust.
DELIVERABLES:
1. CRISIS TYPES
Documented playbooks for:
• Data breach
• Service outage
• Regulatory investigation
• Cyberattack
• PR crisis
• Key person departure
• Natural disaster
• Political instability
• Fraud ring
• CSAM incident

• Misinformation
• Physical security
• Supplier failure
• Funding crisis
2. CRISIS TEAM
Roles:
• Incident Commander
• Communications Lead
• Legal Lead
• Technical Lead
• Scribe
• Liaison (to authorities)
On-call rotation. Contact list. Escalation paths.
3. DETECTION & ALERTING
• Automated detection (SIEM, Sentry, etc.)
• Manual reporting
• Escalation rules
• Notification (Slack, PagerDuty, SMS, call)
• War room activation
4. RESPONSE PHASES
1. Preparation (always)
2. Detection
3. Triage (severity)
4. Containment
5. Eradication
6. Recovery
7. Lessons learned
5. COMMUNICATION PLAN
• Internal (Slack, email)
• External (status page, email, social)
• Regulatory (within 72h for GDPR)

• Users (within reasonable time)
• Press (if needed)
• Templates per crisis type
6. STATUS PAGE
• Public status page
• Real-time updates
• Incident history
• Subscriber notifications
7. RUNBOOKS
Per crisis type:
• Step-by-step procedure
• Who does what
• Decision tree
• Communication templates
• Technical commands
• External contacts
8. TABLETOP EXERCISES
• Quarterly exercises
• Simulated crises
• Cross-functional teams
• Learn from mistakes
• Update playbooks
9. POST-MORTEMS
• Blameless
• Root cause analysis
• Timeline
• What went well
• What went wrong
• Action items
• Published internally
• Public report if applicable
10. CRISIS COMMUNICATION
• Templates per type

• Pre-approved messaging
• Legal review
• Spokesperson training
• Media relations
• Social media monitoring
• Q&A prep
11. REGULATORY COORDINATION
• Contact list per regulator
• Reporting requirements per type
• Timeline per regulation
• Legal counsel
• Documentation
12. LEGAL COORDINATION
• Internal counsel
• External counsel
• Evidence preservation
• Litigation hold
• Discovery
13. ADMIN UI
• Crisis dashboard
• Incident management
• Communication tools
• Runbooks
• Contacts
• Post-mortem library
14. TEST
• Integration: crisis activation
• E2E: tabletop exercise
• E2E: communication flow
CONFIRMATION:
Report files, playbooks, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Crisis Management:

text
n Crisis Management
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Current Status: n Normal
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Incidents:
• Nov 5: Minor service outage (resolved 30min)
• Oct 28: Phishing attempt (blocked)
• Oct 15: CSAM incident (resolved)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Playbooks Ready:
3 Data breach
3 Service outage
3 Regulatory investigation
3 Cyberattack
3 PR crisis
3 Natural disaster
3 CSAM incident
3 Fraud ring
3 (6 more)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
On-Call Rotation:
Primary: J. Smith
Secondary: M. Doe
Escalation: CTO
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Last Tabletop Exercise: Oct 2025
Next: Jan 2026
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Post-Mortems (12 months): 8
All action items completed 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Crisis Dashboard][Playbooks][Contacts]
[Post-Mortems][Tabletop][Communication]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Crisis response: ≤ 1h

Communication: ≤ 4h external
Regulatory notification: ≤ 72h (GDPR)
User notification: ≤ 24h
Post-mortem: ≤ 7 days
Tabletop exercises: quarterly
Action items completed: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

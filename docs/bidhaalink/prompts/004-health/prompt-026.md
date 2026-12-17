# Prompt 026 — HANDOFF LINKS MANAGEMENT

> Source prompt number: 23. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 48–51.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Handoff Links Management
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[+ Add Handoff Link]
Active Handoffs:
1. Patient Portal
Description: Log in to view your records
URL: https://portal.agakhanhospital.org
Category: portal
Disclaimer: Required
Active:
Clicks: 456
[Edit] [Disable] [Delete]
2. Book Appointment
Description: Book an appointment online
URL: https://booking.agakhanhospital.org
Category: booking
Disclaimer: Not required
Active:
Clicks: 234
[Edit] [Disable] [Delete]
3. Lab Results
...
Phone — Small Clinic Admin Dashboard:
text

My Clinic
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Today:
Appointments: 12
New patients: 3
Revenue: KES 24,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Appointments][Patients][Records]
[Prescriptions][Payments]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Today's Schedule:
09:00 Jane D. – Checkup
09:30 John S. – Follow-up
10:00 Amy W. – Consultation
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Home][Patients][Appts][Msg][More]
EXPECTED FUNCTIONALITY
•
Super Admin creates top-level admins
•
Department creation → auto-provisions Department Admin dashboard
•
Each role sees only their scope
•
Finance only visible to Super Admin
•
Handoff management works (add, edit, delete, reorder, analytics)
•
Content composer works
•
Replication works
•
Provider consultation works (for small clinics)
•
Tests pass
KPIs
•
Scope enforcement: 100%
•
Cascade depth: ≥ 6
•
Replication time: ≤ 5s
•
Finance privacy: 100%
•
Handoff management: 100%
•
Handoff clicks visible: 100%
•
Admin load: ≤ 1s
•
Content composer success: ≥ 99%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

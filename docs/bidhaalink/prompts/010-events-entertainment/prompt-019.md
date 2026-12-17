# Prompt 019 — CHECK-IN · BLANKETS & WINE

> Source prompt number: 16. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 34–36.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Check-In · Blankets & Wine
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Scan QR] [Search Name] [Will-Call]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Real-time:
Checked-In: 1,234 / 3,200
Rate: 85/min
Gates:
Gate A: 456
Gate B: 512
Gate C: 266
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Check-Ins:
2:15 PM - Jane D. (Regular)
2:14 PM - John S. (VIP)
2:14 PM - Mary W. (Group)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Alerts:
• Unusual activity at Gate B
• 3 invalid QR codes detected
Desktop — Itinerary/Agenda (Conferences):
text
Agenda · Tech Conference 2025
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Day 1: Nov 20
9:00 - Opening Keynote
Speaker: Safaricom CEO
Room: Main Hall
10:30 - Panel: AI in Africa
Speakers: 4 panelists
Room: Main Hall
13:00 - Lunch
14:00 - Breakout: Cloud
Speaker: AWS
Room: Room A
...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Add Session] [Edit] [Reorder]
EXPECTED FUNCTIONALITY
•
Event CRUD works
•
Ticket types CRUD works
•
Ticket sales work
•
QR codes generate
•

Check-in works (mobile scanner)
•
Real-time attendance updates
•
Performers management works
•
Sponsors management works
•
Agenda builder works
•
Live stream config works
•
Handoffs work
•
Cascading works
•
Finance private
KPIs
•
Event creation: ≤ 15 min
•
Ticket purchase: ≤ 30s
•
Check-in: ≤ 5s per attendee
•
Real-time accuracy: 100%
•
Handoff clicks: ≥ 30%
•
Finance privacy: 100%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

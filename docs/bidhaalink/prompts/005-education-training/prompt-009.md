# Prompt 009 — // ... ALL 13 SUB-TYPES

> Source prompt number: 8. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 13–14.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
// ... all 13 sub-types
},
protectedAreas: ["Finance", "Payroll", "Legal", "Cyber Security", "HR Disciplinaries", "Salary
Reviews", "Strategic Plans", "Board Confidential"],

cascadeEnabled: true,
studentAdminAllowed: {
"primary": false,
"junior-secondary": false,
"senior-secondary": false,
"tvet": true,
"polytechnic": true,
"vocational": true,
"college": true,
"university": true,
"postgraduate": true,
"online-bootcamp": true,
"lifelong-learning": true,
"special-needs": false,
"international": false
}
});
4. REGISTER EDUCATION CONTENT TYPES
feed.registerContentTypes("education", [
{ name: "CourseAnnouncement", cardType: "product", actions: ["apply", "talk"] },
{ name: "InstitutionNews", cardType: "user_post", actions: ["like", "comment", "share",
"save", "follow"] },
{ name: "StudentAchievement", cardType: "user_post", actions: ["like", "comment", "share",
"save"] },
{ name: "GraduationAnnouncement", cardType: "event", actions: ["rsvp", "share"] },
{ name: "ScholarshipAnnouncement", cardType: "scholarship", actions: ["apply", "talk",
"save"] },
{ name: "EventAnnouncement", cardType: "event", actions: ["rsvp", "buy", "talk"] },
{ name: "CoursePromotion", cardType: "product", actions: ["apply", "talk"] },
{ name: "AttachmentAnnouncement", cardType: "job", actions: ["apply", "talk"] },
{ name: "JobAnnouncement", cardType: "job", actions: ["apply", "talk"] }
]);
5. REGISTER EDUCATION REQUIREMENT TEMPLATES
Seed 100+ templates:
- Textbooks (per subject, per course)
- Lab coats, lab goggles
- Scientific calculators
- Geometry sets
- Laptops (4GB RAM Lenovo, 8GB RAM, etc.)
- Tablets
- Software licenses (MATLAB, AutoCAD, Adobe, etc.)
- Uniforms (daily, sports, boarding)
- Sports kit (per sport)
- Shoes (school, sports)
- Stationery
IMPLEMENTATION STEPS: 1. Identify the feature’s owner (domain vs Shared Kernel), exact users, permissions and
acceptance flow. 2. Create required typed interfaces, database models, migrations and input schemas for every relevant
field/status in the source extract. 3. Create secure server-side APIs/services, role and ownership checks, error handling,
and auditable events. 4. Create the smallest complete accessible responsive frontend journey for this feature, including
loading, empty, validation, success and failure states. 5. Connect relevant Kernel components using real contracts; use
provider adapters for unconfigured external services and do not simulate production success. 6. Document configuration,
dependencies and any source ambiguity. Implement only this prompt’s bounded feature, leaving other features for later
prompts.
SUCCESS CRITERIA / TEST GATE: All specified data fields, user actions, roles, workflows and relevant integrations in this
source extract are traceable to working code or an explicitly blocked regulated/external dependency. Test a normal

authorized journey, invalid input, unauthorized role, missing/expired data, and relevant error/retry paths. Test data isolation
and responsive/keyboard accessibility when UI is created. Run and report actual lint, typecheck, unit/integration tests,
migration checks and production build. Fix all failures before declaring PASS. Report new files, endpoints, test
names/results, unresolved dependencies and the next prompt number. STOP; never advance automatically.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

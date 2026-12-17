# Prompt 015 — - AUTOMATED TESTS

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 36–39.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Automated tests
- Automated deployment
- Rollback
- Blue-green deployment
**Monitoring:**
- Uptime (Pingdom, Better Stack)

- Performance (Sentry, New Relic)
- Errors (Sentry)
- Logs (Datadog, Logtail)
- Alerts (PagerDuty, Opsgenie)
**Backups:**
- Daily database backups
- Media backups
- Off-site storage
- Restore drills
**Disaster Recovery:**
- RTO: ≤ 1h
- RPO: ≤ 1h
- Documented procedures
- Regular drills
11. LAUNCH CHECKLIST
**Technical:**
- [ ] All tests pass (unit, integration, E2E)
- [ ] Load tests pass
- [ ] Security audit passes
- [ ] Accessibility audit passes
- [ ] Performance budgets met
- [ ] All environments configured
- [ ] Deployment successful
- [ ] Rollback tested
**Content:**
- [ ] All 20 categories live
- [ ] Seed data verified
- [ ] Sample businesses verified
- [ ] Legal pages published
- [ ] Privacy policy published
- [ ] Terms published
- [ ] Cookie policy published
**Operational:**
- [ ] Support team trained
- [ ] Support channels live
- [ ] FAQ published
- [ ] Documentation published
- [ ] On-call rotation set
- [ ] Incident response plan
- [ ] Monitoring dashboards live
- [ ] Alerting configured
**Marketing:**
- [ ] Landing page
- [ ] Social media accounts
- [ ] Press kit
- [ ] Launch announcement
- [ ] Outreach to first facilities
- [ ] Outreach to first businesses
**Legal:**
- [ ] Company registered
- [ ] Licenses obtained
- [ ] Data protection registration (ODPC)
- [ ] Tax registration
- [ ] Insurance
**Financial:**
- [ ] Payment providers live
- [ ] Refund process
- [ ] Billing process

- [ ] Financial projections
- [ ] Runway
12. POST-LAUNCH MONITORING
**Week 1:**
- Monitor uptime (24/7)
- Monitor errors
- Monitor performance
- Monitor user feedback
- Fix critical bugs within 24h
- Daily standups
**Week 2-4:**
- Analyze user behavior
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

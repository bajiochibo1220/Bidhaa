# Prompt 011 — - EVENTS → FINTECH (INSURANCE)

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 22–25.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Events → FinTech (insurance)
- Events → Hardware (stage, tents)
- Events → Technology (sound, lighting)
- FinTech → every category (loans, insurance, payments)
- Automotive → FinTech (auto insurance, financing)
- Automotive → Retail (parts)
- Automotive → Hardware (accessories)
- Automotive → Technology (GPS, dash cam)
- Automotive → Real Estate (parking)
- Automotive → Government (registration, license)
For every link:
- Verify the link works
- Verify the count updates
- Verify the click opens the business list
- Verify the anchor window persists
- Verify the return-to-context works
2. PERFORMANCE OPTIMIZATION
**Page Load:**
- First Contentful Paint: ≤ 1.5s (4G)
- Time to Interactive: ≤ 3s (4G)
- Largest Contentful Paint: ≤ 2.5s (4G)
- Cumulative Layout Shift: ≤ 0.1
- Total Blocking Time: ≤ 200ms
**API:**
- Response p95: ≤ 300ms
- Response p99: ≤ 800ms
- Error rate: ≤ 0.1%
- Uptime: ≥ 99.9%
**AI:**
- First-token: ≤ 800ms
- Full response: ≤ 5s
- Streaming: smooth
**Search:**
- Response: ≤ 300ms p95
- Autocomplete: ≤ 100ms
**Feed:**
- Initial load: ≤ 500ms
- Infinite scroll: 60fps
**Video:**
- First frame: ≤ 1s (4G)
**Anchor Window:**
- Restore: ≤ 100ms
**Techniques:**
- Code splitting (Next.js dynamic imports)
- Lazy loading (images, components, routes)
- Image optimization (WebP, AVIF, responsive)
- CDN for static assets
- Database indexes (all frequently queried fields)
- Query optimization (Prisma select, include)
- Caching (Redis for sessions, Meilisearch for search)
- Compression (gzip, brotli)
- Preloading critical routes
- Prefetching on hover

- Service worker for offline
- HTTP/2, HTTP/3
- Edge functions for global low latency
3. SEO
**Technical:**
- XML sitemap (per category, per language)
- robots.txt
- Canonical URLs
- Hreflang (multi-language)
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

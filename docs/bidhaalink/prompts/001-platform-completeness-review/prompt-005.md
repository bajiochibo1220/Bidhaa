# Supplemental prompt 005 — AI ADMIN

> Original source prompt number: 87. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 86 (Database Admin) is complete.
NOW BUILD: AI Admin.
GOES IN: /kernel/platform-admins/ai
PURPOSE: Manage the platform's AI models at scale. Training, deployment, monitoring, guardrails, ethics.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. AI MODELS
• Chatbot (GPT-4 or similar)
• Recommendation engine
• Matching engine
• Moderation (spam, hate, CSAM)
• Translation
• Speech-to-text
• Text-to-speech
• Medical AI (Health)
• Fraud detection
• Search ranking
2. MODEL LIFECYCLE
• Training
• Evaluation
• Deployment
• Monitoring
• Versioning
• Deprecation
3. GUARDRAILS

• Per category
• Per user role
• Prompt injection prevention
• Jailbreak prevention
• Hallucination detection
• Bias detection
• Content filtering
4. GOVERNANCE
• Model cards
• Documentation
• Transparency reports
• AI ethics board
• Human-in-the-loop
• Explainability
• Audit trail
5. COST OPTIMIZATION
• Token usage tracking
• Model selection (per task)
• Caching
• Batch processing
• Cost per query
6. ADMIN UI
• Dashboard (models, versions, usage, cost)
• Model management
• Guardrails configuration
• Ethics board
• Transparency reports
7. TESTS
• Unit: each model
• Integration: models together
• Bias tests
• Hallucination tests
• Jailbreak tests
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, models, tests, KPIs.
EXPECTED LAYOUT
Desktop — AI Admin:
text
n AI Admin
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Models: 12 active
Cost (24h): $234
Tokens (24h): 12.4M
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Guardrails:
Blocked requests: 234 (24h)
Hallucinations detected: 5
Bias flags: 0
Jailbreak attempts: 12 (all blocked)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Model performance:
Chatbot: p95 720ms 3
Recommendation: p95 45ms 3
Matching: p95 120ms 3
Moderation: p95 34ms 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Models] [Guardrails] [Costs] [Ethics]
[Transparency] [Logs]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
First-token latency: ≤ 800ms
Hallucination rate: ≤ 0.5%
Bias flags: 0
Jailbreak block: 100%
Cost per query: ≤ $0.001
Model uptime: ≥ 99.9%

Transparency report: quarterly


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

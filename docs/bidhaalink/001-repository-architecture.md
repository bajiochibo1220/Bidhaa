# repository architecture

> Source: BidhaaLink Complete Master System Document, November 2026. This is a text-normalized working copy; the supplied PDF remains the source of record.

BIDHAALINK
DOCUMENT 001
GREENFIELD REPOSITORY FOLDER AND
FILE ARCHITECTURE
FROM SCRATCH • Future-state requirements and test-gated implementation sequence • November 2026
GREENFIELD STARTING POINT
Start with an EMPTY project directory. There is NO existing application, database, deployment, configuration, migration, or
code to inspect, update, refactor, preserve or migrate. Every prompt creates new files from scratch. No mock production
integration may be presented as real.

TARGET FOLDER ORGANIZATION
/BidhaaLink
/apps
/web
/mobile-android
/mobile-ios
/packages
/shared-kernel
/database
/security
/ui
/ai-engine
/config
/testing
/domains
/social-platform
/health
/education
/agriculture
/real-estate
/hospitality
/travel
/events
/fintech
/automotive
/retail
/service
/infrastructure
/docker
/ci-cd
/observability
/deployment
/docs
/architecture
/api
/security
/runbooks
/decisions
/scripts
REQUIRED REPOSITORY AND FILE RULES
The planned structure separates apps, packages, domains, infrastructure, documentation and scripts. Use a TypeScript
monorepo with package boundaries, Next.js web app, PostgreSQL/Prisma database, shared Kernel, security, UI and AI
packages. Mobile Android and iOS must have honest contracts/placeholders until their own implementation phases. Each
created folder must have documented purpose, ownership and dependency rules.
PROMPTS — BUILD IN EXACT ORDER

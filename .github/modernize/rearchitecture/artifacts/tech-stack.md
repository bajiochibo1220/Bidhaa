# BidhaaLink Tech Stack

- **Languages:** TypeScript and TypeScript/TSX for application and packages; Prisma schema for persistence.
- **Application framework:** Next.js 16.5.1 using the App Router and route handlers.
- **UI framework:** React 19.3.1 with client components and server layout composition.
- **Runtime:** Node.js 20 or newer.
- **Language tooling:** TypeScript 7.0.2, npm workspaces, npm scripts, Node test runner.
- **Database:** PostgreSQL through Prisma 7-era client tooling. The package schema has 118 models and migrations under the database package.
- **Auth/security:** custom signed HttpOnly session cookies, Argon-compatible password primitives, TOTP/MFA primitives, AES-GCM health encryption, rate-limit primitives, and server-side role/permission checks.
- **UI:** custom CSS, Lucide-style inline SVG icons, responsive navigation, shared picker/media/motion components.
- **External providers:** Cloudinary for media, SMS/email/payment providers represented by provider boundaries or unavailable states, and live AI provider configuration.
- **Build/runtime constraints:** Next.js build pre-generates database client code; deployed database migrations are separate from local schema/type checks.


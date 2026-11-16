# Technology stack

## Required baseline

| Area | Choice | Notes |
|---|---|---|
| Web | Latest stable Next.js App Router, React | Pin compatible versions during Phase 2; Node runtime for server features. |
| Language | TypeScript, strict mode | Shared domain types; runtime validation remains necessary. |
| Styling | Tailwind CSS | Tokens and reusable components; responsive dark-first design. |
| Motion/icons | Framer Motion, Lucide React | Motion respects reduced-motion preference. |
| Server | Next.js Route Handlers and Server Actions where appropriate | Keep business logic reusable and authorization server-side. |
| Data | MongoDB with Mongoose | Sole primary persistent datastore; Atlas-compatible. |
| Validation/forms | Zod; React Hook Form when it improves complex forms | Validate at trust boundaries, including server. |
| Auth | Secure server-managed sessions, HTTP-only cookies, Argon2 or bcrypt | Choose implementation/dependencies during Phase 4 after compatibility review. |
| Media | Configurable Cloudinary or equivalent | Signed/server-authorized upload flow and MIME/size constraints. |
| Tests | Vitest or Jest, React Testing Library, Playwright | Establish coherent test setup during initialization. |
| Hosting | Vercel-compatible | MongoDB Atlas, environment separation, deployment checklist. |

## Prohibited substitutions

Prisma, PostgreSQL, Supabase as primary DB, Firebase as primary DB, SQLite, hardcoded mock APIs, and localStorage as persistence are excluded by requirement.

## Selection policy

Keep dependencies limited. Pin exact compatible versions in the package manifest and lockfile when Phase 2 begins; verify current stable releases then. No app package manifest currently exists.

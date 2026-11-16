# Technology stack

## Required baseline

| Area | Choice | Notes |
|---|---|---|
| Web | Next.js App Router, React | Current app is Next.js 16; Mongoose 9 requires Node.js 20.19 or newer. |
| Language | TypeScript, strict mode | Shared domain types; runtime validation remains necessary. |
| Styling | Tailwind CSS | Tokens and reusable components; responsive dark-first design. |
| Motion/icons | Framer Motion, Lucide React | Motion respects reduced-motion preference. |
| Server | Next.js Route Handlers and Server Actions where appropriate | Keep business logic reusable and authorization server-side. |
| Data | MongoDB with Mongoose | Sole primary persistent datastore; Atlas-compatible. |
| Validation/forms | Zod; React Hook Form when it improves complex forms | Validate at trust boundaries, including server. |
| Auth | bcryptjs and MongoDB-backed opaque sessions | HTTP-only `SameSite=Strict` cookie; store only a hash of a random session token. |
| Media | Configurable Cloudinary or equivalent | Signed/server-authorized upload flow and MIME/size constraints. |
| Tests | Vitest or Jest, React Testing Library, Playwright | Establish coherent test setup during initialization. |
| Hosting | Vercel-compatible | MongoDB Atlas, environment separation, deployment checklist. |

## Prohibited substitutions

Prisma, PostgreSQL, Supabase as primary DB, Firebase as primary DB, SQLite, hardcoded mock APIs, and localStorage as persistence are excluded by requirement.

## Selection policy

Keep dependencies limited. Pin compatible versions in the package manifest and lockfile; verify upgrades before adoption.

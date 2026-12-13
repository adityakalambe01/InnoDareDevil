# Technology stack

## Required baseline

| Area | Choice | Notes |
|---|---|---|
| Web | Next.js App Router, React | Current app is Next.js 16; Mongoose 9 requires Node.js 20.19 or newer. |
| Language | TypeScript, strict mode | Shared domain types; runtime validation remains necessary. |
| Styling | Tailwind CSS + Design Tokens | Bold Architectural Grid design (monochrome `#FFFFFF`/`#FAFAFA`/`#09090B`, exposed `1px` seams, Electric Indigo + Emerald); prototyped in `preview/index.html`. |
| UI Prototype | Multipage HTML5 / CSS3 / JS (`preview/`) | 8 linked pages sharing `preview/assets/{styles.css,chrome.js,app.js}` for visual & navigation approval before Next.js migration. |
| Motion/icons | Framer Motion, Lucide React | Motion respects `prefers-reduced-motion` across all interactive components. |
| Server | Next.js Route Handlers and Server Actions where appropriate | Keep business logic reusable and authorization server-side. |
| Data | MongoDB with Mongoose | Sole primary persistent datastore; Atlas-compatible. |
| Validation/forms | Zod; React Hook Form when it improves complex forms | Validate at trust boundaries, including server. |
| Auth | bcryptjs and MongoDB-backed opaque sessions | HTTP-only `SameSite=Strict` cookie; store only a hash of a random session token. |
| Media | Configurable Cloudinary or equivalent | Signed/server-authorized upload flow and MIME/size constraints. |
| Tests | Vitest or Jest, React Testing Library, Playwright | Planned across unit, integration, accessibility, and E2E flows. |
| Hosting | Vercel-compatible | MongoDB Atlas, environment separation, deployment checklist. |

## Prohibited substitutions

Prisma, PostgreSQL, Supabase as primary DB, Firebase as primary DB, SQLite, hardcoded mock APIs, and localStorage as persistence are excluded by requirement for the Next.js application.

## Selection policy

Keep dependencies limited. Pin compatible versions in the package manifest and lockfile; verify upgrades before adoption.

# Requirements

## Functional requirements

1. **Original Multipage Website Redesign (`preview/` → Next.js App Router):**
   - Standalone multipage interactive preview under `preview/` (`index.html`, `services.html`, `products.html`, `indichat-organization.html`, `work.html`, `about.html`, `insights.html`, `contact.html` + shared `assets/{styles.css,chrome.js,app.js}`) built with a **Bold Architectural Grid** identity (monochrome `#FFFFFF` / `#FAFAFA` / `#09090B`, exposed `1px` seams, Electric Indigo `#4F46E5` + Emerald `#10B981`, `Space Grotesk` + `Inter` + `JetBrains Mono`) and **Engineering Services First, Live Products as Proof of Craft** navigation.
   - Sticky architectural header with full-width hairline-bordered mega drawers (`Services`, `Products`) and mobile navigation drawer.
   - Asymmetric split architectural hero with interactive `01 // Client Services` vs. `02 // Live Proof (4)` blueprint console and 4-cell bottom matrix.
   - Sequential body structure: `01 // Engineering Services` (6-cell seamless grid), `02 // Operating Domains` (12-cell domain table), `03 // Delivery & Engagement` (4-phase matrix + Milestone vs. Squad models), `04 // Proof of Craft — Live In-House Products` (prominent obsidian-emerald spotlight for **IndiChat for Organization** + 3-column sibling products grid), `05 // Technology Stack` filterable matrix, `06 // Architecture Showcase` 4-tab comparison, `07 // Start a Conversation` project scoping form, `08 // FAQ` sticky split accordion, and architectural footer.
2. **Real Product Portfolio Integration & Flagship Highlight:**
   - Feature and link (`rel="noopener noreferrer"`, HTTPS) to all four live product URLs:
     - **IndiChat for Organization** (`https://www.indichat.info/organization`) — spotlighted with interactive 4-module preview (`Channels`, `Meetings`, `Docs/Boards`, `12-Digit Help`) and accurate 3-wave rollout (`Available Today on Web`, `In Active Development`, `Upcoming Roadmap`).
     - **IndiChat** (`https://www.indichat.info/` / `http://indichat.info/`).
     - **ServerHeartbeat** (`https://server-heartbeat.innodaredevil.com/`).
     - **GitSQL** (`https://git-sql.innodaredevil.com/`).
   - Product catalog continues supporting search/filter/sort, `/products/[slug]` details, featured ordering, pricing/status models, and lifecycle states (`concept`, `in-development`, `upcoming`, `beta`, `live`, `discontinued`). Unreleased roadmap capabilities must never be misrepresented as currently shipped.
3. **Service Records & Categories:** Categories, ordering, icons, features, technologies, media, publication state, and SEO fields; public details database-backed.
4. **Portfolio & Architecture Blueprints:** Categories, searchable/filterable project details, challenge/solution/results, authorized client details (`clientNameApproved` gate), technologies, media, related work, and publication state. Sample architecture blueprints must be explicitly labeled `Sample`.
5. **Blog / Engineering Insights:** Authoring with categories/tags, safe rich Markdown rendering, drafts, scheduled publication, search, pagination, author, and SEO fields.
6. **Contact / Project Inquiry Intake:** Server-validated intake (`POST /api/inquiries/project`) accessible from both `/contact` and the homepage `#inquiry` scoping panel, with optional NDA request flag, spam/rate defenses, MongoDB persistence, optional notification integration, and private admin management (statuses, internal notes, filtering/search).
7. **Careers, Testimonials, Newsletter, Media, FAQs, Navigation & Settings:** Full admin CRUD, approved-only public testimonials, dynamic mega-menu items, and typed site settings.
8. **Admin Auth & RBAC:** Login/logout, secure MongoDB-backed HTTP-only sessions, bcrypt password hashing, server-enforced granular role/permission checks, and protected pages/APIs.
9. **Dashboard Overview & Operations:** Tables, pagination, filters, sorting, loading/empty/error states, and destructive confirmations. Every visible control must work or be clearly non-interactive.
10. **SEO, Accessibility & Performance:** Dynamic metadata, social cards, canonical URLs, sitemap, robots, structured data (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `Article`), WCAG AA contrast across light/dark architectural sections, keyboard-operable mega drawers/tabs/accordions, `prefers-reduced-motion` support, and optimized loading.

## Quality and operational requirements

- Next.js App Router, React, strict TypeScript, Tailwind CSS, MongoDB/Mongoose, Zod, Framer Motion, Lucide React; React Hook Form where helpful.
- Self-contained HTML/CSS/JS preview in `preview/index.html` must run cleanly via local `file://` or HTTP serving without build steps.
- Production-quality validation, error handling, safe content rendering, upload constraints, and secret management.
- Vercel-compatible deployment and MongoDB Atlas configuration.
- Tests across utilities, validation, database/business logic, endpoints/auth, UI components, and Playwright E2E flows; lint/type/build checks at milestones.
- No secrets in source control; no fake backend in place of persistence.

## Open inputs

Before public launch, obtain confirmed company contact email/phone/office locations (if desired), official social links, approved Privacy Policy / Terms / Cookie text, any authorized client logos/testimonials/case studies, and credentials for selected email, cloud media, and monitoring providers.

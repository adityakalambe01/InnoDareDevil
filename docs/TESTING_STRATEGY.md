# Testing strategy

Testing is planned; no automated test suite currently executes in CI. Per project guidelines, checks must be added and run at the appropriate implementation milestones.

- **Unit:** Slug/pagination/query utilities, permission logic, Zod validation schemas, domain lifecycle rules (e.g., `productUrl` allowed only on `live` products), and error mapping.
- **Integration (Isolated MongoDB):** Connection caching, index provisioning, seed idempotency, auth/session lifecycle, login throttling, RBAC enforcement, CRUD, publication filtering, and inquiry privacy.
- **UI & Accessibility:** Contrast checks across both light (`#FFFFFF` / `#FAFAFA`) and obsidian (`#09090B`) architectural sections, accessible forms/buttons/dialogs, loading/error/empty states, `prefers-reduced-motion` behavior, and keyboard-operable mega drawers, tabs (`Client Services`/`Live Proof`, `IndiChat Org`, `Architecture Showcase`), stack filters, and FAQ accordions.
- **End-to-End (Playwright):**
  - Verification of the multipage `preview/` site (`index.html`, `services.html`, `products.html`, `indichat-organization.html`, `work.html`, `about.html`, `insights.html`, `contact.html`) covering cross-page navigation, mega drawers, hero blueprint tabs, IndiChat Org module simulator, filter rails, FAQ accordion, responsive viewports `375px` and `1440px`, zero console errors, and valid external HTTPS product links.
  - Next.js app flows: public navigation and browsing, inquiry submission from `#inquiry` and `/contact`, admin login, denied access checks, content CRUD/publish, and role boundaries.
- **Quality gates:** `npm run lint`, `npm run typecheck`, focused tests, full test suite, production build (`npm run build`), and security/dependency review before release.
- Use isolated test DB/configuration and deterministic fixtures. Never run destructive tests against production. Do not report tests as passed unless run after the final edit.

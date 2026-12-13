# Design system (Bold Architectural Grid specification)

## Foundations & Monochrome Contrast Grammar

InnoDareDevil's redesigned public UI follows an original **Bold Architectural Grid** aesthetic—stark monochrome contrast (`#FFFFFF` / `#FAFAFA` paper vs. `#09090B` obsidian blocks), exposed `1px` structural grid seams (`#E4E4E7` / `rgba(255,255,255,0.14)`), sharp `2px`–`4px` architectural geometry, Swiss-style monospace section indices (`01 //`, `02 //`), **Electric Indigo (`#4F46E5` / `#6366F1`)** for engineering services and primary actions, and **Emerald (`#059669` / `#10B981` / `#34D399`)** reserved to spotlight flagship live products—especially **IndiChat for Organization**.

### Color Tokens

| Token | Value | Usage |
|---|---|---|
| `--bg-white` | `#ffffff` | Architectural hero canvas, Operating Domains, Live Products, Architecture Showcase, FAQ |
| `--bg-paper` | `#fafafa` | Engineering Services grid band, Technology Stack Matrix |
| `--bg-ink` | `#09090b` | Hero blueprint console, Delivery & Engagement matrix, IndiChat Org spotlight frame, Inquiry left panel, Footer |
| `--bg-ink-2` | `#111115` | Secondary obsidian panels (engagement model cards, inquiry form surface) |
| `--line-light` | `#e4e4e7` | Exposed hairline architectural grid seams on light sections |
| `--line-dark` | `rgba(255, 255, 255, 0.14)` | Structural borders inside obsidian contrast blocks |
| `--ink-primary` | `#09090b` | Display headings and primary body copy on light sections |
| `--ink-secondary` | `#52525b` | Descriptions on light sections (WCAG AA compliant) |
| `--dark-primary` | `#fafafa` | Display headings on dark sections |
| `--dark-secondary` | `#a1a1aa` | Subheadlines and secondary copy on dark sections |
| `--indigo` / `--indigo-bright` | `#4f46e5` / `#6366f1` | Primary engineering CTAs, `01 //` section index accents, focus rings, active blueprint indicators |
| `--emerald` / `--emerald-mint` | `#059669` / `#34d399` | Flagship highlight for **IndiChat for Organization** and live product proof accents |

### Typography

- **Display Headings (`h1`–`h3`):** `Space Grotesk`, `Inter`, system sans-serif; tight negative tracking (`-0.02em` to `-0.04em`), line-height `1.04` (hero `h1`, `clamp(2.5rem, 4.9vw, 4.15rem)`) to `1.12` (`section-h2`).
- **Body Copy:** `Inter` / system UI sans-serif, `16px` (`1rem`) base, `1.6`–`1.7` line-height.
- **Technical Indices & Specs:** `JetBrains Mono` / `Geist Mono`, used for `01 //` section indices, table cell numbers, ports (`:5432 / :6432`), and 12-digit support code previews (`482 · 910 · 734 · 205`).

## Layout & Signature Components

1. **Sticky Architectural Header & Mega Drawers (`72px`):**
   - Crisp light frosted header (`rgba(255,255,255,0.94)`, `backdrop-filter: blur(12px)`, `1px solid #e4e4e7` bottom seam) with architectural square monogram `ID`, primary links (`Services`, `Products`, `Industries`, `How We Engineer`, `Stack`, `FAQ`), and Electric Indigo `Start a Project →` CTA.
   - Full-width hairline-bordered mega drawers for **Services** (`01`–`06` grid) and **Products** (splitting dark flagship spotlight for **IndiChat for Organization** with right column links to **IndiChat**, **ServerHeartbeat**, and **GitSQL**), plus mobile navigation drawer.
2. **Asymmetric Split Architectural Hero:**
   - 7/5 split grid over subtle exposed background rules: custom software & AI services positioning on the left (`Scope Your Project →`, `Explore Services ↓`, `Highlight: IndiChat Org`), paired with an obsidian interactive **Client Services vs. Live Proof (4)** console on the right and a 4-cell bottom matrix strip.
3. **Services-First Architectural Bands:**
   - `01 // Engineering Services`: Seamless 3×2 hairline grid (`Product & MVP Engineering`, `Multi-Tenant SaaS Systems`, `Applied AI, RAG & Agents`, `Cloud, DevOps & Telemetry`, `Real-Time & Privacy Engineering`, `Dedicated Engineering & QA`).
   - `02 // Domain Expertise`: Sticky-left editorial split + 12-cell numbered domain table.
   - `03 // Delivery & Engagement`: Obsidian 4-phase delivery matrix (`Discovery & Mutual NDA` → `System & Schema Design` → `Iterative Engineering` → `QA, Launch & Handover`) + 2 engagement models (`Milestone Build` vs `Dedicated Squad`).
   - `04 // Proof of Craft — Live In-House Products`: High-contrast obsidian-emerald spotlight frame for **IndiChat for Organization** (5-tool list + interactive 4-tab simulator + 3-wave rollout strip) above a seamless 3-column grid for **IndiChat**, **ServerHeartbeat**, and **GitSQL**.
   - `05 // Technology Stack`: Filterable monospace rail (`All Layers`, `Frontend & Desktop`, `Backend & Real-Time`, `AI & Agents`, `Databases`, `Infra & QA`) over a hairline spec grid.
   - `06 // Architecture Showcase`: 4-tab interactive blueprint inspector (`IndiChat Org`, `ServerHeartbeat`, `GitSQL`, and clearly labeled `Sample AI SaaS`).
   - `07 // Project Inquiry & 08 // FAQ`: Obsidian scoping grid (`POST /api/inquiries/project` target) + sticky 2-column FAQ accordion.

## Accessibility & Motion Behavior

- Visible `2px` Electric Indigo focus outlines (`outline-offset: 2px`), `44px` minimum interactive button heights, semantic `role="tablist"` / `aria-selected` / `aria-expanded`, and keyboard `Escape` dismissal on mega drawers.
- `@media (prefers-reduced-motion: reduce)` disables transitions and smooth scroll.
- Manual keyboard, viewport (`375px`, `768px`, `1024px`, `1440px`), and WCAG AA contrast checks remain required prior to Next.js production release.

# Architecture decisions

## Accepted constraints and decisions

| ID | Decision | Reason/status |
|---|---|---|
| D-001 | MongoDB with Mongoose is the primary and only application database. | Explicit project constraint. |
| D-002 | Use Next.js App Router with strict TypeScript and server-first rendering. | Explicit stack and suitable public content delivery. |
| D-003 | Keep public site and admin in one Next.js app, with feature/domain modules and server-enforced authorization. | Active architecture; admin routes remain under `/admin`. |
| D-004 | Public queries expose published content; private records remain behind authorized server operations. | Privacy and publishing requirements. |
| D-005 | Use references for separately managed entities and embed bounded value objects. | Active data-modeling approach across 21 domain models. |
| D-006 | Use configurable cloud media and email adapters rather than binding app behavior to unavailable credentials. | Credentials/provider not yet supplied. |
| D-007 | Do not fabricate company facts, legal statements, client testimonials, office locations, or unapproved client results. | Accuracy and authorization requirement; real live products (`ServerHeartbeat`, `GitSQL`, `IndiChat`, `IndiChat for Organization`) ARE verified and factual. |
| D-008 | Execute an original **Bold Architectural Grid** UI redesign (monochrome `#FFFFFF` / `#FAFAFA` / `#09090B`, exposed `1px` seams, Electric Indigo `#4F46E5`, Emerald `#10B981`, `Space Grotesk` + `Inter` + `JetBrains Mono`) with **Engineering Services First, Live Products as Proof of Craft**, using `https://www.angularminds.com/` solely as an informational benchmark and gating Next.js migration behind `preview/index.html`. | Explicitly directed by user on 2026-12-14. |
| D-009 | Highlight **IndiChat for Organization** (`https://www.indichat.info/organization`) as the flagship product suite alongside **IndiChat**, **ServerHeartbeat**, and **GitSQL**, preserving exact live-vs-roadmap boundaries (`Available Today on Web`, `In Active Development`, `Upcoming Roadmap`). | Requested by user and verified via live product inspection on 2026-12-14. |

## Pending decisions

Select rich-text format/editor enhancements, email/media/monitoring providers, shared rate-limit store (if moving beyond MongoDB throttling), canonical production `APP_URL`, legal copy (`/privacy`, `/terms`), confirmed contact/office/social details, and automated test runner setup (`Vitest` + `Playwright`). Record resolved decisions and tradeoffs here.

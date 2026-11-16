# Database design

MongoDB with Mongoose is the primary persistent data store. Phase 3 implements the collections below. All records use timestamps, explicit validation, controlled status enums, and indexes justified by lookup and uniqueness needs. Define ownership/deletion behavior before adding relationships.

## Planned collections

| Model | Core fields/relationships | Index and lifecycle guidance |
|---|---|---|
| AdminUser | name, normalized email, password hash, role refs, active state, last login | unique email; never return hash; disable rather than cascade-delete authorship. |
| Role | name, permission keys, description | unique name; server-side permission evaluation. |
| ServiceCategory | name, slug, description, order, status | unique slug; indexed order/status. |
| Service | title, slug, summary/body, category ref, features, technologies, media, SEO, order, status | unique slug; status/order/category indexes; publish date. |
| ProductCategory | name, slug, description, order, status | unique slug. |
| Product | title, slug, summary/body, category refs, lifecycle status, pricing, features, media, SEO | unique slug; status/category/featured indexes; lifecycle dates. |
| ProjectCategory | name, slug, order | unique slug. |
| PortfolioProject | title, slug, optional authorized client, challenge/solution/results, media, technology list, category refs, URL, featured, status, SEO | unique slug; publication/category/featured indexes. |
| BlogCategory | name, slug, description | unique slug. |
| Tag | name, slug | unique slug; indexed lookup. |
| BlogPost | title, slug, excerpt, safe rich body, category/tag refs, author ref, image, status, scheduled/published dates, SEO | unique slug; status/date/category indexes. |
| Testimonial | author/role/company (approved), quote, media, order, status | status/order indexes; approval required. |
| ContactInquiry / ProjectInquiry | contact fields, project metadata, message, attachment metadata, status, internal notes, source | status/createdAt indexes; private fields; retention policy required. |
| Career | title, slug, location/type, description, status, close date | unique slug; status/close indexes. |
| JobApplication | career ref, applicant contact, resume metadata, answers, status | career/status/date indexes; private and retention-controlled. |
| NewsletterSubscriber | normalized email, consent/source, status, timestamps | unique normalized email; unsubscribe/suppression state. |
| MediaAsset | provider/public IDs, URL, MIME, dimensions, size, alt text, owner | provider ID unique; validate server-side. |
| SiteSetting | constrained key/value or typed setting groups | unique key; no arbitrary public secret fields. |
| NavigationItem | label, href, target, parent ref/order/status | parent/order/status indexes; validate safe destinations. |
| FAQ | question, answer, category/order/status | order/status/category indexes. |
| AdminSession (auth infrastructure) | admin ref, token hash, expiry, last seen | unique token hash; TTL expiry and user/expiry indexes; raw cookie token is never stored. |
| LoginThrottle (auth infrastructure) | hashed throttle key, attempt count, expiry | unique key; TTL expiry; key is never stored in readable form. |

## Modeling rules

Use references for independently managed categories, users, and content ownership; embed bounded value objects such as SEO data, features, technology labels, and inquiry notes when they have no independent lifecycle. Avoid unbounded embedded arrays. Slugs are normalized and uniquely indexed; edits must handle collisions. Use pagination (prefer cursor/keyset for large collections) with bounded page size and deterministic sorting. Add indexes based on actual query patterns and review write cost.

## Integrity and operations

Mongoose validation supplements database constraints. Handle duplicate-key and validation errors centrally. Provision indexes in a controlled deployment step. Seed only explicitly marked development data; never seed a production admin with a known password. No migrations are currently required; document schema evolution and backup/restore procedures before launch.

## Implemented safeguards

- Content slugs are generated from title/name when omitted and validated against a lowercase URL-safe format; unique indexes reject collisions.
- Product lifecycle state is separate from publication state. External product URLs are HTTPS-only and allowed only for live products.
- Portfolio client names require explicit publication approval. Testimonials require approval before becoming public.
- Scheduled blog posts require a schedule date. Inquiries and applications hold private contact data and internal notes; public routes must never serialize these models.
- Media and external navigation URLs require HTTPS without embedded credentials; local navigation paths reject protocol-relative URLs.
- Production auto-indexing is disabled. `npm run db:indexes` creates declared indexes without dropping existing indexes. Review unique-index build failures against existing data before deployment.
- `npm run db:seed` requires `ALLOW_DEMO_SEED=1`, rejects production, and only inserts idempotent category taxonomy. It never creates an admin user. Admin bootstrap is a separate explicit one-time operation.

# Database design

MongoDB with Mongoose is the primary persistent data store. Schema implementation is deferred until Phase 3. All records should use timestamps, explicit validation, controlled status enums, and indexes justified by lookup and uniqueness needs. Define ownership/deletion behavior before adding relationships.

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

## Modeling rules

Use references for independently managed categories, users, and content ownership; embed bounded value objects such as SEO data, features, technology labels, and inquiry notes when they have no independent lifecycle. Avoid unbounded embedded arrays. Slugs are normalized and uniquely indexed; edits must handle collisions. Use pagination (prefer cursor/keyset for large collections) with bounded page size and deterministic sorting. Add indexes based on actual query patterns and review write cost.

## Integrity and operations

Mongoose validation supplements database constraints. Handle duplicate-key and validation errors centrally. Provision indexes in a controlled deployment step. Seed only explicitly marked development data; never seed a production admin with a known password. No migrations are currently required; document schema evolution and backup/restore procedures before launch.

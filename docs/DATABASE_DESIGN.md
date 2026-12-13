# Database design

MongoDB with Mongoose is the primary persistent data store. Phase 3 implements all 23 collections below (21 domain models + 2 auth infrastructure models). All records use timestamps, explicit validation, controlled status enums, and indexes justified by lookup and uniqueness needs.

## Collections

| Model | Core fields/relationships | Index and lifecycle guidance |
|---|---|---|
| AdminUser | name, normalized email, password hash, role refs, active state, last login | unique email; never return hash; disable rather than cascade-delete authorship. |
| Role | name, permission keys, description | unique name; server-side permission evaluation. |
| ServiceCategory | name, slug, description, order, status | unique slug; indexed order/status. |
| Service | title, slug, summary/body, category ref, features (with icon), technologies, media, SEO, order, status | unique slug; status/order/category indexes; powers homepage 3×2 cards and `/services`. |
| ProductCategory | name, slug, description, order, status | unique slug. |
| Product | name, slug, summary/description, category refs, `lifecycleStatus`, pricing, features, technologies, media, HTTPS `productUrl`, `featured`, `sortOrder`, SEO | unique slug; status/category/featured indexes; stores **IndiChat for Organization** (featured highlight), **IndiChat**, **ServerHeartbeat**, and **GitSQL**. |
| ProjectCategory | name, slug, order | unique slug. |
| PortfolioProject | title, slug, optional authorized client (`clientNameApproved`), challenge/solution/results, media, technology list, category refs, URL, featured, `isSample`, status, SEO | unique slug; publication/category/featured indexes; powers 5-tab showcase and `/portfolio`. |
| BlogCategory | name, slug, description | unique slug. |
| Tag | name, slug | unique slug; indexed lookup. |
| BlogPost | title, slug, excerpt, safe Markdown body, category/tag refs, author ref, image, status, scheduled/published dates, SEO | unique slug; status/date/category indexes. |
| Testimonial | author/role/company (approved), quote, media, order, status | status/order indexes; `publicationApproved` required. |
| ContactInquiry / ProjectInquiry | contact fields, project metadata (`projectType`, `budget`, `timeline`), message, attachment metadata, status, internal notes, `source`, `consentedAt` | status/createdAt indexes; private fields; populated by `/contact` and redesigned `#inquiry` scoping form. |
| Career | title, slug, location/type, description, status, close date | unique slug; status/close indexes. |
| JobApplication | career ref, applicant contact, resume metadata, answers, status | career/status/date indexes; private and retention-controlled. |
| NewsletterSubscriber | normalized email, consent/source, status, timestamps | unique normalized email; unsubscribe/suppression state. |
| MediaAsset | provider/public IDs, URL, MIME, dimensions, size, alt text, owner | provider ID unique; validate server-side. |
| SiteSetting | constrained key/value (`site.*`, `contact.*`, `social.*`, `seo.*`) | unique key; no arbitrary public secret fields. |
| NavigationItem | label, href, target, parent ref/order/status | parent/order/status indexes; supports hierarchical mega-menu links (`Products`, `Services`, `Solutions`, `Company`). |
| FAQ | question, answer, category/order/status | order/status/category indexes; powers sticky 2-column FAQ accordion and `/faq`. |
| AdminSession (auth infrastructure) | admin ref, token hash, expiry, last seen | unique token hash; TTL expiry and user/expiry indexes; raw cookie token is never stored. |
| LoginThrottle (auth infrastructure) | hashed throttle key, attempt count, expiry | unique key; TTL expiry; key is never stored in readable form. |

## Modeling rules and safeguards

- Content slugs are generated from title/name when omitted and validated against a lowercase URL-safe format; unique indexes reject collisions.
- Product `lifecycleStatus` (`concept`, `in-development`, `upcoming`, `beta`, `live`, `discontinued`) is separate from `publicationStatus`. External `productUrl` values require HTTPS without credentials and are allowed only for `live` products (`https://www.indichat.info/organization`, `https://www.indichat.info/`, `https://server-heartbeat.innodaredevil.com/`, `https://git-sql.innodaredevil.com/`).
- For **IndiChat for Organization**, unreleased capabilities in active development or upcoming vision must remain labeled clearly inside descriptions/features while the live Web workspace (`lifecycleStatus: "live"`) links to `https://www.indichat.info/organization`.
- Portfolio client names require explicit `clientNameApproved: true`. Testimonials require `publicationApproved: true`.
- Scheduled blog posts require `scheduledAt`. Inquiries and applications hold private contact data and internal notes; public routes must never serialize these models.
- Media and external navigation URLs require HTTPS without embedded credentials; local navigation paths reject protocol-relative URLs.
- Production auto-indexing is disabled. `npm run db:indexes` creates declared indexes without dropping existing indexes.
- `npm run db:seed` requires `ALLOW_DEMO_SEED=1`, rejects production, and inserts development taxonomy only; explicit product/service seeding must remain opt-in and non-destructive.

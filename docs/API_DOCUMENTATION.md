# API contracts

Route Handlers are the API boundary. The table shows the planned resource surface; implemented endpoints are documented below.

| Resource | Public operations | Admin operations |
|---|---|---|
| Auth | none | login, logout, current session; optional password reset |
| Services/categories | list/detail published | CRUD, publish, reorder, category CRUD |
| Products/categories | list/detail published, search/filter (powers catalog & flagship spotlight) | CRUD/status/featured/category management |
| Portfolio/categories | list/detail published (powers 5-tab showcase & `/portfolio`) | CRUD/publish/category management |
| Blog/categories/tags | published listing/detail/search | CRUD, schedule/publish, taxonomy |
| Inquiries | create validated contact/project request (`POST /api/inquiries/project` from `/contact` and `#inquiry`) | list/detail/status/notes/search |
| Careers/applications | open jobs; submit application | CRUD jobs, review applications |
| Newsletter | subscribe/unsubscribe flow | subscriber management/export under permission |
| Testimonials, FAQs, navigation, settings | approved public subset (includes mega-menu & FAQ accordion items) | CRUD/configuration |
| Media | none or signed upload handshake only | authorized media metadata/upload operations |
| Admin users/roles/activity | none | role-gated management and audit events |

## Implemented authentication contracts

- `POST /api/auth/login`: same-origin `Origin` required; JSON body is `{ email, password }` with bounded length. Success returns a minimal user object and sets an eight-hour HTTP-only session cookie. Invalid credentials share a generic `401`; rate limits return `429`; malformed input returns `400`.
- `POST /api/auth/logout`: same-origin `Origin` required; revokes the session and clears the cookie. Returns `{ ok: true }` when completed.
- `GET /api/auth/session`: returns the minimal current admin principal and permissions, or `401`. Response is `no-store`.

Live MongoDB integration for these contracts is pending; see `DEVELOPMENT_STATUS.md`.

## Implemented public inquiry contract

- `POST /api/inquiries/project`: requires same-origin `Origin` and JSON, caps the request body at 32 KiB, validates all fields (`fullName`, `email`, `phone`, `company`, `projectType`, `budget`, `timeline`, `message`, `source`, `consent`) and explicit consent, and throttles by inquiry identity plus a trusted client IP where available. Returns `201 { "accepted": true }` on persisted submissions. A filled honeypot gets the same response without persistence. When migrating the homepage `#inquiry` scoping form from `preview/index.html`, pass `source: "home-redesign"` (or equivalent) and optionally capture mutual NDA preference cleanly in validated fields. Email notifications and attachments remain pending.

## Implemented admin inquiry contracts

- `GET /api/admin/inquiries`: requires `inquiries:read`; accepts `type=project|contact`, bounded page/limit, optional status, and literal search. Returns private inquiry data with `Cache-Control: no-store`.
- `PATCH /api/admin/inquiries/{id}`: requires `inquiries:update` and same-origin JSON. Accepts the inquiry `type` plus a valid status, an internal note, or both. Body is capped at 8 KiB; IDs and fields are validated; missing records return `404`.
- `/admin/inquiries` renders project inquiries and provides status and internal-note controls with note history. Contact inquiry rendering, full paging/search UI, and live authorization tests remain pending.

## Contract conventions

- Validate path/query/body with Zod; cap body sizes, page sizes, search length, and allowed sort fields.
- Return stable JSON envelopes with typed data and safe error code/message; never expose stack traces, password hashes, internal notes to public/unprivileged callers, or unfiltered database documents.
- Use appropriate 2xx/4xx/5xx status codes. Duplicate, invalid, unauthorized, forbidden, missing, and rate-limited outcomes are distinct.
- Public routes return published/current data only. Admin routes authenticate and check granular permissions for every operation.
- Mutation operations must define cache revalidation and audit behavior. Avoid leaking whether private emails/accounts exist.
- Apply origin/CSRF policy to cookie-authenticated mutations; rate-limit login and public submissions.

## Endpoint roadmap

Implemented: `/api/auth/{login,logout,session}`, `/api/inquiries/project`, and `/api/admin/inquiries`. Planned: remaining public/admin content resource APIs and mega-menu navigation configuration APIs, with exact contracts recorded before implementation.

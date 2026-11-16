# API contracts (planned)

Route Handlers are the API boundary. Exact paths and response envelopes are to be finalized during Phase 2/3 and recorded before endpoint implementation. The proposed resource surface follows; no endpoints currently exist.

| Resource | Public operations | Admin operations |
|---|---|---|
| Auth | none | login, logout, current session; optional password reset |
| Services/categories | list/detail published | CRUD, publish, reorder, category CRUD |
| Products/categories | list/detail published, search/filter | CRUD/status/category management |
| Portfolio/categories | list/detail published | CRUD/publish/category management |
| Blog/categories/tags | published listing/detail/search | CRUD, schedule/publish, taxonomy |
| Inquiries | create validated contact/project request | list/detail/status/notes/search |
| Careers/applications | open jobs; submit application | CRUD jobs, review applications |
| Newsletter | subscribe/unsubscribe flow | subscriber management/export under permission |
| Testimonials, FAQs, navigation, settings | approved public subset | CRUD/configuration |
| Media | none or signed upload handshake only | authorized media metadata/upload operations |
| Admin users/roles/activity | none | role-gated management and audit events |

## Contract conventions

- Validate path/query/body with Zod; cap body sizes, page sizes, search length, and allowed sort fields.
- Return stable JSON envelopes with typed data and safe error code/message; never expose stack traces, password hashes, internal notes, or unfiltered database documents.
- Use appropriate 2xx/4xx/5xx status codes. Duplicate, invalid, unauthorized, forbidden, missing, and rate-limited outcomes are distinct.
- Public routes return published/current data only. Admin routes authenticate and check granular permissions for every operation.
- Mutation operations must define cache revalidation and audit behavior. Avoid leaking whether private emails/accounts exist.
- Apply origin/CSRF policy to cookie-authenticated mutations; rate-limit login and public submissions.

## Initial endpoint naming proposal

`/api/auth/{login,logout,session}`, `/api/services`, `/api/products`, `/api/portfolio`, `/api/blog`, `/api/inquiries`, `/api/careers`, `/api/applications`, `/api/newsletter`, and `/api/admin/{users,roles,settings,media}`. Collection detail endpoints use stable IDs or validated slugs as appropriate. This is a proposal, not implemented API documentation.

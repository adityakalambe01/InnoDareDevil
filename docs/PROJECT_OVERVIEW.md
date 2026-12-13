# Project overview

## Product

InnoDareDevil is a software, AI, SaaS, and cloud engineering company website backed by a private Next.js + MongoDB CMS and administration dashboard. Taking structural inspiration from modern software engineering firms (`https://www.angularminds.com/` was reviewed to benchmark depth, navigation clarity, and conversion structure) while executing an **original Bold Architectural Grid UI**, InnoDareDevil leads with custom client engineering services and validates that craft with four live in-house software platforms.

**Tagline:** Dare to Innovate. Build Beyond.

**Positioning:** InnoDareDevil partners with startups and enterprises to engineer custom software, multi-tenant SaaS, AI workflows, and cloud systems—backed by the operational rigor of our own live products.

## Flagship In-House Products (Proof of Craft)

1. **IndiChat for Organization (Featured Flagship Highlight)** — `https://www.indichat.info/organization`
   - *5 Tools Unified in One Private App.* Replaces separate chat, drop-in audio, video conferencing, shared docs/Kanban boards, and third-party remote IT screen help inside one company-private E2EE workspace while isolating work channels from personal chats.
   - *Honest Rollout Representation:* Available Today (`Live on Web`: channels, 1-click huddles, browser video meetings with waiting rooms & captions, live docs/boards, 12-digit consent-first remote help), In Active Development (`Desktop & Mobile Apps, File Vaults, IT Sign-Out Console`), and Upcoming Roadmap (`Meeting Recaps, No-Code Approvals, Protected Partner Channels`).

2. **IndiChat** — `http://indichat.info/` (`https://www.indichat.info/`)
   - Private E2EE real-time messaging & calling platform (`v1.0` released, free for personal use, zero ads) featuring Liquid Glass UI, Sent/Delivered/Read live indicators, offline reconciliation, P2P WebRTC HD calls with smart audio routing, 24h Moments, Circles, `IndiChat ₹ Pay`, 60-digit safety checks, biometric passkeys, and Windows, macOS, Linux, Android, iOS (Eval), and Web support.

3. **ServerHeartbeat** — `https://server-heartbeat.innodaredevil.com/`
   - Self-hosted monitoring, DNS & cron hub (`by InnoDareDevil`) combining HTTP(S)/TCP/SSL & nested JSON `/health` probes, multi-resolver DNS propagation & Cloudflare/DigitalOcean/Porkbun zone control, Dead-Man's Switch `/hb/<token>` cron watchdogs, distributed Docker/host probes, signed HMAC auto-remediation webhooks, `heartbeat.yaml`, Prometheus `/metrics`, and self-hosted iOS/Android OTA releases.

4. **GitSQL** — `https://git-sql.innodaredevil.com/`
   - Enterprise relational databases stored directly in your own GitHub repositories with PostgreSQL Wire Protocol v3.0 (`:5432` direct / `:6432` pooled), full DDL/DML/DQL/DCL/TCL SQL execution (0 external AI dependencies), Git branch PR schema diffs & 3-way conflict detection, 8-tier RBAC, `SHA-256` tamper-evident audit chain, official Node.js/Python/Go SDKs & OpenAPI 3.1 REST API, Managed/Self-Hosted/Air-Gapped topologies, and workspace tiers (`Developer Free $0`, `Pro Cloud $29/mo`, `Team Scale $99/mo`, `Enterprise Dedicated $499/mo`).

## Design Direction & Prototype Gate

- **Visual System:** Original **Bold Architectural Grid** (`#FFFFFF` / `#FAFAFA` / `#09090B` monochrome surfaces, exposed `1px` grid seams, `Space Grotesk` + `Inter` + `JetBrains Mono`, Electric Indigo `#4F46E5` for services/CTAs, Emerald `#10B981`/`#34D399` for flagship product highlights).
- **Preview Prototype:** `preview/` (`index.html`, `services.html`, `products.html`, `indichat-organization.html`, `work.html`, `about.html`, `insights.html`, `contact.html`) serves as the multipage interactive visual blueprint prior to migrating the Next.js `src/` routes and components.

## Goals

- Present an original, services-first architectural company website that clearly communicates custom engineering capabilities and showcases InnoDareDevil's 4 live products as proof of craft.
- Manage publishable content through authenticated, permissioned Next.js administration.
- Persist application data in MongoDB through Mongoose; this is a hard constraint.
- Provide validated inquiry workflows and protect private customer data.
- Make deployment to Vercel with MongoDB Atlas straightforward and documented.

## Delivery status

Original Bold Architectural Grid `preview/index.html` prototype and updated planning documentation are complete (2026-12-14). Next.js App Router migration follows preview review. See [TODO](TODO.md) and [Development status](DEVELOPMENT_STATUS.md).

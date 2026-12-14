import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { cn } from "../src/lib/utils";
import { slugify } from "../src/lib/slug";
import { parseCollectionQuery } from "../src/lib/query";
import { hasUnsafeMongoKeys } from "../src/lib/admin/entity-registry";
import { getServerEnvironment } from "../src/lib/env";
import { POST as inquiryPost } from "../src/app/api/inquiries/project/route";
import { POST as servicePost } from "../src/app/api/admin/services/route";
import { POST as productPost } from "../src/app/api/admin/products/route";
import { POST as portfolioPost } from "../src/app/api/admin/portfolio/route";
import { POST as blogPost } from "../src/app/api/admin/blog/route";
import { POST as collectionPost } from "../src/app/api/admin/collections/[entity]/route";

async function run() {
  const root = process.cwd();
  const appOrigin = getServerEnvironment().appUrl.origin;

  // 1. Unit Tests
  assert.equal(cn("a", false && "b", ["c", undefined, "d"]), "a c d");
  assert.equal(slugify("IndiChat for Organization!"), "indichat-for-organization");

  const parsedQuery = parseCollectionQuery({ page: "2", limit: "15", sortBy: "sortOrder", order: "asc", q: "ai" }, ["sortOrder", "title"]);
  assert.equal(parsedQuery.page, 2);
  assert.equal(parsedQuery.limit, 15);
  assert.equal(parsedQuery.skip, 15);
  assert.equal(parsedQuery.search, "ai");

  // 2. NoSQL Injection Operator Guard
  assert.equal(hasUnsafeMongoKeys({ $where: "1==1" }), true);
  assert.equal(hasUnsafeMongoKeys({ nested: { "a.b": 1 } }), true);
  assert.equal(hasUnsafeMongoKeys({ title: "Safe", count: 5 }), false);

  // 3. Public Inquiry Security Boundaries (CSRF, Content-Type, Honeypot, Zod)
  const crossOriginInquiry = await inquiryPost(
    new Request(`${appOrigin}/api/inquiries/project`, {
      method: "POST",
      headers: { origin: "https://evil.example", "content-type": "application/json" },
      body: JSON.stringify({}),
    }),
  );
  assert.equal(crossOriginInquiry.status, 403);

  const badTypeInquiry = await inquiryPost(
    new Request(`${appOrigin}/api/inquiries/project`, {
      method: "POST",
      headers: { origin: appOrigin, "content-type": "text/plain" },
      body: "hi",
    }),
  );
  assert.equal(badTypeInquiry.status, 415);

  const honeypotInquiry = await inquiryPost(
    new Request(`${appOrigin}/api/inquiries/project`, {
      method: "POST",
      headers: { origin: appOrigin, "content-type": "application/json" },
      body: JSON.stringify({
        fullName: "Bot User",
        email: "bot@example.com",
        projectType: "Custom Software / SaaS",
        message: "This is a honeypot test message with enough characters.",
        consent: true,
        website: "https://spam.example",
      }),
    }),
  );
  assert.equal(honeypotInquiry.status, 201);

  // 4. Protected Admin Routes Reject Cross-Origin Requests (403)
  for (const handler of [servicePost, productPost, portfolioPost, blogPost]) {
    const res = await handler(
      new Request(`${appOrigin}/api/admin/test`, {
        method: "POST",
        headers: { origin: "https://evil.example", "content-type": "application/json" },
        body: "{}",
      }),
    );
    assert.equal(res.status, 403);
  }

  const crossOriginCollection = await collectionPost(
    new Request(`${appOrigin}/api/admin/collections/faqs`, {
      method: "POST",
      headers: { origin: "https://evil.example", "content-type": "application/json" },
      body: "{}",
    }),
    { params: Promise.resolve({ entity: "faqs" }) },
  );
  assert.equal(crossOriginCollection.status, 403);

  // 5. Preview & Next.js Parity Regression Checks
  const previewFiles = [
    "preview/index.html",
    "preview/services.html",
    "preview/products.html",
    "preview/indichat-organization.html",
    "preview/work.html",
    "preview/about.html",
    "preview/insights.html",
    "preview/contact.html",
  ];
  for (const rel of previewFiles) {
    assert.equal(fs.existsSync(path.join(root, rel)), true, `Missing preview file: ${rel}`);
  }

  const nextPages = [
    "src/app/(website)/page.tsx",
    "src/app/(website)/services/page.tsx",
    "src/app/(website)/products/page.tsx",
    "src/app/(website)/indichat-organization/page.tsx",
    "src/app/(website)/work/page.tsx",
    "src/app/(website)/about/page.tsx",
    "src/app/(website)/insights/page.tsx",
    "src/app/(website)/contact/page.tsx",
    "src/app/sitemap.ts",
    "src/app/robots.ts",
  ];
  for (const rel of nextPages) {
    assert.equal(fs.existsSync(path.join(root, rel)), true, `Missing Next.js route: ${rel}`);
  }

  const navSrc = fs.readFileSync(path.join(root, "src/components/layout/public-nav.tsx"), "utf8");
  assert.ok(navSrc.includes("Skip to main content"));
  assert.ok(navSrc.includes("Services Menu"));
  assert.ok(navSrc.includes("Products Menu"));
  assert.ok(navSrc.includes("IndiChat Org"));

  const homeInteractiveSrc = fs.readFileSync(path.join(root, "src/components/sections/home-interactive.tsx"), "utf8");
  assert.ok(homeInteractiveSrc.includes("Client Architecture"));
  assert.ok(homeInteractiveSrc.includes("Live Proof (4)"));
  assert.ok(homeInteractiveSrc.includes("12-Digit Help"));

  console.info("Phase 14 Unit, Security & Regression suite passed (all assertions green).");
}

run().catch((err: unknown) => {
  console.error("Phase 14 suite failed:", err);
  process.exitCode = 1;
});

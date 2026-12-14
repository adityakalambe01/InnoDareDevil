import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { isSameOriginRequest } from "../src/lib/auth/csrf";
import { ADMIN_PERMISSIONS } from "../src/lib/auth/permission-list";
import { getServerEnvironment } from "../src/lib/env";
import { POST as loginPost } from "../src/app/api/auth/login/route";
import { POST as logoutPost } from "../src/app/api/auth/logout/route";
import { PATCH as inquiryPatch } from "../src/app/api/admin/inquiries/[id]/route";

async function run() {
  const appOrigin = getServerEnvironment().appUrl.origin;

  // 1. CSRF / Same-Origin Checks
  assert.equal(
    isSameOriginRequest(new Request(`${appOrigin}/api/auth/login`, { method: "POST", headers: { origin: appOrigin } })),
    true,
    "Same-origin request must be allowed",
  );
  assert.equal(
    isSameOriginRequest(new Request(`${appOrigin}/api/auth/login`, { method: "POST" })),
    false,
    "Missing Origin header must be rejected",
  );
  assert.equal(
    isSameOriginRequest(
      new Request(`${appOrigin}/api/auth/login`, {
        method: "POST",
        headers: { origin: "https://attacker.example" },
      }),
    ),
    false,
    "Cross-origin request must be rejected",
  );
  assert.equal(
    isSameOriginRequest(
      new Request(`${appOrigin}/api/auth/login`, {
        method: "POST",
        headers: { origin: "not-a-valid-url" },
      }),
    ),
    false,
    "Malformed Origin header must be rejected",
  );

  // 2. Permission Catalog Completeness
  assert.ok(ADMIN_PERMISSIONS.includes("dashboard:read"));
  assert.ok(ADMIN_PERMISSIONS.includes("inquiries:read"));
  assert.ok(ADMIN_PERMISSIONS.includes("inquiries:update"));
  assert.ok(ADMIN_PERMISSIONS.includes("users:write"));
  assert.ok(ADMIN_PERMISSIONS.includes("roles:write"));

  // 3. Login Route Trust Boundaries
  const crossOriginLogin = await loginPost(
    new Request(`${appOrigin}/api/auth/login`, {
      method: "POST",
      headers: { origin: "https://attacker.example", "content-type": "application/json" },
      body: JSON.stringify({ email: "admin@example.com", password: "StrongPassword123!" }),
    }),
  );
  assert.equal(crossOriginLogin.status, 403);

  const badContentTypeLogin = await loginPost(
    new Request(`${appOrigin}/api/auth/login`, {
      method: "POST",
      headers: { origin: appOrigin, "content-type": "text/plain" },
      body: "email=admin@example.com",
    }),
  );
  assert.equal(badContentTypeLogin.status, 415);

  const oversizedLogin = await loginPost(
    new Request(`${appOrigin}/api/auth/login`, {
      method: "POST",
      headers: { origin: appOrigin, "content-type": "application/json", "content-length": "20000" },
      body: JSON.stringify({ email: "admin@example.com", password: "StrongPassword123!" }),
    }),
  );
  assert.equal(oversizedLogin.status, 413);

  const invalidPayloadLogin = await loginPost(
    new Request(`${appOrigin}/api/auth/login`, {
      method: "POST",
      headers: { origin: appOrigin, "content-type": "application/json" },
      body: JSON.stringify({ email: "not-an-email", password: "" }),
    }),
  );
  assert.equal(invalidPayloadLogin.status, 400);

  // 4. Logout & Protected Inquiry Mutation Origin Checks
  const crossOriginLogout = await logoutPost(
    new Request(`${appOrigin}/api/auth/logout`, {
      method: "POST",
      headers: { origin: "https://attacker.example" },
    }),
  );
  assert.equal(crossOriginLogout.status, 403);

  const crossOriginPatch = await inquiryPatch(
    new Request(`${appOrigin}/api/admin/inquiries/507f1f77bcf86cd799439011`, {
      method: "PATCH",
      headers: { origin: "https://attacker.example", "content-type": "application/json" },
      body: JSON.stringify({ type: "project", status: "contacted" }),
    }),
    { params: Promise.resolve({ id: "507f1f77bcf86cd799439011" }) },
  );
  assert.equal(crossOriginPatch.status, 403);

  // 5. Bcrypt & SHA-256 Session Token Invariants
  const samplePassword = "Phase4-Verified-Password-!2026";
  const hash = await bcrypt.hash(samplePassword, 10);
  assert.equal(await bcrypt.compare(samplePassword, hash), true);
  assert.equal(await bcrypt.compare("wrong-password", hash), false);

  const rawToken = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(rawToken).digest("hex");
  assert.notEqual(rawToken, tokenHash);
  assert.equal(tokenHash.length, 64);

  console.info("Phase 4 Auth & RBAC verification passed (all assertions green).");
}

run().catch((err: unknown) => {
  console.error("Phase 4 verification failed:", err);
  process.exitCode = 1;
});

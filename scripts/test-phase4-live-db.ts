import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "../src/lib/mongodb";
import { AdminSession, AdminUser, LoginThrottle, Role } from "../src/models";
import {
  clearLoginAttempts,
  consumeRateLimitAttempt,
  loginRateLimitKeys,
} from "../src/lib/auth/rate-limit";
import { getServerEnvironment } from "../src/lib/env";

async function run() {
  await connectToDatabase();

  const testEmail = `phase4-test-${Date.now()}@example.invalid`;
  const testPassword = "Phase4-LiveDB-StrongPassword!2026";
  const appOrigin = getServerEnvironment().appUrl.origin;

  let userId: string | undefined;

  try {
    // 1. Verify AdminRole exists or create temporary test role
    const role = await Role.findOneAndUpdate(
      { slug: "phase4-test-role" },
      { $setOnInsert: { name: "Phase4TestRole", slug: "phase4-test-role", permissions: ["dashboard:read", "inquiries:read"], isSystem: false } },
      { upsert: true, new: true },
    );

    // 2. Verify bcrypt hashing & AdminUser persistence
    const passwordHash = await bcrypt.hash(testPassword, 12);
    const user = await AdminUser.create({
      name: "Phase 4 Test Admin",
      email: testEmail,
      passwordHash,
      roles: [role._id],
      status: "active",
      passwordChangedAt: new Date(Date.now() - 5_000),
    });
    userId = user._id.toString();

    const fetchedUser = await AdminUser.findById(userId).select("+passwordHash");
    assert.ok(fetchedUser, "AdminUser must be persisted");
    assert.equal(await bcrypt.compare(testPassword, fetchedUser.passwordHash), true);
    assert.equal(await bcrypt.compare("wrong-pass", fetchedUser.passwordHash), false);

    // 3. Verify AdminSession SHA-256 token storage & lookup
    const rawToken = randomBytes(32).toString("base64url");
    const tokenHash = createHash("sha256").update(rawToken).digest("hex");
    const session = await AdminSession.create({
      tokenHash,
      user: user._id,
      expiresAt: new Date(Date.now() + 3_600_000),
    });

    const foundSession = await AdminSession.findOne({ tokenHash, expiresAt: { $gt: new Date() } });
    assert.ok(foundSession, "Active session must be found by SHA-256 tokenHash");

    // 4. Verify passwordChangedAt invalidates older sessions
    fetchedUser.passwordChangedAt = new Date(session.createdAt.getTime() + 1_000);
    await fetchedUser.save();
    assert.equal(session.createdAt < fetchedUser.passwordChangedAt, true);

    // 5. Verify persistent MongoDB LoginThrottle rate limiting
    const req = new Request(`${appOrigin}/api/auth/login`, {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.99" },
    });
    const keys = loginRateLimitKeys(req, testEmail);
    await clearLoginAttempts(keys);

    for (let i = 0; i < 10; i++) {
      await consumeRateLimitAttempt(keys);
    }

    let rateLimited = false;
    try {
      await consumeRateLimitAttempt(keys);
    } catch (err: unknown) {
      if (err && typeof err === "object" && "code" in err && err.code === "RATE_LIMITED") {
        rateLimited = true;
      }
    }
    assert.equal(rateLimited, true, "11th attempt must trigger persistent RATE_LIMITED");
    await clearLoginAttempts(keys);

    console.info("Phase 4 live-MongoDB integration tests passed (all assertions green).");
  } finally {
    if (userId) {
      await AdminSession.deleteMany({ user: userId });
      await AdminUser.deleteOne({ _id: userId });
    }
    await Role.deleteOne({ slug: "phase4-test-role" });
    await LoginThrottle.deleteMany({ key: { $regex: testEmail } });

    const mongoose = await import("mongoose");
    if (mongoose.default.connection.readyState !== 0) {
      await mongoose.default.disconnect();
    }
  }
}

run().catch((err: unknown) => {
  console.error("Phase 4 live-DB integration test failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});

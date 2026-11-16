import "server-only";

import { createHash } from "node:crypto";
import mongoose from "mongoose";
import { AppError } from "@/lib/errors";
import { LoginThrottle } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

export function loginRateLimitKeys(request: Request, email: string): string[] {
  return requestRateLimitKeys(request, "login", email);
}

export function inquiryRateLimitKeys(request: Request, email: string): string[] {
  return requestRateLimitKeys(request, "inquiry", email);
}

function requestRateLimitKeys(request: Request, scope: string, identifier: string): string[] {
  // Trust platform-injected addresses only on Vercel; arbitrary forwarding headers are
  // caller-controlled on a directly exposed Node server.
  const forwarded = process.env.VERCEL === "1"
    ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    : undefined;
  const trustedRealIp = process.env.TRUST_CLIENT_IP_HEADER === "x-real-ip"
    ? request.headers.get("x-real-ip")?.trim()
    : undefined;
  const ip = (forwarded || trustedRealIp)?.slice(0, 128);
  // Avoid a shared global "unknown" bucket that would let unidentifiable traffic
  // throttle every visitor on an unconfigured non-Vercel deployment.
  const values = [
    ...(ip ? [`${scope}:ip:${ip}`] : []),
    `${scope}:identity:${identifier.toLowerCase()}`,
  ];
  return values.map((value) =>
    createHash("sha256").update(value).digest("hex"),
  );
}

export async function consumeRateLimitAttempt(keys: string[]): Promise<void> {
  await connectToDatabase();
  const now = new Date();

  for (const key of keys) await consumeKey(key, now);
}

async function consumeKey(key: string, now: Date, retries = 0): Promise<void> {
  try {
    const updated = await LoginThrottle.findOneAndUpdate(
      {
        key,
        expiresAt: mongoose.trusted({ $gt: now }),
        attempts: mongoose.trusted({ $lt: MAX_ATTEMPTS }),
      },
      { $inc: { attempts: 1 } },
      { new: true },
    );

    if (updated) return;

    const current = await LoginThrottle.findOne({ key, expiresAt: mongoose.trusted({ $gt: now }) });
    if (current) {
      throw new AppError("RATE_LIMITED", "Too many login attempts. Try again later.");
    }

    await LoginThrottle.findOneAndUpdate(
      {
        key,
        $or: [
          { expiresAt: mongoose.trusted({ $lte: now }) },
          { expiresAt: mongoose.trusted({ $exists: false }) },
        ],
      },
      { $set: { attempts: 1, expiresAt: new Date(now.getTime() + WINDOW_MS) } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (isDuplicateKey(error) && retries < 2) {
      // Another simultaneous first request created this bucket; retry only this bucket.
      return consumeKey(key, now, retries + 1);
    }
    throw error;
  }
}

export async function clearLoginAttempts(keys: string[]): Promise<void> {
  await LoginThrottle.deleteMany({ key: mongoose.trusted({ $in: keys }) });
}

function isDuplicateKey(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

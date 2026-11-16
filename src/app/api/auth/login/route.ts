import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { AdminUser } from "@/models";
import { AppError, toPublicError } from "@/lib/errors";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { createAdminSession } from "@/lib/auth/session";
import { clearLoginAttempts, consumeRateLimitAttempt, loginRateLimitKeys } from "@/lib/auth/rate-limit";

const loginSchema = z.object({
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  password: z.string().min(1).max(72),
}).strict();

const failure = () => NextResponse.json(
  { error: { code: "UNAUTHORIZED", message: "Email or password is incorrect." } },
  { status: 401, headers: { "Cache-Control": "no-store" } },
);

let dummyPasswordHash: Promise<string> | undefined;
function getDummyPasswordHash() {
  dummyPasswordHash ??= bcrypt.hash(randomBytes(32).toString("hex"), 12);
  return dummyPasswordHash;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }

  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Content-Type must be application/json." } }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Request body is too large." } }, { status: 413 });
  }

  try {
    const bodyBytes = await readBodyWithLimit(request, 16_384);
    if (!bodyBytes) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Request body is too large." } }, { status: 413 });
    }
    let rawBody: string;
    try {
      rawBody = new TextDecoder("utf-8", { fatal: true }).decode(bodyBytes);
    } catch {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Request body must be valid UTF-8." } }, { status: 400 });
    }
    const body = loginSchema.parse(JSON.parse(rawBody) as unknown);
    if (Buffer.byteLength(body.password, "utf8") > 72) return failure();

    const rateKeys = loginRateLimitKeys(request, body.email);
    await consumeRateLimitAttempt(rateKeys);
    await connectToDatabase();

    const user = await AdminUser.findOne({ email: body.email }).select("+passwordHash");
    const hash = user?.passwordHash ?? await getDummyPasswordHash();
    const passwordMatches = await bcrypt.compare(body.password, hash);

    if (!user || user.status !== "active" || !passwordMatches) return failure();

    await clearLoginAttempts(rateKeys);
    user.lastLoginAt = new Date();
    await user.save();
    await createAdminSession(user._id.toString());

    return NextResponse.json(
      { user: { id: user._id.toString(), name: user.name, email: user.email } },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof z.ZodError || error instanceof SyntaxError) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Provide a valid email and password." } },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }
    const publicError = toPublicError(error);
    if (error instanceof AppError && error.code === "UNAUTHORIZED") return failure();
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

async function readBodyWithLimit(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const result = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

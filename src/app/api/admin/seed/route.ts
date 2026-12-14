import { NextResponse } from "next/server";
import { z } from "zod";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { toPublicError } from "@/lib/errors";
import { readJsonBody } from "@/lib/http";
import { connectToDatabase } from "@/lib/mongodb";
import { runSeedTarget, SEED_TARGET_IDS } from "@/lib/seed/run-seed";

const seedRequestSchema = z.object({
  target: z.enum(SEED_TARGET_IDS),
  override: z.boolean().default(false),
});

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Request origin is not allowed." } },
      { status: 403 }
    );
  }

  try {
    const admin = await requireAdmin("settings:write");
    const { data, errorResponse } = await readJsonBody(request, 8192);
    if (errorResponse) return errorResponse;

    const parsed = seedRequestSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message ?? "Invalid seed target.",
          },
        },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const result = await runSeedTarget(parsed.data.target, {
      override: parsed.data.override,
      adminEmail: admin.email,
    });

    return NextResponse.json({ ok: true, ...result }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } }
    );
  }
}

import { NextResponse } from "next/server";
import { readAdminSession } from "@/lib/auth/session";
import { toPublicError } from "@/lib/errors";

export async function GET() {
  try {
    const user = await readAdminSession();
    if (!user) {
      return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Authentication is required." } }, { status: 401, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ user }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

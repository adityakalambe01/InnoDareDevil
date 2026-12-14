import { NextResponse } from "next/server";
import { z } from "zod";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { toPublicError } from "@/lib/errors";
import { readJsonBody } from "@/lib/http";
import { connectToDatabase } from "@/lib/mongodb";
import { SiteSetting } from "@/models";

const DEFAULT_MESSAGE =
  "We are performing scheduled infrastructure upgrades to keep InnoDareDevil fast, secure, and reliable. Thank you for your patience.";

const maintenancePatchSchema = z.object({
  enabled: z.boolean(),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(1000),
  eta: z.string().trim().max(120).optional().default(""),
});

export async function GET() {
  try {
    await requireAdmin("settings:read");
    await connectToDatabase();
    const docs = await SiteSetting.find({
      key: {
        $in: [
          "site.maintenanceEnabled",
          "site.maintenanceMessage",
          "site.maintenanceEta",
        ],
      },
    })
      .select("key value")
      .lean();

    const map = new Map(docs.map((d) => [d.key, d.value]));
    return NextResponse.json(
      {
        enabled: map.get("site.maintenanceEnabled") === "true",
        message: map.get("site.maintenanceMessage") || DEFAULT_MESSAGE,
        eta: map.get("site.maintenanceEta") || "",
        envForced: process.env.MAINTENANCE_MODE?.trim().toLowerCase() === "true",
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Request origin is not allowed." } },
      { status: 403 },
    );
  }

  try {
    await requireAdmin("settings:write");
    const { data, errorResponse } = await readJsonBody(request, 16_384);
    if (errorResponse) return errorResponse;

    const parsed = maintenancePatchSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message ?? "Invalid maintenance settings.",
          },
        },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const { enabled, message, eta } = parsed.data;

    await Promise.all([
      SiteSetting.findOneAndUpdate(
        { key: "site.maintenanceEnabled" },
        { key: "site.maintenanceEnabled", value: enabled ? "true" : "false" },
        { upsert: true, returnDocument: "after", runValidators: true },
      ),
      SiteSetting.findOneAndUpdate(
        { key: "site.maintenanceMessage" },
        { key: "site.maintenanceMessage", value: message },
        { upsert: true, returnDocument: "after", runValidators: true },
      ),
      eta
        ? SiteSetting.findOneAndUpdate(
            { key: "site.maintenanceEta" },
            { key: "site.maintenanceEta", value: eta },
            { upsert: true, returnDocument: "after", runValidators: true },
          )
        : SiteSetting.deleteOne({ key: "site.maintenanceEta" }),
    ]);

    return NextResponse.json(
      { enabled, message, eta },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

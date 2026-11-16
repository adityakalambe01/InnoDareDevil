import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import mongoose, { Types } from "mongoose";
import { AdminSession } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";

const COOKIE_NAME = "idd_admin_session";
const SESSION_LIFETIME_SECONDS = 60 * 60 * 8;

type PopulatedRole = { permissions: string[] };
type PopulatedUser = {
  _id: Types.ObjectId;
  name: string;
  email: string;
  status: string;
  passwordChangedAt?: Date;
  roles: PopulatedRole[];
};

export type AdminPrincipal = {
  id: string;
  name: string;
  email: string;
  permissions: string[];
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createAdminSession(userId: string): Promise<void> {
  await connectToDatabase();
  const rawToken = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_LIFETIME_SECONDS * 1000);
  await AdminSession.create({ user: userId, tokenHash: hashToken(rawToken), expiresAt });

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  cookieStore.delete(COOKIE_NAME);
  if (token) {
    await connectToDatabase();
    await AdminSession.deleteOne({ tokenHash: hashToken(token) });
  }
}

export async function readAdminSession(): Promise<AdminPrincipal | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token || token.length > 128) return null;

  await connectToDatabase();
  const session = await AdminSession.findOne({
    tokenHash: hashToken(token),
    expiresAt: mongoose.trusted({ $gt: new Date() }),
  })
    .populate({ path: "user", select: "name email status roles passwordChangedAt", populate: { path: "roles", select: "permissions" } });

  if (!session) return null;
  const user = session.user as unknown as PopulatedUser;
  if (
    !user ||
    user.status !== "active" ||
    !Array.isArray(user.roles) ||
    (user.passwordChangedAt && session.createdAt < user.passwordChangedAt)
  ) {
    await AdminSession.deleteOne({ _id: session._id });
    return null;
  }

  const permissions = [...new Set(user.roles.flatMap((role) => role.permissions))];
  return { id: user._id.toString(), name: user.name, email: user.email, permissions };
}

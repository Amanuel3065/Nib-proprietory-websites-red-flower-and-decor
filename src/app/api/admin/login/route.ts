import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import {
  BCRYPT_DUMMY_HASH,
  LOCKOUT_MS,
  MAX_LOGIN_ATTEMPTS,
  normalizeAdminUsername,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import { setAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const u =
    typeof body === "object" && body !== null && "username" in body && typeof (body as { username: unknown }).username === "string"
      ? (body as { username: string }).username
      : "";
  const p =
    typeof body === "object" && body !== null && "password" in body && typeof (body as { password: unknown }).password === "string"
      ? (body as { password: string }).password
      : "";

  const username = normalizeAdminUsername(u);

  let user:
    | Awaited<ReturnType<typeof prisma.adminUser.findUnique>>
    | null = null;

  try {
    if (username.length >= 3) {
      user = await prisma.adminUser.findUnique({
        where: { username },
      });
    }
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2021") {
      return NextResponse.json(
        { error: "Service temporarily unavailable. Please try again in a few minutes." },
        { status: 503 },
      );
    }
    throw e;
  }

  const now = new Date();

  if (user?.lockedUntil && user.lockedUntil <= now) {
    await prisma.adminUser.update({
      where: { id: user.id },
      data: { failedLoginAttempts: 0, lockedUntil: null },
    });
    user = { ...user, failedLoginAttempts: 0, lockedUntil: null };
  }

  if (user?.lockedUntil && user.lockedUntil > now) {
    return NextResponse.json(
      { error: "Account temporarily locked after too many attempts. Try again later." },
      { status: 429 },
    );
  }

  const hashForVerify = user?.passwordHash ?? BCRYPT_DUMMY_HASH;
  const passwordOk = verifyAdminPassword(p, hashForVerify);

  if (!passwordOk || !user) {
    if (user) {
      const attempts = user.failedLoginAttempts + 1;
      const lockedUntil =
        attempts >= MAX_LOGIN_ATTEMPTS ? new Date(now.getTime() + LOCKOUT_MS) : user.lockedUntil;

      await prisma.adminUser.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: attempts,
          lockedUntil,
        },
      });
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  await prisma.adminUser.update({
    where: { id: user.id },
    data: {
      failedLoginAttempts: 0,
      lockedUntil: null,
    },
  });

  try {
    await setAdminSession(user.id);
  } catch {
    return NextResponse.json({ error: "Sign-in isn’t available. Please try again later." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

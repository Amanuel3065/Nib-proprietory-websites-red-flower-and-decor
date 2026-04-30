import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "velvet_bloom_admin_session";
const MAX_AGE_S = 60 * 60 * 24 * 7;
const SESSION_VERSION = 2;

function secret(): string {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set (min 32 characters).");
  }
  return s;
}

export type AdminSessionResult =
  | { ok: false }
  | { ok: true; adminUserId: string };

export async function getAdminSession(): Promise<AdminSessionResult> {
  try {
    const store = await cookies();
    const raw = store.get(COOKIE_NAME)?.value;
    if (!raw?.includes(".")) return { ok: false };
    const [payloadB64, sig] = raw.split(".");
    const expSig = crypto.createHmac("sha256", secret()).update(payloadB64).digest("base64url");
    const a = Buffer.from(sig);
    const b = Buffer.from(expSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return { ok: false };
    const data = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as {
      exp: number;
      v?: number;
      sub?: string;
    };
    if (typeof data.exp !== "number" || data.exp <= Date.now() / 1000) return { ok: false };
    if (data.v !== SESSION_VERSION || typeof data.sub !== "string" || !data.sub) return { ok: false };
    return { ok: true, adminUserId: data.sub };
  } catch {
    return { ok: false };
  }
}

export async function setAdminSession(adminUserId: string): Promise<void> {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_S;
  const payloadB64 = Buffer.from(
    JSON.stringify({ exp, v: SESSION_VERSION, sub: adminUserId }),
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", secret()).update(payloadB64).digest("base64url");
  const token = `${payloadB64}.${sig}`;
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_S,
  });
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

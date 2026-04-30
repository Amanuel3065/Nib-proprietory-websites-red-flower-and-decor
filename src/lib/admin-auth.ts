import crypto from "crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";

/** Valid bcrypt hash used when no user exists so verify path stays comparable. */
export const BCRYPT_DUMMY_HASH =
  "$2b$12$4dZMUNTwK3gEB9XxmbhDWeUvifAoGHHJW9McC6n95wyt0.tbHilV.";

const BCRYPT_ROUNDS = 12;

export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCKOUT_MS = 30 * 60 * 1000;

export const usernameSchema = z
  .string()
  .trim()
  .min(3)
  .max(32)
  .regex(/^[a-z0-9_]+$/, "Use lowercase letters, numbers, and underscores only.");

/** Strong password policy (server-enforced only). */
export const adminPasswordSchema = z
  .string()
  .min(12, "At least 12 characters.")
  .max(200)
  .refine((s) => /[a-z]/.test(s), "Include a lowercase letter.")
  .refine((s) => /[A-Z]/.test(s), "Include an uppercase letter.")
  .refine((s) => /[0-9]/.test(s), "Include a number.");

export function hashAdminPassword(plain: string): string {
  return bcrypt.hashSync(plain, BCRYPT_ROUNDS);
}

export function verifyAdminPassword(plain: string, passwordHash: string): boolean {
  return bcrypt.compareSync(plain, passwordHash);
}

export function normalizeAdminUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

/** Compare two secrets in constant time (UTF-8). Length mismatch returns false without leaking which side differed via timing of unequal buffers — treat as reject. */
export function timingSafeEqualUtf8(a: string, b: string): boolean {
  try {
    const ba = Buffer.from(a, "utf8");
    const bb = Buffer.from(b, "utf8");
    if (ba.length !== bb.length) return false;
    return crypto.timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

import { cache } from "react";
import { prisma } from "@/lib/db";
import { normalizePhoneE164NoPlus } from "@/lib/phone-normalize";

export const CONTACT_PHONE_KEY = "contact_phone";

export type PublicContactUi = {
  /** Trimmed display string (as stored / env). */
  label: string;
  /** `tel:` href, or null if no usable number. */
  telHref: string | null;
};

function buildTelHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = normalizePhoneE164NoPlus(trimmed);
  if (n) return `tel:+${n}`;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 6 ? `tel:+${digits}` : null;
}

export function contactUiFromRaw(raw: string): PublicContactUi {
  const label = raw.trim();
  if (!label) return { label: "", telHref: null };
  return { label, telHref: buildTelHref(raw) };
}

async function getContactPhoneRaw(): Promise<string> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: CONTACT_PHONE_KEY } });
    if (row?.value != null && row.value.trim() !== "") return row.value;
  } catch {
    /* table missing etc. */
  }
  return process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "";
}

/** Deduped per request when used from layout + page. */
export const getPublicContactUi = cache(async (): Promise<PublicContactUi> => {
  const raw = await getContactPhoneRaw();
  return contactUiFromRaw(raw);
});

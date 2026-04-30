/**
 * Normalize a phone string to digits only for CallMeBot / WhatsApp (country code, no +).
 * Uses DEFAULT_PHONE_COUNTRY_CODE (default 251 for Ethiopia) when the number looks local.
 */
export function normalizePhoneE164NoPlus(raw: string): string | null {
  const cc = (process.env.DEFAULT_PHONE_COUNTRY_CODE ?? "251").replace(/\D/g, "") || "251";
  let d = raw.replace(/\D/g, "");
  if (d.length === 0) return null;

  if (d.startsWith(cc)) return d;

  // Leading 0 local format (e.g. 09… → drop 0, prepend CC)
  if (d.startsWith("0") && d.length >= 9) {
    d = cc + d.slice(1);
    return d;
  }

  // National mobile without country (e.g. 9xxxxxxxx)
  if (d.length === 9 && !d.startsWith(cc)) {
    return cc + d;
  }

  return d.length >= 10 ? d : null;
}

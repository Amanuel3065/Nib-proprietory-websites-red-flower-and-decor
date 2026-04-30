import { prisma } from "@/lib/db";

export type PublicSocialLinks = {
  instagram: string;
  tiktok: string;
  telegram: string;
  facebook: string;
  x: string;
};

const KEYS = ["instagram", "tiktok", "telegram", "facebook", "x"] as const;

/** Merge DB settings, env (`NEXT_PUBLIC_*`), then empty defaults. */
export async function getPublicSocialLinks(): Promise<PublicSocialLinks> {
  let rows: { key: string; value: string }[] = [];
  try {
    rows = await prisma.siteSetting.findMany({
      where: { key: { startsWith: "social_" } },
    });
  } catch {
    rows = [];
  }

  const dbMap = Object.fromEntries(
    rows.map((r) => [r.key.replace(/^social_/, ""), r.value] as const),
  ) as Partial<Record<(typeof KEYS)[number], string>>;

  const env = {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? "",
    tiktok: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK ?? "",
    telegram: process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM ?? "",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X ?? "",
  };

  const defaults = {
    instagram: "",
    tiktok: "",
    telegram: "",
    facebook: "",
    x: "",
  };

  const out = {} as PublicSocialLinks;
  for (const k of KEYS) {
    const v = dbMap[k]?.trim();
    if (v !== undefined && v !== "") {
      out[k] = v;
      continue;
    }
    const ev = env[k]?.trim();
    if (ev) {
      out[k] = ev;
      continue;
    }
    out[k] = defaults[k];
  }

  return out;
}

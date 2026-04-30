"use client";

import { SiInstagram, SiTelegram, SiTiktok } from "react-icons/si";
import type { PublicSocialLinks } from "@/lib/social-links";
import { useLanguage } from "@/context/language-context";

/** Simple Icons canonical brand hex values */
const BRAND = {
  instagram: "#E4405F",
  telegram: "#26A5E4",
  tiktok: "#000000",
} as const;

const iconBtn =
  "flex h-11 w-11 items-center justify-center rounded-full border bg-[var(--surface)] shadow-sm transition hover:bg-[var(--chip)]";

type Row =
  | { kind: "link"; key: "tiktok" | "telegram" | "instagram"; href: string }
  | { kind: "placeholder"; key: "instagram" };

function buildRows(links: Pick<PublicSocialLinks, "tiktok" | "telegram" | "instagram">): Row[] {
  const rows: Row[] = [];
  if (links.tiktok) rows.push({ kind: "link", key: "tiktok", href: links.tiktok });
  if (links.telegram) rows.push({ kind: "link", key: "telegram", href: links.telegram });
  if (links.instagram) rows.push({ kind: "link", key: "instagram", href: links.instagram });
  else rows.push({ kind: "placeholder", key: "instagram" });
  return rows;
}

export function FooterSocial({
  socialLinks,
  className = "mt-8 border-t pt-8",
}: {
  socialLinks: Pick<PublicSocialLinks, "tiktok" | "telegram" | "instagram">;
  /** Outer wrapper classes (default includes top border for footer). */
  className?: string;
}) {
  const { t } = useLanguage();
  const rows = buildRows(socialLinks);

  const aria = (key: "tiktok" | "telegram" | "instagram"): string => {
    const map = {
      tiktok: t("footer.tiktok"),
      telegram: t("footer.telegram"),
      instagram: t("footer.instagram"),
    };
    return map[key];
  };

  const renderIcon = (key: "tiktok" | "telegram" | "instagram") => {
    const common = { className: "h-5 w-5 shrink-0", "aria-hidden": true as const };
    if (key === "tiktok") return <SiTiktok {...common} color={BRAND.tiktok} />;
    if (key === "telegram") return <SiTelegram {...common} color={BRAND.telegram} />;
    return <SiInstagram {...common} color={BRAND.instagram} />;
  };

  if (rows.length === 0) return null;

  return (
    <div className={className} style={{ borderColor: "var(--border)" }}>
      <p className="text-sm font-semibold text-[var(--foreground)]">{t("footer.followUs")}</p>
      <ul className="mt-4 flex flex-wrap items-center gap-3">
        {rows.map((row) => {
          if (row.kind === "placeholder") {
            return (
              <li key="instagram-placeholder">
                <span
                  className={`${iconBtn} cursor-not-allowed opacity-45`}
                  style={{ borderColor: "var(--border)" }}
                  title={`${aria("instagram")} (${t("footer.instagramSoon")})`}
                  aria-label={`${aria("instagram")} (${t("footer.instagramSoon")})`}
                  role="img"
                >
                  {renderIcon("instagram")}
                </span>
              </li>
            );
          }

          return (
            <li key={row.key}>
              <a
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${iconBtn} hover:opacity-90`}
                style={{ borderColor: "var(--border)" }}
                aria-label={aria(row.key)}
              >
                {renderIcon(row.key)}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

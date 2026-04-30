"use client";

import Link from "next/link";
import { HiOutlinePhone } from "react-icons/hi";
import { FooterSocial } from "@/components/footer-social";
import { useLanguage } from "@/context/language-context";
import type { PublicContactUi } from "@/lib/contact-public";
import type { PublicSocialLinks } from "@/lib/social-links";

export function SiteFooter({
  socialLinks,
  contact,
}: {
  socialLinks: PublicSocialLinks;
  contact: PublicContactUi;
}) {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer
      id="site-footer"
      className="mt-auto border-t py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-2)" }}
    >
      <div className="mx-auto max-w-6xl min-w-0 px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-serif text-lg font-semibold text-[var(--foreground)]">{t("nav.brandName")}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{t("footer.tagline")}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/menu" className="font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
              {t("footer.browseMenu")}
            </Link>
            <Link href="/cart" className="font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
              {t("footer.cart")}
            </Link>
          </div>
        </div>

        <div id="footer-connect">
          {contact.telHref && contact.label ? (
            <div className="mt-8 border-t pt-8" style={{ borderColor: "var(--border)" }}>
              <p className="text-sm font-semibold text-[var(--foreground)]">{t("footer.contact")}</p>
              <a
                href={contact.telHref}
                className="mt-3 inline-flex max-w-full items-start gap-2 break-all text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline sm:items-center sm:break-normal"
              >
                <HiOutlinePhone className="mt-0.5 h-5 w-5 shrink-0 sm:mt-0" aria-hidden />
                <span dir="ltr">{contact.label}</span>
              </a>
            </div>
          ) : null}
          <FooterSocial socialLinks={socialLinks} />
        </div>

        <p className="mt-10 text-center text-xs text-[var(--muted)]">
          © {year} {t("nav.brandName")}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}

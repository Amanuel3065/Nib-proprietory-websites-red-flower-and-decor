"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GiFlowerPot } from "react-icons/gi";
import { HiOutlineHome, HiOutlineShoppingCart } from "react-icons/hi";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";

function LanguageToggleFixed() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className="fixed right-[max(0.5rem,env(safe-area-inset-right))] top-[max(0.5rem,env(safe-area-inset-top))] z-[60] flex rounded-full border p-[1px] text-[10px] font-semibold leading-none shadow-sm sm:text-[11px]"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={
          "rounded-full px-1.5 py-1 transition-colors sm:px-2 sm:py-1 " +
          (locale === "en"
            ? "bg-[var(--chip-active)] text-[var(--foreground)]"
            : "text-[var(--muted)] hover:text-[var(--foreground)]")
        }
      >
        {t("lang.en")}
      </button>
      <button
        type="button"
        onClick={() => setLocale("am")}
        className={
          "rounded-full px-1.5 py-1 transition-colors sm:px-2 sm:py-1 " +
          (locale === "am"
            ? "bg-[var(--chip-active)] text-[var(--foreground)]"
            : "text-[var(--muted)] hover:text-[var(--foreground)]")
        }
      >
        {t("lang.amShort")}
      </button>
    </div>
  );
}

function MobileNavIcon({ href }: { href: string }) {
  const cls = "h-6 w-6 shrink-0";
  if (href === "/") return <HiOutlineHome className={cls} aria-hidden />;
  if (href === "/menu") return <GiFlowerPot className={cls} aria-hidden />;
  return <HiOutlineShoppingCart className={cls} aria-hidden />;
}

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { t } = useLanguage();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/menu", label: t("nav.menu") },
    { href: "/cart", label: t("nav.cart") },
  ];

  return (
    <>
      <LanguageToggleFixed />
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--header-bg)" }}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-2 pr-[4.75rem] pl-4 sm:h-[4.5rem] sm:gap-4 sm:px-6 sm:pr-[4.75rem]">
          <Link
            href="/"
            className="max-w-[min(100%,11rem)] min-w-0 shrink overflow-hidden text-ellipsis whitespace-nowrap font-serif text-lg font-semibold tracking-tight text-[var(--foreground)] sm:max-w-none sm:overflow-visible sm:whitespace-normal sm:text-xl"
          >
            {t("nav.brandName")}
          </Link>

          <div className="flex min-w-0 shrink items-center gap-0.5 sm:gap-1">
            <nav className="hidden md:flex md:min-w-0 md:items-center md:gap-1" aria-label={t("nav.aria")}>
              {links.map((n) => {
                const active = pathname === n.href;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={
                      "relative inline-flex min-h-11 min-w-[2.75rem] shrink-0 items-center justify-center rounded-full px-2 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:min-w-0 sm:px-3 sm:text-sm " +
                      (active
                        ? "text-[var(--foreground)]"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]")
                    }
                    style={{
                      backgroundColor: active ? "var(--chip-active)" : undefined,
                    }}
                  >
                    {n.label}
                    {n.href === "/cart" && itemCount > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-white sm:text-xs">
                        {itemCount > 9 ? "9+" : itemCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <nav className="flex items-center gap-0.5 md:hidden" aria-label={t("nav.aria")}>
              {links.map((n) => {
                const active = pathname === n.href;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    aria-label={n.label}
                    title={n.label}
                    className={
                      "relative flex min-h-11 min-w-[2.75rem] flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 transition-colors sm:min-w-[3.25rem] sm:px-2 " +
                      (active
                        ? "bg-[var(--chip-active)] text-[var(--foreground)]"
                        : "text-[var(--muted)] hover:bg-[var(--chip)] hover:text-[var(--foreground)]")
                    }
                  >
                    <span className={active ? "text-[var(--accent-strong)]" : undefined}>
                      <MobileNavIcon href={n.href} />
                    </span>
                    <span
                      className="hidden max-w-[4.5rem] truncate text-center text-[9px] font-semibold leading-tight sm:block"
                      aria-hidden
                    >
                      {n.label}
                    </span>
                    {n.href === "/cart" && itemCount > 0 ? (
                      <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--accent)] px-0.5 text-[9px] font-bold text-white sm:h-5 sm:min-w-5 sm:text-[10px]">
                        {itemCount > 9 ? "9+" : itemCount}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

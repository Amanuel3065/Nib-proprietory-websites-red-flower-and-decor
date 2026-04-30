"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export function OrderSuccessContent({ orderId }: { orderId: string }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto min-w-0 max-w-xl px-4 py-16 text-center sm:px-6 sm:py-20">
      <div
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl shadow-inner"
        style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-strong)" }}
        aria-hidden
      >
        ✓
      </div>
      <h1 className="mt-8 text-balance font-serif text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
        {t("orderSuccess.title")}
      </h1>
      <p className="mt-3 text-pretty text-[var(--muted)]">{t("orderSuccess.body")}</p>
      {orderId ? (
        <p
          className="mt-6 rounded-xl border bg-[var(--surface)] px-4 py-3 font-mono text-sm text-[var(--foreground)]"
          style={{ borderColor: "var(--border)" }}
        >
          {t("orderSuccess.reference")} <span className="select-all">{orderId}</span>
        </p>
      ) : null}
      <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:mx-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
        <Link
          href="/menu"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white sm:min-h-0 sm:w-auto sm:py-2.5"
          style={{ backgroundColor: "var(--accent)" }}
        >
          {t("orderSuccess.orderMore")}
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full border bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] sm:min-h-0 sm:w-auto sm:py-2.5"
          style={{ borderColor: "var(--border)" }}
        >
          {t("orderSuccess.home")}
        </Link>
      </div>
    </div>
  );
}

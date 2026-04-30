"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { DELIVERY_FEE_MINOR } from "@/lib/config";
import { formatEtbFromMinor } from "@/lib/format";

export default function CartPage() {
  const { items, setQuantity, removeItem, subtotalMinor } = useCart();
  const { t } = useLanguage();

  const delivery = DELIVERY_FEE_MINOR;
  const total = subtotalMinor + delivery;

  return (
    <div className="mx-auto min-w-0 max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-16">
      <h1 className="text-balance font-serif text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
        {t("cart.title")}
      </h1>
      <p className="mt-2 text-[var(--muted)]">{t("cart.subtitle")}</p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border bg-[var(--surface)] p-10 text-center" style={{ borderColor: "var(--border)" }}>
          <p className="text-[var(--muted)]">{t("cart.empty")}</p>
          <Link
            href="/menu"
            className="mt-6 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold text-white"
            style={{ backgroundColor: "var(--accent)" }}
          >
            {t("cart.browseMenu")}
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
          <ul className="flex min-w-0 flex-col gap-3">
            {items.map((item) => (
              <li
                key={item.lineId}
                className="flex flex-col gap-4 rounded-2xl border bg-[var(--surface)] p-4 sm:p-5 sm:flex-row sm:items-start sm:justify-between"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="min-w-0">
                  <p className="font-medium text-[var(--foreground)]">{item.name}</p>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">
                    {item.packaging === "nova" ? t("product.lineNova") : t("product.lineStandard")}
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:max-w-[24rem] sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-x-6 sm:gap-y-2">
                  <div className="flex items-center justify-between gap-4 sm:contents">
                    <div className="text-sm tabular-nums text-[var(--muted)]">
                      <span className="text-[var(--foreground)]">{formatEtbFromMinor(item.priceCents)}</span>
                      <span className="ml-1">{t("cart.unitEach")}</span>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-[var(--muted)]">
                      <span>{t("cart.qty")}</span>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={item.quantity}
                        onChange={(e) => {
                          const v = Number.parseInt(e.target.value, 10);
                          if (Number.isNaN(v)) return;
                          setQuantity(item.lineId, v);
                        }}
                        className="min-h-11 w-16 rounded-lg border bg-[var(--background)] px-2 py-2 text-center font-medium text-[var(--foreground)] sm:min-h-0 sm:py-1"
                        style={{ borderColor: "var(--border)" }}
                      />
                    </label>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t pt-3 sm:border-t-0 sm:pt-0" style={{ borderColor: "var(--border)" }}>
                    <p className="text-right font-semibold tabular-nums text-[var(--foreground)] sm:min-w-[7rem] sm:text-right">
                      {formatEtbFromMinor(item.priceCents * item.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.lineId)}
                      className="min-h-11 shrink-0 text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline sm:min-h-0"
                    >
                      {t("cart.remove")}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside
            className="rounded-2xl border bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
            style={{ borderColor: "var(--border)" }}
          >
            <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">{t("cart.summary")}</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4 text-[var(--muted)]">
                <dt>{t("cart.subtotal")}</dt>
                <dd className="tabular-nums text-[var(--foreground)]">{formatEtbFromMinor(subtotalMinor)}</dd>
              </div>
              {delivery > 0 ? (
                <div className="flex justify-between gap-4 text-[var(--muted)]">
                  <dt>{t("cart.delivery")}</dt>
                  <dd className="tabular-nums text-[var(--foreground)]">{formatEtbFromMinor(delivery)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4 border-t pt-3 font-semibold text-[var(--foreground)]" style={{ borderColor: "var(--border)" }}>
                <dt>{t("cart.total")}</dt>
                <dd className="tabular-nums">{formatEtbFromMinor(total)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">{t("cart.priceExcludesDelivery")}</p>
            <Link
              href="/place-order"
              className="mt-6 flex w-full items-center justify-center rounded-full py-3 text-sm font-semibold text-white transition hover:opacity-95"
              style={{ backgroundColor: "var(--accent)" }}
            >
              {t("cart.placeOrder")}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

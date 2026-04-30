"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { DELIVERY_FEE_MINOR } from "@/lib/config";
import { BOX_SIZE_OPTIONS, type BoxSizeOption } from "@/lib/constants";
import { formatEtbFromMinor } from "@/lib/format";

const BOX_SIZE_LABEL_KEYS = {
  as_in_cart: "placeOrder.boxSizeAsInCart",
  standard: "placeOrder.boxSizeStandard",
  nova: "placeOrder.boxSizeNova",
} as const satisfies Record<BoxSizeOption, string>;

export default function PlaceOrderPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { items, subtotalMinor, clear } = useCart();
  const delivery = DELIVERY_FEE_MINOR;
  const total = subtotalMinor + delivery;

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");
  const [boxSize, setBoxSize] = useState<BoxSizeOption>("as_in_cart");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError(t("placeOrder.errorEmpty"));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            packaging: i.packaging,
            quantity: i.quantity,
          })),
          customerName,
          phone,
          email: email.trim() || undefined,
          address,
          notes: notes.trim() || undefined,
          personalMessage: personalMessage.trim() || undefined,
          boxSize,
        }),
      });

      const data = (await res.json()) as { orderId?: string; error?: string };

      if (!res.ok || !data.orderId) {
        setError(typeof data.error === "string" ? data.error : t("placeOrder.errorGeneric"));
        setLoading(false);
        return;
      }

      clear();
      router.push(`/order/success?orderId=${encodeURIComponent(data.orderId)}`);
    } catch {
      setError(t("placeOrder.errorNetwork"));
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-serif text-2xl font-semibold text-[var(--foreground)]">{t("placeOrder.emptyTitle")}</h1>
        <p className="mt-3 text-[var(--muted)]">{t("placeOrder.emptyHint")}</p>
        <Link
          href="/menu"
          className="mt-8 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold text-white"
          style={{ backgroundColor: "var(--accent)" }}
        >
          {t("placeOrder.goMenu")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto min-w-0 max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-16">
      <h1 className="text-balance font-serif text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
        {t("placeOrder.title")}
      </h1>
      <p className="mt-2 max-w-xl text-[var(--muted)]">{t("placeOrder.subtitle")}</p>

      <div className="mt-10 grid min-w-0 gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 rounded-2xl border bg-[var(--surface)] p-6 sm:p-8"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[var(--foreground)]">{t("placeOrder.fullName")}</span>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="rounded-xl border bg-[var(--background)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--accent)] focus:ring-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[var(--foreground)]">{t("placeOrder.phone")}</span>
              <input
                required
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-xl border bg-[var(--background)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--accent)] focus:ring-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-[var(--foreground)]">{t("placeOrder.emailOptional")}</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border bg-[var(--background)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--accent)] focus:ring-2"
              style={{ borderColor: "var(--border)" }}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-[var(--foreground)]">{t("placeOrder.address")}</span>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="rounded-xl border bg-[var(--background)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--accent)] focus:ring-2"
              style={{ borderColor: "var(--border)" }}
            />
          </label>

          <fieldset className="rounded-2xl border px-4 py-5 sm:px-5" style={{ borderColor: "var(--border)" }}>
            <legend className="px-1 font-serif text-base font-semibold text-[var(--foreground)]">
              {t("placeOrder.customizeTitle")}
            </legend>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t("placeOrder.customizeHint")}</p>

            <p id="box-size-label" className="mt-5 text-sm font-medium text-[var(--foreground)]">
              {t("placeOrder.boxSizeLabel")}
            </p>
            <div className="mt-3 flex flex-col gap-2" role="radiogroup" aria-labelledby="box-size-label">
              {BOX_SIZE_OPTIONS.map((opt) => (
                <label
                  key={opt}
                  className={
                    "cursor-pointer rounded-xl border px-4 py-3 text-sm transition " +
                    (boxSize === opt
                      ? "border-[var(--accent)] bg-[var(--chip-active)] font-medium text-[var(--foreground)]"
                      : "border-transparent bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--foreground)]")
                  }
                  style={boxSize !== opt ? { borderColor: "var(--border)" } : undefined}
                >
                  <input
                    type="radio"
                    name="boxSize"
                    className="sr-only"
                    checked={boxSize === opt}
                    onChange={() => setBoxSize(opt)}
                  />
                  {t(BOX_SIZE_LABEL_KEYS[opt])}
                </label>
              ))}
            </div>

            <label className="mt-6 flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[var(--foreground)]">{t("placeOrder.personalMessageLabel")}</span>
              <span className="text-xs text-[var(--muted)]">{t("placeOrder.personalMessageHint")}</span>
              <textarea
                rows={3}
                maxLength={280}
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                placeholder={t("placeOrder.personalMessagePlaceholder")}
                className="rounded-xl border bg-[var(--background)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--accent)] focus:ring-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
          </fieldset>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-[var(--foreground)]">{t("placeOrder.notesOptional")}</span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="rounded-xl border bg-[var(--background)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--accent)] focus:ring-2"
              style={{ borderColor: "var(--border)" }}
            />
          </label>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-800 ring-1 ring-red-200" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="min-h-12 w-full rounded-full px-4 py-3 text-center text-sm font-semibold leading-snug text-white transition enabled:hover:opacity-95 disabled:opacity-60"
            style={{ backgroundColor: "var(--accent)" }}
          >
            {loading ? t("placeOrder.placing") : `${t("placeOrder.submitButton")} · ${formatEtbFromMinor(total)}`}
          </button>
        </form>

        <aside
          className="min-w-0 rounded-2xl border bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
          style={{ borderColor: "var(--border)" }}
        >
          <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">{t("placeOrder.orderSummary")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.lineId} className="flex justify-between gap-4 text-[var(--muted)]">
                <span className="min-w-0 text-[var(--foreground)]">
                  <span className="block truncate font-medium">{i.name}</span>
                  <span className="mt-0.5 block text-xs tabular-nums text-[var(--muted)]">
                    {i.packaging === "nova" ? t("product.lineNova") : t("product.lineStandard")} ·{" "}
                    {formatEtbFromMinor(i.priceCents)} {t("cart.unitEach")} · ×{i.quantity}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums">{formatEtbFromMinor(i.priceCents * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border)" }}>
            <div className="flex justify-between text-[var(--muted)]">
              <dt>{t("cart.subtotal")}</dt>
              <dd className="tabular-nums text-[var(--foreground)]">{formatEtbFromMinor(subtotalMinor)}</dd>
            </div>
            {delivery > 0 ? (
              <div className="flex justify-between text-[var(--muted)]">
                <dt>{t("cart.delivery")}</dt>
                <dd className="tabular-nums text-[var(--foreground)]">{formatEtbFromMinor(delivery)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between border-t pt-2 font-semibold text-[var(--foreground)]" style={{ borderColor: "var(--border)" }}>
              <dt>{t("cart.total")}</dt>
              <dd className="tabular-nums">{formatEtbFromMinor(total)}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">{t("cart.priceExcludesDelivery")}</p>
        </aside>
      </div>
    </div>
  );
}

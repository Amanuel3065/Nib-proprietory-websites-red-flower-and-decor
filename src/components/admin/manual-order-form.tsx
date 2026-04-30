"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Product } from "@prisma/client";
import { DELIVERY_FEE_MINOR } from "@/lib/config";
import {
  BOX_SIZE_OPTIONS,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  type BoxSizeOption,
  type PaymentMethod,
} from "@/lib/constants";
import { formatEtbFromMinor } from "@/lib/format";
import type { PackagingKind } from "@/lib/packaging";
import { PACKAGING_KINDS, unitPriceForPackaging } from "@/lib/packaging";

type Line = { productId: string; packaging: PackagingKind; quantity: number };

const emptyLine = (): Line => ({
  productId: "",
  packaging: "standard",
  quantity: 1,
});

export function ManualOrderForm({ products }: { products: Product[] }) {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([emptyLine()]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");
  const [boxSize, setBoxSize] = useState<BoxSizeOption>("as_in_cart");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [paymentNote, setPaymentNote] = useState("");
  const [orderStatus, setOrderStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [sendNotifications, setSendNotifications] = useState(true);
  const [allowInactive, setAllowInactive] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const { subtotal, valid } = useMemo(() => {
    let subtotalCents = 0;
    let ok = true;
    for (const line of lines) {
      if (!line.productId) {
        ok = false;
        continue;
      }
      const p = productById.get(line.productId);
      if (!p) {
        ok = false;
        continue;
      }
      if (!p.active && !allowInactive) {
        ok = false;
      }
      subtotalCents += unitPriceForPackaging(p.priceCents, line.packaging) * line.quantity;
    }
    return { subtotal: subtotalCents, valid: ok && lines.some((l) => l.productId) };
  }, [lines, productById, allowInactive]);

  const delivery = DELIVERY_FEE_MINOR;
  const total = subtotal + delivery;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const payloadLines = lines.filter((l) => l.productId);
    if (payloadLines.length === 0) {
      setError("Add at least one line item.");
      return;
    }
    setBusy(true);
    try {
      const body: Record<string, unknown> = {
        items: payloadLines.map((l) => ({
          productId: l.productId,
          packaging: l.packaging,
          quantity: l.quantity,
        })),
        customerName,
        phone,
        email: email.trim() || undefined,
        address,
        notes: notes.trim() || undefined,
        personalMessage: personalMessage.trim() || undefined,
        boxSize,
        paymentMethod,
        paymentNote: paymentMethod === "UPI" ? paymentNote.trim() || undefined : undefined,
        sendNotifications,
        allowInactiveProducts: allowInactive,
      };
      if (orderStatus) body.orderStatus = orderStatus;
      if (paymentStatus) body.paymentStatus = paymentStatus;
      if (paymentReference.trim()) body.paymentReference = paymentReference.trim();

      const res = await fetch("/api/admin/orders/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { orderId?: string; error?: string };
      if (!res.ok || !data.orderId) {
        setError(typeof data.error === "string" ? data.error : "Could not create order");
        setBusy(false);
        return;
      }
      router.push(`/admin/orders/${data.orderId}`);
      router.refresh();
    } catch {
      setError("Network error");
      setBusy(false);
    }
  }

  function updateLine(i: number, patch: Partial<Line>) {
    setLines((prev) => prev.map((line, idx) => (idx === i ? { ...line, ...patch } : line)));
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start"
    >
      <div className="space-y-8">
        <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Line items</h2>
            <button
              type="button"
              onClick={() => setLines((prev) => [...prev, emptyLine()])}
              className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline"
            >
              Add row
            </button>
          </div>
          <div className="mt-4 space-y-4">
            {lines.map((line, i) => (
              <div
                key={i}
                className="grid gap-3 rounded-lg border p-4 sm:grid-cols-[1fr_140px_100px_auto]"
                style={{ borderColor: "var(--border)" }}
              >
                <label className="text-sm font-medium text-[var(--foreground)]">
                  Product
                  <select
                    value={line.productId}
                    onChange={(e) => updateLine(i, { productId: e.target.value })}
                    className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <option value="">Select…</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id} disabled={!p.active && !allowInactive}>
                        {p.name} {!p.active ? "(inactive)" : ""} — {formatEtbFromMinor(p.priceCents)} std
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-medium text-[var(--foreground)]">
                  Box
                  <select
                    value={line.packaging}
                    onChange={(e) => updateLine(i, { packaging: e.target.value as PackagingKind })}
                    className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {PACKAGING_KINDS.map((k) => (
                      <option key={k} value={k}>
                        {k === "nova" ? "Grand (2× petite)" : "Petite (base)"}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-medium text-[var(--foreground)]">
                  Qty
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={line.quantity}
                    onChange={(e) => updateLine(i, { quantity: Number(e.target.value) || 1 })}
                    className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                    style={{ borderColor: "var(--border)" }}
                  />
                </label>
                <div className="flex items-end justify-end">
                  {lines.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setLines((prev) => prev.filter((_, idx) => idx !== i))}
                      className="text-sm text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              </div>
            ))}
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm text-[var(--muted)]">
            <input type="checkbox" checked={allowInactive} onChange={(e) => setAllowInactive(e.target.checked)} />
            Allow inactive products (walk-in / phone orders)
          </label>
        </section>

        <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
          <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Customer</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-[var(--foreground)]">
              Name
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="text-sm font-medium text-[var(--foreground)]">
              Phone
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
              Address
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
              Notes
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
              Card message
              <input
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
          </div>
        </section>

        <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
          <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Payment</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-[var(--foreground)]">
              Box preference
              <select
                value={boxSize}
                onChange={(e) => setBoxSize(e.target.value as BoxSizeOption)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              >
                {BOX_SIZE_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-[var(--foreground)]">
              Payment method
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            {paymentMethod === "UPI" ? (
              <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
                UPI reference / note
                <input
                  value={paymentNote}
                  onChange={(e) => setPaymentNote(e.target.value)}
                  className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                  style={{ borderColor: "var(--border)" }}
                />
              </label>
            ) : null}
          </div>
        </section>

        <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
          <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Admin overrides (optional)</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-[var(--foreground)]">
              Initial order status
              <select
                value={orderStatus}
                onChange={(e) => setOrderStatus(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              >
                <option value="">Default (pending)</option>
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-[var(--foreground)]">
              Payment status
              <select
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              >
                <option value="">Auto</option>
                {PAYMENT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
              Payment reference
              <input
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
                className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
                style={{ borderColor: "var(--border)" }}
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-[var(--muted)] sm:col-span-2">
              <input type="checkbox" checked={sendNotifications} onChange={(e) => setSendNotifications(e.target.checked)} />
              Send team notifications for this order
            </label>
          </div>
        </section>

        {error ? <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-800">{error}</p> : null}

        <button
          type="submit"
          disabled={busy || !valid}
          className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--accent-hover)] disabled:opacity-50"
        >
          {busy ? "Creating…" : "Create order"}
        </button>
      </div>

      <aside className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm lg:sticky lg:top-24" style={{ borderColor: "var(--border)" }}>
        <h3 className="font-serif text-lg font-semibold text-[var(--foreground)]">Summary</h3>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Subtotal</dt>
            <dd>{formatEtbFromMinor(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--muted)]">Delivery</dt>
            <dd>{formatEtbFromMinor(delivery)}</dd>
          </div>
          <div className="flex justify-between border-t pt-2 font-semibold" style={{ borderColor: "var(--border)" }}>
            <dt>Total</dt>
            <dd>{formatEtbFromMinor(total)}</dd>
          </div>
        </dl>
        {!valid ? <p className="mt-4 text-xs text-amber-800">Select products for every line.</p> : null}
      </aside>
    </form>
  );
}

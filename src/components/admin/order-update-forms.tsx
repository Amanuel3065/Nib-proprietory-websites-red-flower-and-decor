"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";

export function OrderUpdateForms({
  orderId,
  currentStatus,
  currentPaymentStatus,
  currentPaymentReference,
}: {
  orderId: string;
  currentStatus: string;
  currentPaymentStatus: string;
  currentPaymentReference: string | null;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [paymentStatus, setPaymentStatus] = useState(currentPaymentStatus);
  const [paymentReference, setPaymentReference] = useState(currentPaymentReference ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          paymentStatus,
          paymentReference: paymentReference.trim() || null,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setMessage(data.error ?? "Update failed");
        setBusy(false);
        return;
      }
      setMessage("Saved.");
      router.refresh();
    } catch {
      setMessage("Network error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={save}
      className="space-y-4 rounded-xl border bg-[var(--surface)] p-6 shadow-sm"
      style={{ borderColor: "var(--border)" }}
    >
      <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Fulfillment &amp; payment</h2>
      {message ? <p className="text-sm text-[var(--muted)]">{message}</p> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-[var(--foreground)]">
          Order status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
            style={{ borderColor: "var(--border)" }}
          >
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
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium text-[var(--foreground)]">
        Payment reference (optional)
        <input
          value={paymentReference}
          onChange={(e) => setPaymentReference(e.target.value)}
          placeholder="Txn id, receipt ref…"
          className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
          style={{ borderColor: "var(--border)" }}
        />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
      >
        {busy ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}

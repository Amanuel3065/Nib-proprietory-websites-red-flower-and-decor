import Link from "next/link";
import type { Order, OrderItem, Product } from "@prisma/client";
import { formatEtbFromMinor } from "@/lib/format";
import { formatDateTime, formatOrderStatus } from "@/lib/admin-display";

export type OrderWithItems = Order & {
  items: (OrderItem & { product: Product })[];
};

export function AdminOrdersTable({
  orders,
  variant = "default",
}: {
  orders: OrderWithItems[];
  variant?: "default" | "compact";
}) {
  if (orders.length === 0) {
    return (
      <p className="rounded-xl border px-4 py-8 text-center text-sm text-[var(--muted)]" style={{ borderColor: "var(--border)" }}>
        No orders match these filters.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-[var(--surface)] shadow-sm" style={{ borderColor: "var(--border)" }}>
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b text-xs uppercase tracking-wide text-[var(--muted)]" style={{ borderColor: "var(--border)" }}>
            <th className="px-4 py-3">When</th>
            <th className="px-4 py-3">Customer</th>
            {variant === "default" ? <th className="px-4 py-3">Phone</th> : null}
            <th className="px-4 py-3">Items</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right"> </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b hover:bg-[var(--chip)]/60" style={{ borderColor: "var(--border)" }}>
              <td className="whitespace-nowrap px-4 py-3 text-[var(--muted)]">{formatDateTime(o.createdAt)}</td>
              <td className="max-w-[180px] px-4 py-3 font-medium text-[var(--foreground)]">
                <span className="line-clamp-2">{o.customerName}</span>
              </td>
              {variant === "default" ? (
                <td className="whitespace-nowrap px-4 py-3 text-[var(--foreground)]">{o.phone}</td>
              ) : null}
              <td className="px-4 py-3 text-[var(--muted)]">{o.items.length}</td>
              <td className="whitespace-nowrap px-4 py-3 font-medium text-[var(--foreground)]">
                {formatEtbFromMinor(o.totalCents)}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <span className="inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium" style={{ borderColor: "var(--border)" }}>
                  {formatOrderStatus(o.status)}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/admin/orders/${o.id}`}
                  className="font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

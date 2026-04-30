import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderUpdateForms } from "@/components/admin/order-update-forms";
import { formatDateTime, formatOrderStatus } from "@/lib/admin-display";
import { formatEtbFromMinor } from "@/lib/format";
import { arrangementLineSummary } from "@/lib/packaging";
import { prisma } from "@/lib/db";

export default async function AdminOrderDetailPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } } },
  });

  if (!order) notFound();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/orders" className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
            ← Orders
          </Link>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--foreground)]">
            Order {order.id.slice(0, 8).toUpperCase()}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{formatDateTime(order.createdAt)}</p>
        </div>
        <span className="inline-flex rounded-full border px-3 py-1 text-sm font-medium" style={{ borderColor: "var(--border)" }}>
          {formatOrderStatus(order.status)}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Customer</h2>
            <dl className="mt-4 grid gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Name</dt>
                <dd className="font-medium text-[var(--foreground)]">{order.customerName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Phone</dt>
                <dd className="font-medium text-[var(--foreground)]">{order.phone}</dd>
              </div>
              {order.email ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--muted)]">Email</dt>
                  <dd className="font-medium text-[var(--foreground)]">{order.email}</dd>
                </div>
              ) : null}
              <div className="flex flex-col gap-1">
                <dt className="text-[var(--muted)]">Address</dt>
                <dd className="text-[var(--foreground)]">{order.address}</dd>
              </div>
              {order.notes ? (
                <div className="flex flex-col gap-1">
                  <dt className="text-[var(--muted)]">Notes</dt>
                  <dd className="text-[var(--foreground)]">{order.notes}</dd>
                </div>
              ) : null}
              {order.personalMessage ? (
                <div className="flex flex-col gap-1">
                  <dt className="text-[var(--muted)]">Card message</dt>
                  <dd className="text-[var(--foreground)]">{order.personalMessage}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Items</h2>
            <ul className="mt-4 divide-y" style={{ borderColor: "var(--border)" }}>
              {order.items.map((it) => {
                const line = arrangementLineSummary(it.unitPriceCents, it.product.priceCents, it.quantity);
                return (
                  <li key={it.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                    <span className="font-medium text-[var(--foreground)]">{it.product.name}</span>
                    <span className="text-[var(--muted)]">{line}</span>
                    <span className="font-medium text-[var(--foreground)]">{formatEtbFromMinor(it.unitPriceCents * it.quantity)}</span>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-4 space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border)" }}>
              <div className="flex justify-between">
                <dt className="text-[var(--muted)]">Subtotal</dt>
                <dd>{formatEtbFromMinor(order.subtotalCents)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--muted)]">Delivery</dt>
                <dd>{formatEtbFromMinor(order.deliveryFeeCents)}</dd>
              </div>
              <div className="flex justify-between font-semibold text-[var(--foreground)]">
                <dt>Total</dt>
                <dd>{formatEtbFromMinor(order.totalCents)}</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">Payment</h2>
            <dl className="mt-4 grid gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Method</dt>
                <dd className="font-medium">{order.paymentMethod}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Status</dt>
                <dd className="font-medium">{order.paymentStatus.replace(/_/g, " ")}</dd>
              </div>
              {order.paymentNote ? (
                <div className="flex flex-col gap-1">
                  <dt className="text-[var(--muted)]">UPI / note</dt>
                  <dd>{order.paymentNote}</dd>
                </div>
              ) : null}
              {order.paymentReference ? (
                <div className="flex flex-col gap-1">
                  <dt className="text-[var(--muted)]">Reference</dt>
                  <dd>{order.paymentReference}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <OrderUpdateForms
            orderId={order.id}
            currentStatus={order.status}
            currentPaymentStatus={order.paymentStatus}
            currentPaymentReference={order.paymentReference}
          />
        </div>
      </div>
    </div>
  );
}

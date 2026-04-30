import Link from "next/link";
import { AdminOrdersTable } from "@/components/admin/admin-orders-table";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ORDER_STATUSES } from "@/lib/constants";
import { formatEtbFromMinor } from "@/lib/format";
import { getAdminStatsSummary, listAdminOrders } from "@/lib/admin-queries";

function pickString(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const from = pickString(sp.from);
  const to = pickString(sp.to);
  const status = pickString(sp.status);
  const page = Math.max(1, Number(pickString(sp.page) ?? "1") || 1);

  let summary: Awaited<ReturnType<typeof getAdminStatsSummary>>;
  let ordersBlock: Awaited<ReturnType<typeof listAdminOrders>>;
  let loadError: string | null = null;

  try {
    summary = await getAdminStatsSummary({ from, to, status });
    ordersBlock = await listAdminOrders({ page, pageSize: 10, from, to, status });
  } catch (e) {
    const code = e instanceof Error ? e.message : "";
    loadError =
      code === "INVALID_FROM"
        ? "Invalid start date."
        : code === "INVALID_TO"
          ? "Invalid end date."
          : code === "INVALID_STATUS"
            ? "Invalid status."
            : "Could not load dashboard.";
    summary = {
      orderCount: 0,
      revenueCents: 0,
      itemsSold: 0,
      averageOrderValueCents: 0,
      cancelledOrdersInPeriod: 0,
    };
    ordersBlock = {
      orders: [],
      pagination: { page: 1, pageSize: 10, total: 0, totalPages: 1 },
    };
  }

  const filterQuery = {
    from,
    to,
    status,
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[var(--foreground)]">Dashboard</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Revenue excludes cancelled orders unless you filter by status.
          </p>
        </div>
        <Link
          href="/admin/orders/new"
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-hover)]"
        >
          New manual order
        </Link>
      </div>

      <form
        method="GET"
        action="/admin/dashboard"
        className="flex flex-wrap items-end gap-3 rounded-xl border bg-[var(--surface)] p-4 shadow-sm"
        style={{ borderColor: "var(--border)" }}
      >
        <label className="text-sm font-medium text-[var(--foreground)]">
          From
          <input
            type="date"
            name="from"
            defaultValue={from ?? ""}
            className="mt-1 block rounded-lg border bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)]">
          To
          <input
            type="date"
            name="to"
            defaultValue={to ?? ""}
            className="mt-1 block rounded-lg border bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)]">
          Status
          <select
            name="status"
            defaultValue={status ?? ""}
            className="mt-1 block min-w-[180px] rounded-lg border bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
            style={{ borderColor: "var(--border)" }}
          >
            <option value="">All (excl. cancelled in totals)</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          Apply
        </button>
        <Link
          href="/admin/dashboard"
          className="rounded-lg border px-4 py-2 text-sm font-medium text-[var(--muted)] hover:bg-[var(--chip)]"
          style={{ borderColor: "var(--border)" }}
        >
          Reset
        </Link>
      </form>

      {loadError ? (
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-950">{loadError}</p>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Revenue (period)" value={formatEtbFromMinor(summary.revenueCents)} />
        <StatCard label="Orders" value={String(summary.orderCount)} hint="matching filters" />
        <StatCard label="Items sold (qty)" value={String(summary.itemsSold)} />
        <StatCard
          label="Avg. order value"
          value={formatEtbFromMinor(summary.averageOrderValueCents)}
          hint={
            summary.cancelledOrdersInPeriod > 0 && !status
              ? `${summary.cancelledOrdersInPeriod} cancelled in range (excluded from revenue)`
              : undefined
          }
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-semibold text-[var(--foreground)]">Orders in this view</h2>
          <Link href="/admin/orders" className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
            Full orders list →
          </Link>
        </div>
        <AdminOrdersTable orders={ordersBlock.orders} variant="compact" />
        <AdminPagination
          basePath="/admin/dashboard"
          page={ordersBlock.pagination.page}
          totalPages={ordersBlock.pagination.totalPages}
          query={{
            ...filterQuery,
          }}
        />
      </section>
    </div>
  );
}

function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border bg-[var(--surface)] p-5 shadow-sm" style={{ borderColor: "var(--border)" }}>
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">{label}</p>
      <p className="mt-2 font-serif text-2xl font-semibold text-[var(--foreground)]">{value}</p>
      {hint ? <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p> : null}
    </div>
  );
}

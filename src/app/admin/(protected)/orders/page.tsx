import Link from "next/link";
import { AdminOrdersTable } from "@/components/admin/admin-orders-table";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ORDER_STATUSES } from "@/lib/constants";
import { listAdminOrders } from "@/lib/admin-queries";

function pickString(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const from = pickString(sp.from);
  const to = pickString(sp.to);
  const status = pickString(sp.status);
  const q = pickString(sp.q);
  const page = Math.max(1, Number(pickString(sp.page) ?? "1") || 1);
  const pageSize = Math.min(100, Math.max(5, Number(pickString(sp.pageSize) ?? "20") || 20));

  let ordersBlock: Awaited<ReturnType<typeof listAdminOrders>>;
  let loadError: string | null = null;

  try {
    ordersBlock = await listAdminOrders({ page, pageSize, from, to, status, q });
  } catch (e) {
    const code = e instanceof Error ? e.message : "";
    loadError =
      code === "INVALID_FROM"
        ? "Invalid start date."
        : code === "INVALID_TO"
          ? "Invalid end date."
          : code === "INVALID_STATUS"
            ? "Invalid status."
            : "Could not load orders.";
    ordersBlock = {
      orders: [],
      pagination: { page: 1, pageSize, total: 0, totalPages: 1 },
    };
  }

  const filterQuery = { from, to, status, q, pageSize: String(pageSize) };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[var(--foreground)]">Orders</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">Search by name, phone, or order id.</p>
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
        action="/admin/orders"
        className="flex flex-wrap items-end gap-3 rounded-xl border bg-[var(--surface)] p-4 shadow-sm"
        style={{ borderColor: "var(--border)" }}
      >
        <label className="text-sm font-medium text-[var(--foreground)]">
          Search
          <input
            type="search"
            name="q"
            placeholder="Name, phone, order id…"
            defaultValue={q ?? ""}
            className="mt-1 block min-w-[200px] rounded-lg border bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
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
            <option value="">Any status</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-[var(--foreground)]">
          Per page
          <select
            name="pageSize"
            defaultValue={String(pageSize)}
            className="mt-1 block rounded-lg border bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
            style={{ borderColor: "var(--border)" }}
          >
            {[10, 20, 50, 100].map((n) => (
              <option key={n} value={String(n)}>
                {n}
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
          href="/admin/orders"
          className="rounded-lg border px-4 py-2 text-sm font-medium text-[var(--muted)] hover:bg-[var(--chip)]"
          style={{ borderColor: "var(--border)" }}
        >
          Reset
        </Link>
      </form>

      {loadError ? (
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-950">{loadError}</p>
      ) : null}

      <p className="text-sm text-[var(--muted)]">
        Showing {ordersBlock.orders.length} of {ordersBlock.pagination.total} orders.
      </p>

      <AdminOrdersTable orders={ordersBlock.orders} variant="default" />
      <AdminPagination
        basePath="/admin/orders"
        page={ordersBlock.pagination.page}
        totalPages={ordersBlock.pagination.totalPages}
        query={filterQuery}
      />
    </div>
  );
}

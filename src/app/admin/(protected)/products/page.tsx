import Link from "next/link";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { formatEtbFromMinor } from "@/lib/format";
import { prisma } from "@/lib/db";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[var(--foreground)]">Products</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">Slug appears in URLs; base price is one Petite arrangement (Grand = 2× on the storefront).</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--accent-hover)]"
        >
          Add product
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-[var(--surface)] shadow-sm" style={{ borderColor: "var(--border)" }}>
        <table className="min-w-full text-left text-sm">
          <thead className="border-b text-xs uppercase tracking-wide text-[var(--muted)]" style={{ borderColor: "var(--border)" }}>
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b" style={{ borderColor: "var(--border)" }}>
                <td className="px-4 py-3 font-medium text-[var(--foreground)]">{p.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--muted)]">{p.slug}</td>
                <td className="whitespace-nowrap px-4 py-3">{formatEtbFromMinor(p.priceCents)}</td>
                <td className="px-4 py-3">{p.active ? "Yes" : "No"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex flex-wrap justify-end gap-4">
                    <Link href={`/admin/products/${p.id}/edit`} className="font-medium text-[var(--accent-strong)] hover:underline">
                      Edit
                    </Link>
                    <DeleteProductButton productId={p.id} label={p.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

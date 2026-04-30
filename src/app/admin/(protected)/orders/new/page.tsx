import Link from "next/link";
import { ManualOrderForm } from "@/components/admin/manual-order-form";
import { prisma } from "@/lib/db";

export default async function AdminNewOrderPage() {
  const products = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/orders" className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
          ← Orders
        </Link>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--foreground)]">Manual order</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Create an order placed in person or by phone. Notifications use the same pipeline as website orders.</p>
      </div>
      <ManualOrderForm products={products} />
    </div>
  );
}

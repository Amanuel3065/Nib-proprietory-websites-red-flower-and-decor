import Link from "next/link";
import { ProductEditor } from "@/components/admin/product-editor";

export default function AdminNewProductPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/products" className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
          ← Products
        </Link>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--foreground)]">New product</h1>
      </div>
      <ProductEditor mode="create" />
    </div>
  );
}

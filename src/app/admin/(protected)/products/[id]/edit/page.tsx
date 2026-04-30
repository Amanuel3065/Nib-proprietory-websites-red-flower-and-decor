import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductEditor } from "@/components/admin/product-editor";
import { prisma } from "@/lib/db";

export default async function AdminEditProductPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/products" className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline">
          ← Products
        </Link>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--foreground)]">Edit {product.name}</h1>
      </div>
      <ProductEditor mode="edit" product={product} />
    </div>
  );
}

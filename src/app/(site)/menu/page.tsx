import type { Product } from "@prisma/client";
import { MenuView } from "@/components/menu-view";
import { prisma } from "@/lib/db";

export default async function MenuPage() {
  let products: Product[] = [];
  try {
    products = await prisma.product.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
  } catch (e) {
    console.error("[menu] products query failed — check PRISMA_DATABASE_URL / POSTGRES_URL on the server:", e);
  }

  return <MenuView products={products} />;
}

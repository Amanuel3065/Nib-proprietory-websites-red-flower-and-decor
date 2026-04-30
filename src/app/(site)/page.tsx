import type { Product } from "@prisma/client";
import { HomeContent } from "@/components/home-content";
import { getPublicContactUi } from "@/lib/contact-public";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  let topSellerProducts: Product[] = [];
  try {
    /** Load active products without `where: { featured: true }` so a stale Prisma client (before
     * `prisma generate` / migration) never throws PrismaClientValidationError on unknown fields. */
    const candidates = await prisma.product.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      take: 64,
    });

    const featured = candidates.filter((p) => p.featured);
    topSellerProducts = featured.length > 0 ? featured.slice(0, 8) : candidates.slice(0, 4);
  } catch (e) {
    console.error("[home] products query failed — check PRISMA_DATABASE_URL / POSTGRES_URL on the server:", e);
  }

  const contact = await getPublicContactUi();

  return <HomeContent topSellerProducts={topSellerProducts} contact={contact} />;
}

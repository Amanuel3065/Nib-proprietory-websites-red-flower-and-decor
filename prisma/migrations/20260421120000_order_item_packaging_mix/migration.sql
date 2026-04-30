-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "packaging" TEXT NOT NULL DEFAULT 'standard';
ALTER TABLE "OrderItem" ADD COLUMN     "partnerProductId" TEXT;

-- Backfill: legacy rows with Nova unit price
UPDATE "OrderItem" AS o
SET "packaging" = 'nova'
FROM "Product" AS p
WHERE o."productId" = p.id
  AND o."unitPriceCents" = 2 * p."priceCents";

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_partnerProductId_fkey" FOREIGN KEY ("partnerProductId") REFERENCES "Product"("id") ON DELETE SET NULL ON UPDATE CASCADE;

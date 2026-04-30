ALTER TABLE "OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_partnerProductId_fkey";

ALTER TABLE "OrderItem" DROP COLUMN IF EXISTS "partnerProductId";
ALTER TABLE "OrderItem" DROP COLUMN IF EXISTS "packaging";

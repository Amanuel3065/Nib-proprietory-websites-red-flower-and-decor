import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export type AdminCountResult =
  | { ok: true; count: number }
  | { ok: false; code: "admin_table_missing" };

/**
 * Count admin users, or detect when the AdminUser migration has not been applied (P2021).
 */
export async function getAdminUserCount(): Promise<AdminCountResult> {
  try {
    const count = await prisma.adminUser.count();
    return { ok: true, count };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2021") {
      return { ok: false, code: "admin_table_missing" };
    }
    throw e;
  }
}

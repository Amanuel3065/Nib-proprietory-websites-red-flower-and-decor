import { redirect } from "next/navigation";
import { clearAdminSession, getAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/db";

export async function requireAdmin(): Promise<void> {
  const session = await getAdminSession();
  if (!session.ok) redirect("/admin/login");

  const admin = await prisma.adminUser.findUnique({
    where: { id: session.adminUserId },
    select: { id: true },
  });

  if (!admin) {
    await clearAdminSession();
    redirect("/admin/login");
  }
}

import { redirect } from "next/navigation";
import { getAdminUserCount } from "@/lib/admin-db-status";
import { getAdminSession } from "@/lib/admin-session";

export default async function AdminIndexPage() {
  const session = await getAdminSession();
  if (session.ok) redirect("/admin/dashboard");

  const adminCountResult = await getAdminUserCount();
  if (!adminCountResult.ok) redirect("/admin/migrate-required");

  redirect("/admin/login");
}

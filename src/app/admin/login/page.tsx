import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getAdminUserCount } from "@/lib/admin-db-status";
import { getAdminSession } from "@/lib/admin-session";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session.ok) redirect("/admin/dashboard");

  const adminCountResult = await getAdminUserCount();
  if (!adminCountResult.ok) redirect("/admin/migrate-required");

  const noAdminYet = adminCountResult.count === 0;

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-4 py-16">
      <div className="mx-auto w-full max-w-sm space-y-4">
        {noAdminYet ? (
          <div
            className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-950 dark:text-amber-100"
            role="status"
          >
            <p className="font-medium">Administrator sign-in isn’t available yet.</p>
            <p className="mt-2 text-amber-900/90 dark:text-amber-50/90">
              Initial setup for this site hasn’t been completed.
            </p>
          </div>
        ) : null}
        <AdminLoginForm />
      </div>
    </div>
  );
}

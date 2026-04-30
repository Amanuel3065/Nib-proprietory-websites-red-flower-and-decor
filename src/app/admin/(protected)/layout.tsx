import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { requireAdmin } from "@/lib/require-admin";

const navLink =
  "rounded-md px-2 py-1 text-sm font-medium text-[var(--muted)] hover:bg-[var(--chip)] hover:text-[var(--foreground)]";

export default async function AdminProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAdmin();

  return (
    <div className="min-h-full">
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "color-mix(in srgb, var(--background) 92%, transparent)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
          <Link href="/admin/dashboard" className="font-serif text-lg font-semibold text-[var(--foreground)]">
            Velvet Bloom Admin
          </Link>
          <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
            <Link href="/admin/dashboard" className={navLink}>
              Dashboard
            </Link>
            <Link href="/admin/orders" className={navLink}>
              Orders
            </Link>
            <Link href="/admin/products" className={navLink}>
              Products
            </Link>
            <Link href="/admin/settings" className={navLink}>
              Site &amp; social
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/"
              className="text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline"
            >
              View site
            </Link>
            <AdminLogoutButton />
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-8">{children}</div>
    </div>
  );
}

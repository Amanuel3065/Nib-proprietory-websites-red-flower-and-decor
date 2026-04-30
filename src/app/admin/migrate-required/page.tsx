import Link from "next/link";

export default function AdminMigrateRequiredPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-serif text-2xl font-semibold text-[var(--foreground)]">Sign-in unavailable</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        This page isn’t ready yet. Please try again in a few minutes.
      </p>
      <Link
        href="/admin"
        className="mt-8 inline-block text-sm font-medium text-[var(--accent-strong)] underline-offset-4 hover:underline"
      >
        Try again
      </Link>
    </div>
  );
}

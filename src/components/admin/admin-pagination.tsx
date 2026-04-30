import Link from "next/link";

export function AdminPagination({
  basePath,
  page,
  totalPages,
  query,
}: {
  basePath: string;
  page: number;
  totalPages: number;
  query: Record<string, string | undefined>;
}) {
  const href = (p: number) => {
    const u = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== "") u.set(k, v);
    });
    u.set("page", String(p));
    const s = u.toString();
    return s ? `${basePath}?${s}` : basePath;
  };

  if (totalPages <= 1) return null;

  return (
    <nav className="flex flex-wrap items-center justify-center gap-2 text-sm" aria-label="Pagination">
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          className="rounded-lg border px-3 py-1.5 font-medium hover:bg-[var(--chip)]"
          style={{ borderColor: "var(--border)", color: "var(--accent-strong)" }}
        >
          Previous
        </Link>
      ) : (
        <span className="rounded-lg border px-3 py-1.5 opacity-40" style={{ borderColor: "var(--border)" }}>
          Previous
        </span>
      )}
      <span className="text-[var(--muted)]">
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          className="rounded-lg border px-3 py-1.5 font-medium hover:bg-[var(--chip)]"
          style={{ borderColor: "var(--border)", color: "var(--accent-strong)" }}
        >
          Next
        </Link>
      ) : (
        <span className="rounded-lg border px-3 py-1.5 opacity-40" style={{ borderColor: "var(--border)" }}>
          Next
        </span>
      )}
    </nav>
  );
}

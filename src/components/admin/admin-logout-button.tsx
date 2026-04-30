"use client";

export function AdminLogoutButton() {
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <button
      type="button"
      onClick={() => void logout()}
      className="rounded-lg border px-3 py-1.5 text-sm font-medium transition hover:bg-[var(--chip)]"
      style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
    >
      Log out
    </button>
  );
}

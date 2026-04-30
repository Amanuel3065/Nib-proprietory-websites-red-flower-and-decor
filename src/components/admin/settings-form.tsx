"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CONTACT_PHONE_KEY } from "@/lib/contact-public";

type Row =
  | { key: string; label: string; hint?: string; input: "url" }
  | { key: string; label: string; hint?: string; input: "tel" };

const ROWS: Row[] = [
  {
    key: CONTACT_PHONE_KEY,
    label: "Phone number",
    hint: "Shown in the footer and hero (tap-to-call). Include country code (e.g. +251 …).",
    input: "tel",
  },
  { key: "social_instagram", label: "Instagram URL", hint: "Full profile URL, or leave blank for placeholder.", input: "url" },
  { key: "social_tiktok", label: "TikTok URL", input: "url" },
  { key: "social_telegram", label: "Telegram URL", input: "url" },
  { key: "social_facebook", label: "Facebook URL", input: "url" },
  { key: "social_x", label: "X (Twitter) URL", input: "url" },
];

export function SettingsForm({
  initialValues,
}: {
  initialValues: Record<string, string>;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() => {
    const o: Record<string, string> = {};
    for (const r of ROWS) o[r.key] = initialValues[r.key] ?? "";
    return o;
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: values }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setMessage(data.error ?? "Could not save");
        setBusy(false);
        return;
      }
      setMessage("Saved.");
      router.refresh();
    } catch {
      setMessage("Network error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
      <p className="text-sm text-[var(--muted)]">
        Phone and links appear on the home page and in the footer.
      </p>
      {ROWS.map((r) => (
        <label key={r.key} className="block text-sm font-medium text-[var(--foreground)]">
          {r.label}
          <input
            type="text"
            inputMode={r.input === "tel" ? "tel" : "url"}
            autoComplete={r.input === "tel" ? "tel" : "off"}
            value={values[r.key]}
            onChange={(e) => setValues((prev) => ({ ...prev, [r.key]: e.target.value }))}
            placeholder={r.input === "tel" ? "+251 …" : "https://…"}
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2 font-mono text-sm"
            style={{ borderColor: "var(--border)" }}
          />
          {r.hint ? <span className="mt-1 block text-xs font-normal text-[var(--muted)]">{r.hint}</span> : null}
        </label>
      ))}
      {message ? <p className="text-sm text-[var(--muted)]">{message}</p> : null}
      <button
        type="submit"
        disabled={busy}
        className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
      >
        {busy ? "Saving…" : "Save"}
      </button>
    </form>
  );
}

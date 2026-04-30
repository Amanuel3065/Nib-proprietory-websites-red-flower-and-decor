"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@prisma/client";

function minorToInputEtb(minor: number): string {
  return (minor / 100).toLocaleString(undefined, {
    minimumFractionDigits: minor % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function parseEtbToMinor(s: string): number | null {
  const n = Number.parseFloat(s.replace(/,/g, ""));
  if (Number.isNaN(n) || n < 0) return null;
  return Math.round(n * 100);
}

export function ProductEditor({
  mode,
  product,
}: {
  mode: "create" | "edit";
  product?: Product;
}) {
  const router = useRouter();
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [priceEtb, setPriceEtb] = useState(product ? minorToInputEtb(product.priceCents) : "");
  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? "");
  const [active, setActive] = useState(product?.active ?? true);
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [sortOrder, setSortOrder] = useState(String(product?.sortOrder ?? 0));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const priceCents = parseEtbToMinor(priceEtb);
    if (priceCents === null) {
      setError("Enter a valid price.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const body = {
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim() || null,
        priceCents,
        imageUrl: imageUrl.trim() || null,
        active,
        featured,
        sortOrder: Number.parseInt(sortOrder, 10) || 0,
      };

      const url = mode === "create" ? "/api/admin/products" : `/api/admin/products/${product!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; product?: Product };
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not save");
        setBusy(false);
        return;
      }
      if (mode === "create" && data.product?.id) {
        router.push(`/admin/products/${data.product.id}/edit`);
      } else {
        router.refresh();
      }
      setBusy(false);
    } catch {
      setError("Network error");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-[var(--surface)] p-6 shadow-sm" style={{ borderColor: "var(--border)" }}>
      <h2 className="sr-only">{mode === "create" ? "New product" : "Edit product"}</h2>
      {error ? <p className="rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-900">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
          Name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
          Slug
          <input
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="white-chocolate-chip"
            pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2 font-mono text-sm"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)]">
          Price (ETB, petite arrangement)
          <input
            required
            value={priceEtb}
            onChange={(e) => setPriceEtb(e.target.value)}
            placeholder="850"
            inputMode="decimal"
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)]">
          Sort order
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="text-sm font-medium text-[var(--foreground)] sm:col-span-2">
          Image URL
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="/brown-chocolate-chip.png"
            className="mt-1 w-full rounded-lg border bg-[var(--background)] px-3 py-2 font-mono text-sm"
            style={{ borderColor: "var(--border)" }}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-[var(--foreground)]">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          Active on menu
        </label>
        <label className="flex items-center gap-2 text-sm text-[var(--foreground)]">
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
          Featured
        </label>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
      >
        {busy ? "Saving…" : mode === "create" ? "Create product" : "Save changes"}
      </button>
    </form>
  );
}

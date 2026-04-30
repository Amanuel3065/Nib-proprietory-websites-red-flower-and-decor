"use client";

import type { Product } from "@prisma/client";
import { ProductCard } from "@/components/product-card";
import { useLanguage } from "@/context/language-context";

export function MenuView({ products }: { products: Product[] }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto min-w-0 max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-balance font-serif text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          {t("menu.title")}
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          {t("menu.hint")}
          <span className="font-medium text-[var(--foreground)]">{t("menu.hintBold")}</span>
          {t("menu.hintRest")}
        </p>
      </div>
      {products.length === 0 ? (
        <p
          className="rounded-2xl border bg-[var(--surface)] p-8 text-[var(--muted)]"
          style={{ borderColor: "var(--border)" }}
        >
          {t("menu.empty")}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

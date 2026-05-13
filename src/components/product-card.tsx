"use client";

import Image from "next/image";
import type { Product } from "@prisma/client";
import { motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { formatEtbFromMinor } from "@/lib/format";
import { arrangementHeroSrc } from "@/lib/arrangement-media";
import { unitPriceForPackaging } from "@/lib/packaging";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  function addPackaging(kind: "standard" | "nova") {
    addItem({
      productId: product.id,
      packaging: kind,
      name: product.name,
      priceCents: unitPriceForPackaging(product.priceCents, kind),
    });
  }

  const heroSrc = arrangementHeroSrc(product.slug, product.imageUrl);

  return (
    <motion.article
      className="group flex flex-col overflow-hidden rounded-2xl border bg-[var(--surface)] shadow-sm transition-shadow hover:shadow-md"
      style={{ borderColor: "var(--border)" }}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      whileHover={reduce ? undefined : { y: -2 }}
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{
          background: heroSrc
            ? "linear-gradient(180deg, rgb(248 245 247), rgb(228 218 224))"
            : "linear-gradient(135deg, var(--accent-soft), var(--cream))",
        }}
      >
        {heroSrc ? (
          <Image src={heroSrc} alt={product.name} fill className="object-cover" sizes="(max-width: 640px) 100vw, 360px" />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center font-serif text-lg font-semibold text-[var(--accent-strong)]/45">
            {product.name}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h2 className="font-serif text-lg font-semibold text-[var(--foreground)]">{product.name}</h2>
          {product.description ? (
            <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">{product.description}</p>
          ) : null}
        </div>
        <div className="mt-auto flex flex-col gap-3 pt-2">
          <div className="space-y-1 text-sm tabular-nums">
            <p className="font-semibold text-[var(--foreground)]">
              {formatEtbFromMinor(product.priceCents)}{" "}
              <span className="font-normal text-[var(--muted)]">{t("product.standardDesc")}</span>
            </p>
            <p className="font-semibold text-[var(--foreground)]">
              {formatEtbFromMinor(unitPriceForPackaging(product.priceCents, "nova"))}{" "}
              <span className="font-normal text-[var(--muted)]">{t("product.novaDesc")}</span>
            </p>
          </div>
          <div className="flex flex-col gap-2 pt-1 min-[380px]:flex-row min-[380px]:flex-wrap">
            <motion.button
              type="button"
              onClick={() => addPackaging("standard")}
              className="min-h-12 flex-1 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 sm:min-h-0"
              style={{ backgroundColor: "var(--accent)" }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              {t("product.addStandard")}
            </motion.button>
            <motion.button
              type="button"
              onClick={() => addPackaging("nova")}
              className="min-h-12 flex-1 rounded-full border bg-[var(--surface-2)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] shadow-sm transition hover:bg-[var(--chip)] sm:min-h-0"
              style={{ borderColor: "var(--border)" }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              {t("product.addNova")}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

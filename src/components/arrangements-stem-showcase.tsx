"use client";

import Image from "next/image";
import type { Product } from "@prisma/client";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { formatEtbFromMinor } from "@/lib/format";
import { unitPriceForPackaging } from "@/lib/packaging";

const BLOOM_SRC = "/velvet-noir.png";

const SPRING = { stiffness: 60, damping: 22, mass: 0.55 };
const SPRING_FAST = { stiffness: 260, damping: 28 };

// ─── Single arrangement row ───────────────────────────────────────────────────
function ArrangementRow({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const isEven = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 0.9", "center 0.6"],
  });
  const progress = useSpring(scrollYProgress, SPRING);

  // Flower side: blooms in from below + scale
  const flowerY = useTransform(progress, [0, 1], reduce ? [0, 0] : [80, 0]);
  const flowerScale = useTransform(progress, [0, 1], reduce ? [1, 1] : [0.72, 1]);
  const flowerOpacity = useTransform(progress, [0, 0.15, 1], reduce ? [1, 1, 1] : [0, 1, 1]);
  const flowerRotate = useTransform(progress, [0, 1], reduce ? [0, 0] : [isEven ? -6 : 6, 0]);

  // Text side: fades in from the opposite direction
  const textX = useTransform(progress, [0, 1], reduce ? [0, 0] : [isEven ? 40 : -40, 0]);
  const textOpacity = useTransform(progress, [0.2, 0.7], reduce ? [1, 1] : [0, 1]);

  function addPackaging(kind: "standard" | "nova") {
    addItem({
      productId: product.id,
      packaging: kind,
      name: product.name,
      priceCents: unitPriceForPackaging(product.priceCents, kind),
    });
  }

  const flowerCol = (
    <motion.div
      className="flex items-center justify-center py-6 sm:py-0"
      style={{ y: flowerY, scale: flowerScale, opacity: flowerOpacity, rotate: flowerRotate }}
    >
      <motion.div
        className="relative h-[min(72vw,26rem)] w-[min(72vw,26rem)]"
        whileHover={reduce ? undefined : { scale: 1.04, rotate: isEven ? 2 : -2 }}
        transition={SPRING_FAST}
      >
        <Image
          src={BLOOM_SRC}
          alt={product.name}
          fill
          className="object-contain drop-shadow-[0_24px_48px_rgba(20,5,12,0.22)]"
          sizes="(max-width: 640px) 72vw, 26rem"
          priority={index === 0}
        />
      </motion.div>
    </motion.div>
  );

  const textCol = (
    <motion.div
      className={`flex flex-col justify-center gap-5 px-2 py-4 sm:px-0 sm:py-0
        ${isEven ? "sm:pl-10 lg:pl-16" : "sm:pr-10 lg:pr-16"}
        ${isEven ? "items-start text-left" : "items-end text-right sm:items-start sm:text-left"}`}
      style={{ x: textX, opacity: textOpacity }}
    >
      {/* Index label */}
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]/60">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <h3 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-3 max-w-sm text-base leading-relaxed text-[var(--muted)]">
            {product.description}
          </p>
        )}
      </div>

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

      <div className="flex flex-wrap gap-3">
        <motion.button
          type="button"
          onClick={() => addPackaging("standard")}
          className="rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
          style={{ backgroundColor: "var(--accent)" }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          whileHover={reduce ? undefined : { scale: 1.03 }}
          transition={SPRING_FAST}
        >
          {t("product.addStandard")}
        </motion.button>
        <motion.button
          type="button"
          onClick={() => addPackaging("nova")}
          className="rounded-full border bg-[var(--surface-2)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] shadow-sm transition hover:bg-[var(--chip)]"
          style={{ borderColor: "var(--border)" }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          whileHover={reduce ? undefined : { scale: 1.03 }}
          transition={SPRING_FAST}
        >
          {t("product.addNova")}
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <motion.article
      ref={rowRef}
      className="grid min-h-[min(86svh,700px)] grid-cols-1 items-center gap-2 sm:min-h-[min(80svh,640px)] sm:grid-cols-2 sm:gap-8"
    >
      {isEven ? (
        <>
          {flowerCol}
          {textCol}
        </>
      ) : (
        <>
          {/* On mobile stack flower first; on desktop text is left, flower right */}
          <div className="order-2 sm:order-1">{textCol}</div>
          <div className="order-1 sm:order-2">{flowerCol}</div>
        </>
      )}
    </motion.article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export function ArrangementsStemShowcase({ products }: { products: Product[] }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  if (products.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-b bg-[var(--surface)]" style={{ borderColor: "var(--border)" }}>
      {/* Soft background wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_40%,rgba(255,242,247,0.85),transparent)]" />

      {/* Floating petal accents — purely decorative blobs */}
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -right-24 top-32 h-64 w-64 rounded-full opacity-[0.07]"
            style={{ background: "var(--accent)" }}
            animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -left-16 bottom-40 h-48 w-48 rounded-full opacity-[0.06]"
            style={{ background: "var(--accent)" }}
            animate={{ y: [0, 14, 0], rotate: [0, -6, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </>
      )}

      <div className="relative z-[1] mx-auto w-full max-w-screen-xl px-4 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:px-12">
        {/* Header */}
        <motion.div
          className="mb-14 flex flex-col gap-3 sm:mb-20 sm:flex-row sm:items-end sm:justify-between"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              {t("home.topSellersTitle")}
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t("home.topSellersSubtitle")}
            </h2>
          </div>
          <Link
            href="/menu"
            className="shrink-0 text-sm font-semibold text-[var(--accent-strong)] underline-offset-4 hover:underline"
          >
            {t("home.viewFullMenu")} →
          </Link>
        </motion.div>

        {/* Arrangement rows */}
        <div className="flex flex-col divide-y" style={{ "--tw-divide-opacity": "0.06" } as React.CSSProperties}>
          {products.map((product, i) => (
            <ArrangementRow key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

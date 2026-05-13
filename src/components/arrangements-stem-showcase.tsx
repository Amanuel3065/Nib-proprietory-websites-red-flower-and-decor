"use client";

import Image from "next/image";
import type { Product } from "@prisma/client";
import Link from "next/link";
import { useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { formatEtbFromMinor } from "@/lib/format";
import { arrangementHeroSrcOrDefault } from "@/lib/arrangement-media";
import { unitPriceForPackaging } from "@/lib/packaging";

// Springs
const SP_SCROLL  = { stiffness: 52, damping: 20, mass: 0.65 };
const SP_CURSOR  = { stiffness: 36, damping: 20 };
const SP_TILT    = { stiffness: 200, damping: 24 };
const SP_FAST    = { stiffness: 300, damping: 30 };

// ─── Floating petal ───────────────────────────────────────────────────────────
const PETALS = [
  { top: "7%",  left: "3%",    size: 46, depth: 2.8, delay: 0,   rot: 14  },
  { top: "19%", right: "5%",   size: 30, depth: 1.9, delay: 1.3, rot: -26 },
  { top: "40%", left: "1.5%",  size: 38, depth: 3.1, delay: 0.6, rot: 42  },
  { top: "58%", right: "3.5%", size: 24, depth: 1.7, delay: 2.0, rot: -14 },
  { top: "74%", left: "6%",    size: 34, depth: 2.5, delay: 1.7, rot: 58  },
  { top: "88%", right: "8%",   size: 22, depth: 1.4, delay: 0.9, rot: -40 },
] as const;

type MV = MotionValue<number>;

function FloatingPetal({ top, left, right, size, depth, delay, rot, nx, ny }: {
  top: string; left?: string; right?: string;
  size: number; depth: number; delay: number; rot: number;
  nx: MV; ny: MV;
}) {
  const reduce = useReducedMotion();
  const px = useTransform(nx, [0, 1], reduce ? [0, 0] : [-depth * 15, depth * 15]);
  const py = useTransform(ny, [0, 1], reduce ? [0, 0] : [-depth * 10, depth * 10]);
  return (
    <motion.div className="pointer-events-none absolute" style={{ top, left, right, x: px, y: py }}>
      <motion.div
        style={{ width: size, height: size }}
        animate={reduce ? undefined : {
          y: [0, -13, -6, -18, -9, 0],
          rotate: [rot, rot + 16, rot - 5, rot + 10, rot - 3, rot],
          scale: [1, 1.07, 0.96, 1.04, 0.97, 1],
        }}
        transition={{ duration: 8 + delay * 1.4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <svg viewBox="0 0 40 52" className="h-full w-full" aria-hidden>
          <path
            d="M20 3 C30 6 40 18 38 29 C36 40 28 50 20 50 C12 50 4 40 2 29 C0 18 10 6 20 3Z"
            fill="var(--accent)" opacity={0.16}
          />
          <path d="M20 3 C20 18 20 36 20 50" stroke="var(--accent)" strokeWidth="0.8" strokeOpacity="0.28" fill="none" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

// ─── Per-arrangement row ──────────────────────────────────────────────────────
function ArrangementRow({ product, imageSrc, index, total, nx, ny }: {
  product: Product;
  imageSrc: string;
  index: number;
  total: number;
  nx: MV;
  ny: MV;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const bouquetRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const isEven = index % 2 === 0;

  // ── Scroll bloom ──
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start 0.9", "center 0.55"] });
  const prog = useSpring(scrollYProgress, SP_SCROLL);

  const bloomScale   = useTransform(prog, [0, 1], reduce ? [1, 1] : [0.48, 1]);
  const bloomY       = useTransform(prog, [0, 1], reduce ? [0, 0] : [100, 0]);
  const bloomOpacity = useTransform(prog, [0, 0.1, 1], reduce ? [1, 1, 1] : [0, 1, 1]);
  const bloomRotate  = useTransform(prog, [0, 1], reduce ? [0, 0] : [isEven ? -12 : 12, 0]);
  const textX        = useTransform(prog, [0.18, 0.78], reduce ? [0, 0] : [isEven ? 60 : -60, 0]);
  const textOpacity  = useTransform(prog, [0.22, 0.75], reduce ? [1, 1] : [0, 1]);

  // ── Section-level parallax on the bouquet (shallow depth) ──
  const bPX = useTransform(nx, [0, 1], reduce ? [0, 0] : [20, -20]);
  const bPY = useTransform(ny, [0, 1], reduce ? [0, 0] : [12, -12]);

  // ── Deeper glow behind bouquet (larger movement = feels closer to eye) ──
  const gPX = useTransform(nx, [0, 1], reduce ? [0, 0] : [38, -38]);
  const gPY = useTransform(ny, [0, 1], reduce ? [0, 0] : [26, -26]);

  // ── Local 3-D tilt (pointer within the bouquet area) ──
  const lmx = useMotionValue(0);
  const lmy = useMotionValue(0);
  const tiltY = useSpring(useTransform(lmx, [-0.5, 0.5], reduce ? [0, 0] : [-12, 12]), SP_TILT);
  const tiltX = useSpring(useTransform(lmy, [-0.5, 0.5], reduce ? [0, 0] : [12, -12]), SP_TILT);

  const onBouquetMove = useCallback((e: React.PointerEvent) => {
    if (reduce) return;
    const r = bouquetRef.current?.getBoundingClientRect();
    if (!r) return;
    lmx.set((e.clientX - r.left) / r.width - 0.5);
    lmy.set((e.clientY - r.top) / r.height - 0.5);
  }, [lmx, lmy, reduce]);

  const onBouquetLeave = useCallback(() => { lmx.set(0); lmy.set(0); }, [lmx, lmy]);

  function addPackaging(kind: "standard" | "nova") {
    addItem({ productId: product.id, packaging: kind, name: product.name,
      priceCents: unitPriceForPackaging(product.priceCents, kind) });
  }

  const bouquetSection = (
    <motion.div
      className="relative flex items-center justify-center py-8 sm:py-0"
      style={{ y: bloomY, scale: bloomScale, opacity: bloomOpacity, rotate: bloomRotate }}
    >
      {/* Deep glow layer behind — moves more with cursor for parallax depth */}
      <motion.div
        className="pointer-events-none absolute"
        style={{
          width: "min(64vw,29rem)", height: "min(64vw,29rem)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(180,60,90,0.16) 0%, transparent 68%)",
          x: gPX, y: gPY,
        }}
      />
      {/* Bouquet: parallax + 3-D tilt */}
      <motion.div
        ref={bouquetRef}
        className="relative h-[min(76vw,31rem)] w-[min(76vw,31rem)]"
        style={{ x: bPX, y: bPY, rotateY: tiltY, rotateX: tiltX, transformPerspective: 900 }}
        onPointerMove={onBouquetMove}
        onPointerLeave={onBouquetLeave}
        whileHover={reduce ? undefined : { scale: 1.04 }}
        transition={SP_FAST}
      >
        {/* Shimmer ring that appears on hover */}
        <motion.div
          className="absolute inset-[-6%] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(200,100,130,0.12) 0%, transparent 70%)" }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className="object-contain drop-shadow-[0_30px_60px_rgba(20,5,12,0.3)]"
          sizes="(max-width: 640px) 76vw, 31rem"
          priority={index === 0}
        />
      </motion.div>
    </motion.div>
  );

  const infoSection = (
    <motion.div
      className={`flex flex-col justify-center gap-6
        ${isEven
          ? "items-start text-left sm:pl-8 lg:pl-14"
          : "items-start text-left sm:items-end sm:text-right sm:pr-8 lg:pr-14"
        }`}
      style={{ x: textX, opacity: textOpacity }}
    >
      <div className="flex items-center gap-3">
        <div className="h-px w-8 bg-[var(--accent)]/40" />
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--accent)]/60">
          {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
        </span>
      </div>

      <div>
        <h3 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[var(--foreground)] sm:text-[2.6rem] lg:text-5xl">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-4 max-w-[28rem] text-base leading-relaxed text-[var(--muted)]">
            {product.description}
          </p>
        )}
      </div>

      <div className="space-y-1.5 text-sm tabular-nums">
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
          type="button" onClick={() => addPackaging("standard")}
          className="rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg transition"
          style={{ backgroundColor: "var(--accent)" }}
          whileHover={reduce ? undefined : { scale: 1.05, boxShadow: "0 8px 28px rgba(160,50,80,0.35)" }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={SP_FAST}
        >
          {t("product.addStandard")}
        </motion.button>
        <motion.button
          type="button" onClick={() => addPackaging("nova")}
          className="rounded-full border bg-[var(--surface-2)] px-7 py-3 text-sm font-semibold text-[var(--foreground)] shadow-sm transition hover:bg-[var(--chip)]"
          style={{ borderColor: "var(--border)" }}
          whileHover={reduce ? undefined : { scale: 1.05 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={SP_FAST}
        >
          {t("product.addNova")}
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <motion.article
      ref={rowRef}
      className="grid min-h-[min(88svh,720px)] grid-cols-1 items-center gap-4 border-t sm:grid-cols-2 sm:gap-6"
      style={{ borderColor: "var(--border)" }}
    >
      {isEven ? (
        <> {bouquetSection} {infoSection} </>
      ) : (
        <>
          <div className="order-2 sm:order-1">{infoSection}</div>
          <div className="order-1 sm:order-2">{bouquetSection}</div>
        </>
      )}
    </motion.article>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
export function ArrangementsStemShowcase({ products }: { products: Product[] }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Section-level mouse tracking
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const nx = useSpring(rawX, SP_CURSOR); // normalized 0–1
  const ny = useSpring(rawY, SP_CURSOR);

  // Spotlight cursor (pixel coords, faster spring)
  const curX = useMotionValue(-9999);
  const curY = useMotionValue(-9999);
  const spotX = useSpring(curX, { stiffness: 90, damping: 22 });
  const spotY = useSpring(curY, { stiffness: 90, damping: 22 });
  const spotLeft = useTransform(spotX, x => x - 280);
  const spotTop  = useTransform(spotY, y => y - 280);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set((e.clientX - r.left) / r.width);
    rawY.set((e.clientY - r.top) / r.height);
    curX.set(e.clientX - r.left);
    curY.set(e.clientY - r.top);
  }, [rawX, rawY, curX, curY]);

  const onMouseLeave = useCallback(() => {
    rawX.set(0.5);
    rawY.set(0.5);
    curX.set(-9999);
    curY.set(-9999);
  }, [rawX, rawY, curX, curY]);

  if (products.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b bg-[var(--surface)]"
      style={{ borderColor: "var(--border)" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* Background petal wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_38%,rgba(255,240,246,0.82),transparent)]" />

      {/* Cursor spotlight */}
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute z-0 rounded-full"
          style={{
            width: 560, height: 560,
            left: spotLeft, top: spotTop,
            background: "radial-gradient(circle, rgba(220,130,160,0.11) 0%, transparent 68%)",
          }}
        />
      )}

      {/* Ambient floating petals */}
      {!reduce && PETALS.map((p, i) => (
        <FloatingPetal key={i} {...p} nx={nx} ny={ny} />
      ))}

      <div className="relative z-[1] mx-auto w-full max-w-screen-xl px-4 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:px-12">
        {/* Header */}
        <motion.div
          className="mb-12 flex flex-col gap-3 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--accent)]">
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

        {/* Arrangements */}
        <div>
          {products.map((product, i) => (
            <ArrangementRow
              key={product.id}
              product={product}
              imageSrc={arrangementHeroSrcOrDefault(product.slug, product.imageUrl)}
              index={i}
              total={products.length}
              nx={nx}
              ny={ny}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

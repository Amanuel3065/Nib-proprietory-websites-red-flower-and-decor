"use client";

import type { Product } from "@prisma/client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HiOutlinePhone } from "react-icons/hi";
import { EventsVisualization } from "@/components/events-visualization";
import { HomeCinematicHero } from "@/components/home-cinematic-hero";
import { ArrangementsStemShowcase } from "@/components/arrangements-stem-showcase";
import type { PublicContactUi } from "@/lib/contact-public";
import { useLanguage } from "@/context/language-context";

export function HomeContent({
  topSellerProducts,
  contact,
}: {
  topSellerProducts: Product[];
  contact: PublicContactUi;
}) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const blocksRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: blocksRef,
    offset: ["start end", "end start"],
  });
  const blocksLift = useTransform(scrollYProgress, [0.15, 0.55], reduce ? [0, 0] : [24, 0]);

  const blocks = [
    { titleKey: "home.block1Title", bodyKey: "home.block1Body" },
    { titleKey: "home.block2Title", bodyKey: "home.block2Body" },
    { titleKey: "home.block3Title", bodyKey: "home.block3Body" },
  ] as const;

  return (
    <div>
      <HomeCinematicHero contact={contact} />

      <EventsVisualization />

      {topSellerProducts.length > 0 ? <ArrangementsStemShowcase products={topSellerProducts} /> : null}

      <section ref={blocksRef} className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <motion.div style={{ y: blocksLift }} className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          {blocks.map((b, i) => (
            <motion.div
              key={b.titleKey}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-serif text-xl font-semibold text-[var(--foreground)]">{t(b.titleKey)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(b.bodyKey)}</p>
            </motion.div>
          ))}
        </motion.div>

        {contact.telHref && contact.label ? (
          <motion.div
            className="mt-14 flex justify-center"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={reduce ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
          >
            <a
              href={contact.telHref}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface-2)]"
            >
              <HiOutlinePhone className="h-4 w-4 text-[var(--accent)]" aria-hidden />
              {contact.label}
            </a>
          </motion.div>
        ) : null}
      </section>
    </div>
  );
}

"use client";

import type { Product } from "@prisma/client";
import { motion, useReducedMotion } from "framer-motion";
import { HiOutlinePhone } from "react-icons/hi";
import { EventsVisualization } from "@/components/events-visualization";
import { HomeCinematicHero } from "@/components/home-cinematic-hero";
import { ArrangementsStemShowcase } from "@/components/arrangements-stem-showcase";
import type { PublicContactUi } from "@/lib/contact-public";

export function HomeContent({
  topSellerProducts,
  contact,
}: {
  topSellerProducts: Product[];
  contact: PublicContactUi;
}) {
  const reduce = useReducedMotion();

  return (
    <div>
      <HomeCinematicHero contact={contact} />

      <EventsVisualization />

      {topSellerProducts.length > 0 ? <ArrangementsStemShowcase products={topSellerProducts} /> : null}

      {contact.telHref && contact.label ? (
        <section className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <motion.div
            className="flex justify-center"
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
        </section>
      ) : null}
    </div>
  );
}

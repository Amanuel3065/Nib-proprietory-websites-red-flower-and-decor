"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HiOutlinePhone } from "react-icons/hi";
import { HOME_MEDIA } from "@/lib/home-media";
import type { PublicContactUi } from "@/lib/contact-public";
import { useLanguage } from "@/context/language-context";

export function HomeCinematicHero({ contact }: { contact: PublicContactUi }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const [videoOk, setVideoOk] = useState(true);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "22%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.12]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.55], [0.58, 0.88]);
  const headlineY = useTransform(scrollYProgress, [0, 0.45], reduce ? [0, 0] : [0, -48]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.35, 0.65], [1, 1, 0.15]);
  const subOpacity = useTransform(scrollYProgress, [0, 0.25, 0.5], [1, 1, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.18], [0.5, 0]);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ y: videoY, scale: videoScale }}
      >
        {videoOk && !reduce ? (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-[0.35]"
            autoPlay
            muted
            loop
            playsInline
            poster={HOME_MEDIA.heroPoster}
            onError={() => setVideoOk(false)}
          >
            <source src={HOME_MEDIA.heroVideo} type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/4483/4483-1080.mp4" type="video/mp4" />
          </video>
        ) : (
          <Image
            src={HOME_MEDIA.heroPoster}
            alt=""
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgb(26 16 20 / 0.82) 0%, rgb(26 16 20 / 0.45) 38%, rgb(124 29 58 / 0.35) 100%)",
          }}
        />
        <motion.div className="absolute inset-0 bg-[#1a1014]" style={{ opacity: overlayOpacity }} />
      </motion.div>

      <div className="pointer-events-auto relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:justify-center lg:pb-24 lg:pt-20">
        <motion.div style={{ y: headlineY, opacity: headlineOpacity }} className="max-w-4xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/55 sm:text-xs">
            {t("home.tagline")}
          </p>
          <h1 className="mt-5 text-balance font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-white">
            {t("home.titleLead")}{" "}
            <span className="bg-gradient-to-r from-[#f5d0dc] via-white to-[#dce8de] bg-clip-text text-transparent">
              {t("home.titleAccent")}
            </span>
          </h1>
          <motion.p
            style={{ opacity: subOpacity }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/72 sm:text-lg"
          >
            {t("home.subtitle")}
          </motion.p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex max-w-xl flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          {contact.telHref && contact.label ? (
            <a
              href={contact.telHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white/15"
            >
              <HiOutlinePhone className="h-4 w-4 shrink-0 text-[#f5d0dc]" aria-hidden />
              {t("home.callUs")}
            </a>
          ) : null}
          <Link
            href="/menu"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1a1014] transition hover:bg-white/90"
          >
            {t("home.viewFullMenu")}
          </Link>
          <a
            href="#footer-connect"
            className="inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white/90 ring-1 ring-white/25 transition hover:bg-white/10"
          >
            {t("home.ourSocials")}
          </a>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
          style={{ opacity: scrollHintOpacity }}
          aria-hidden
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}

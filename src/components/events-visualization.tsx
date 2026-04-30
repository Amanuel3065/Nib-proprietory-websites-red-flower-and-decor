"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { HOME_MEDIA } from "@/lib/home-media";
import { useLanguage } from "@/context/language-context";

const cards = [
  { mediaKey: "wedding" as const, titlePath: "eventsShowcase.weddingTitle", bodyPath: "eventsShowcase.weddingBody" },
  { mediaKey: "corporate" as const, titlePath: "eventsShowcase.galaTitle", bodyPath: "eventsShowcase.galaBody" },
  { mediaKey: "intimate" as const, titlePath: "eventsShowcase.intimateTitle", bodyPath: "eventsShowcase.intimateBody" },
  { mediaKey: "editorial" as const, titlePath: "eventsShowcase.editorialTitle", bodyPath: "eventsShowcase.editorialBody" },
] as const;

function mediaFor(key: (typeof cards)[number]["mediaKey"]) {
  const m = HOME_MEDIA.events.find((e) => e.key === key);
  return m?.image ?? HOME_MEDIA.heroPoster;
}

function EventShowcaseRow({
  index,
  mediaKey,
  titlePath,
  bodyPath,
  flip,
  t,
  reduce,
}: {
  index: number;
  mediaKey: (typeof cards)[number]["mediaKey"];
  titlePath: string;
  bodyPath: string;
  flip: boolean;
  t: (path: string) => string;
  reduce: boolean | null;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 0.92", "start 0.28"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: reduce ? 400 : 90,
    damping: reduce ? 100 : 28,
    mass: 0.4,
  });

  const reveal = useTransform(p, [0, 1], reduce ? [0, 0] : [22, 0]);
  const clipPath = useMotionTemplate`inset(0 0 0 ${reveal}%)`;
  const imgScale = useTransform(p, [0, 1], reduce ? [1, 1] : [1.08, 1]);
  const imgY = useTransform(p, [0, 1], reduce ? [0, 0] : [12, 0]);
  const textY = useTransform(p, [0, 1], reduce ? [0, 0] : [28, 0]);
  const textOpacity = useTransform(p, [0, 0.35, 1], [0, 1, 1]);
  const ruleScaleX = useTransform(p, [0, 0.55, 1], [0, 1, 1]);
  const glowOpacity = useTransform(p, [0, 0.5, 1], [0.15, 0.45, 0.25]);

  const src = mediaFor(mediaKey);

  return (
    <div
      ref={rowRef}
      className={`relative flex min-h-[min(72vh,640px)] flex-col border-b border-white/[0.06] lg:min-h-[min(78vh,720px)] lg:flex-row lg:items-stretch ${
        flip ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div className="relative min-h-[44vh] w-full overflow-hidden lg:min-h-0 lg:w-1/2">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ clipPath, scale: imgScale, y: imgY }}
        >
          <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority={index < 2} />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgb(15 12 13 / 0.55) 0%, transparent 42%), linear-gradient(to top, rgb(15 12 13 / 0.5) 0%, transparent 38%)",
          }}
        />
        <motion.div
          className="pointer-events-none absolute -right-px -top-px h-32 w-32 rounded-full bg-[#9b2243] blur-[80px]"
          style={{ opacity: glowOpacity }}
        />
      </div>

      <div
        className={`relative flex w-full flex-col justify-center border-t border-white/[0.06] bg-[#0c0a0b] px-6 py-12 sm:px-10 sm:py-16 lg:w-1/2 lg:border-t-0 lg:border-white/[0.06] lg:px-14 ${
          flip ? "lg:border-l-0 lg:border-r" : "lg:border-l lg:border-r-0"
        }`}
      >
        <motion.div
          className="mb-6 h-px max-w-[8rem] origin-left bg-gradient-to-r from-[#c94f6e] to-transparent"
          style={{ scaleX: ruleScaleX }}
        />
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/35">0{index + 1}</span>
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <h3 className="mt-3 max-w-md font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            {t(titlePath)}
          </h3>
          <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-white/58 sm:text-base">
            {t(bodyPath)}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export function EventsVisualization() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const headerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: headProgress } = useScroll({
    target: headerRef,
    offset: ["start 0.9", "start 0.4"],
  });
  const headP = useSpring(headProgress, { stiffness: 80, damping: 24, mass: 0.35 });
  const kickerClip = useTransform(headP, [0, 1], reduce ? [0, 0] : [100, 0]);
  const kickerPath = useMotionTemplate`inset(0 ${kickerClip}% 0 0)`;
  const titleY = useTransform(headP, [0, 1], reduce ? [0, 0] : [36, 0]);
  const titleBlur = useTransform(headP, [0, 1], reduce ? [0, 0] : [8, 0]);
  const titleBlurFilter = useMotionTemplate`blur(${titleBlur}px)`;
  const subOpacity = useTransform(headP, [0, 0.4, 1], [0, 1, 1]);
  const bottomLineScaleX = useTransform(headP, [0.2, 0.85], [0, 1]);
  const bottomLineOpacity = useTransform(headP, [0.2, 0.5], [0, 0.35]);

  return (
    <section
      className="relative overflow-hidden border-t bg-[#080607]"
      style={{ borderColor: "rgb(255 255 255 / 0.06)" }}
      aria-labelledby="events-viz-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% -20%, rgb(155 34 67 / 0.12), transparent 50%), radial-gradient(ellipse 70% 50% at 100% 100%, rgb(90 122 94 / 0.08), transparent 45%)",
        }}
      />

      <div ref={headerRef} className="relative mx-auto max-w-7xl px-5 pb-6 pt-20 sm:px-8 sm:pb-8 sm:pt-24 lg:px-10 lg:pt-28">
        <div className="max-w-3xl">
          <div className="overflow-hidden">
            <motion.p
              className="inline-block text-[11px] font-medium uppercase tracking-[0.38em] text-[#e8b4c4]"
              style={{ clipPath: kickerPath }}
            >
              {t("eventsShowcase.kicker")}
            </motion.p>
          </div>
          <motion.h2
            id="events-viz-heading"
            className="mt-5 text-balance font-serif text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-white"
            style={{
              y: titleY,
              filter: titleBlurFilter,
            }}
          >
            {t("eventsShowcase.title")}
          </motion.h2>
          <motion.p style={{ opacity: subOpacity }} className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/55 sm:text-lg">
            {t("eventsShowcase.subtitle")}
          </motion.p>
        </div>
        <motion.div
          className="pointer-events-none absolute bottom-0 left-5 right-5 h-px origin-left bg-gradient-to-r from-transparent via-white/25 to-transparent sm:left-8 sm:right-8 lg:left-10 lg:right-10"
          style={{
            scaleX: bottomLineScaleX,
            opacity: bottomLineOpacity,
          }}
          aria-hidden
        />
      </div>

      <div className="relative">
        {cards.map((c, i) => (
          <EventShowcaseRow
            key={c.mediaKey}
            index={i}
            mediaKey={c.mediaKey}
            titlePath={c.titlePath}
            bodyPath={c.bodyPath}
            flip={i % 2 === 1}
            t={t}
            reduce={reduce}
          />
        ))}
      </div>
    </section>
  );
}

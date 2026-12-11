"use client";

import { EASE_OUT } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitText } from "@/components/ui/SplitText";

export function Hero() {
  const t = useTranslations("Home");
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: reduce
        ? {}
        : { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE_OUT },
    },
  };

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden section-dark bg-[var(--color-brand-navy-deep)]"
      aria-labelledby="hero-title"
    >
      {/* Dark gradient base layer (bottom)*/}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-navy)] via-[var(--color-brand-navy-deep)] to-black/40"
        aria-hidden="true"
      />
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 bg-grid opacity-40"
        aria-hidden="true"
      />
      {/* Architectural accent image — the city skyline photo.
          Layered ON TOP of the gradient so the skyline is visible. A
          right-side mask fades the left (text) side to transparent so
          the headline stays readable. */}
      {/* <div
        className="absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=70')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 55%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 55%, black 100%)",
        }}
      /> */}

      {/* Floating geometric shapes echoing the logo's cube motif */}
      <FloatingShapes />

      <div className="container-page relative z-10 py-24 lg:py-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="eyebrow text-[var(--color-brand-blue-bright)]"
          >
            {t("heroEyebrow")}
          </motion.p>
          <motion.div variants={item} className="mt-4">
            <SplitText
              text={t("heroTitle")}
              as="h1"
              whileInView={false}
              delay={0.15}
              stagger={0.08}
              className="display-1 text-white text-balance"
            />
          </motion.div>
          <motion.p
            variants={item}
            className="lead mt-6 max-w-2xl text-[var(--color-ink-inverse-muted)] text-pretty"
          >
            {t("heroSubtitle")}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Magnetic strength={14}>
              <Link href="/projects" className="btn btn-primary">
                {t("heroPrimaryCta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic strength={14}>
              <Link href="/contact" className="btn btn-outline">
                {t("heroSecondaryCta")}
              </Link>
            </Magnetic>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid max-w-md grid-cols-2 gap-4 border-t border-white/10 pt-6"
          >
            {[
              { v: t("heroStat1"), l: "Divisions" },
              { v: t("heroStat2"), l: "Projects" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="text-[1.4rem] font-extrabold text-white sm:text-[1.7rem]">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 lg:flex"
        aria-hidden="true"
      >
        <span className="text-[0.7rem] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-12 w-px animate-pulse bg-white/40" />
      </div>
    </section>
  );
}

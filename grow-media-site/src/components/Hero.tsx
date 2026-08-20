"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MorphBlob } from "./MorphBlob";
import { RollingValue } from "./RollingNumber";
import { CONTACT } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, damping: 22, stiffness: 170, mass: 0.8 },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy pt-40 pb-28 sm:pt-48 sm:pb-36"
    >
      <div className="absolute inset-0 grid-fade pointer-events-none" />

      <MorphBlob className="absolute -top-32 right-[-10%] w-[520px] h-[520px] bg-red/25 blur-[100px] pointer-events-none" />
      <MorphBlob className="absolute bottom-[-20%] left-[-10%] w-[420px] h-[420px] bg-red/10 blur-[110px] pointer-events-none" />

      <div className="container-x relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-red uppercase mb-8"
          >
            Branding &middot; Digi Media &middot; Strategies
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[13vw] sm:text-6xl md:text-7xl font-medium leading-[1.03] tracking-[-0.02em] text-white"
          >
            We turn attention
            <br />
            into <span className="text-red">leads</span>, and leads
            <br />
            into <span className="text-gradient">revenue.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-white/60"
          >
            Grow Media is a full-service branding and digital media agency —
            content, creative, and performance marketing under one roof for
            brands across automobile, real estate, architecture, fashion, and
            F&amp;B.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={CONTACT.emailHref}
              className="group inline-flex items-center gap-2 rounded-full bg-red px-6 py-3.5 text-sm font-semibold text-white transition-transform active:scale-95 hover:brightness-110"
            >
              Start a project
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#results"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 active:scale-95"
            >
              See our results
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-20 grid grid-cols-3 gap-6 max-w-2xl border-t border-white/10 pt-10"
        >
          <motion.div variants={item}>
            <div className="font-display text-3xl sm:text-4xl font-semibold text-white">
              <RollingValue text="2+" />
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/50">Years of expertise</div>
          </motion.div>
          <motion.div variants={item}>
            <div className="font-display text-3xl sm:text-4xl font-semibold text-white">
              <RollingValue text="25M+" />
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/50">Organic views delivered</div>
          </motion.div>
          <motion.div variants={item}>
            <div className="font-display text-3xl sm:text-4xl font-semibold text-white">
              <RollingValue text="1M+" />
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/50">Views every month</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { CLIENTS, INDUSTRIES, ROSTER } from "@/lib/data";

export function Clients() {
  const [filter, setFilter] = useState<(typeof INDUSTRIES)[number]>("All");

  const filtered = useMemo(
    () =>
      filter === "All" ? CLIENTS : CLIENTS.filter((c) => c.industry === filter),
    [filter]
  );

  return (
    <section id="clients" className="py-24 sm:py-32 bg-[#fafafb]">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.3em] text-red uppercase">
            Who we&apos;ve worked with
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-navy">
            Some of Our Clients
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#6b6f80] leading-relaxed">
            A snapshot of the brands we&apos;ve partnered with across
            automobile, real estate, architecture, fashion, and F&amp;B.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <div className="flex flex-wrap gap-2 relative">
            {INDUSTRIES.map((ind) => {
              const isActive = filter === ind;
              return (
                <button
                  key={ind}
                  onClick={() => setFilter(ind)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors"
                  style={{ color: isActive ? "white" : "#4a4d5e" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="industry-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ type: "spring", damping: 24, stiffness: 260 }}
                    />
                  )}
                  <span className="relative z-10">{ind}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((c) => (
              <motion.div
                key={c.name}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: "spring", damping: 22, stiffness: 220 }}
                whileHover={{ y: -4 }}
                className="flex items-center justify-center h-28 rounded-2xl bg-white border border-[#e4e4ea] p-6"
              >
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={160}
                  height={80}
                  className="max-h-14 w-auto object-contain"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <div className="rounded-3xl bg-white border border-[#e4e4ea] px-7 py-10 sm:px-12 sm:py-12">
            <span className="text-xs font-bold tracking-[0.3em] text-red uppercase">
              The full picture
            </span>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-medium text-navy">
              Our Client Roster
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#6b6f80]">
              20+ brands across six industries, actively managed by Grow Media.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-x-10">
              {ROSTER.map((group, i) => (
                <div
                  key={group.label}
                  className={`py-5 ${
                    i < ROSTER.length - (ROSTER.length % 2 === 0 ? 2 : 1)
                      ? "border-b border-[#e4e4ea]"
                      : ""
                  }`}
                >
                  <div className="text-[10px] font-bold tracking-[0.25em] text-red uppercase mb-2">
                    {group.label}
                  </div>
                  <div className="text-base sm:text-lg text-navy leading-relaxed">
                    {group.names.join("  /  ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-6">
          <div className="rounded-2xl bg-navy px-7 py-8 sm:px-12 sm:py-9 text-center">
            <p className="text-lg sm:text-xl font-display text-white">
              <span className="text-red font-bold">20+</span> brands trust
              Grow Media across 6 industries — and growing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

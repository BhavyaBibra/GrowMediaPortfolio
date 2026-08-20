"use client";

import { motion } from "framer-motion";
import { Reveal, RevealItem, RevealStagger } from "./Reveal";
import { SERVICES, PROCESS } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-[#fafafb]">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.3em] text-red uppercase">
            What we do
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-navy">
            Services
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#6b6f80] leading-relaxed">
            A single team covering the full journey from brand identity to
            paid performance — so nothing gets lost in handoffs between a
            design agency, a media buyer, and a content shop.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <RevealItem key={s.n}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", damping: 18, stiffness: 220 }}
                className="h-full rounded-2xl bg-white border border-[#e4e4ea] p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <span className="text-xs font-bold tracking-[0.2em] text-red">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6b6f80]">
                  {s.body}
                </p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-8">
          <div className="rounded-2xl border border-[#e4e4ea] bg-white overflow-hidden grid sm:grid-cols-4">
            {PROCESS.map((p, i) => (
              <div
                key={p.n}
                className={`p-7 text-center ${
                  i !== 0 ? "sm:border-l border-t sm:border-t-0 border-[#e4e4ea]" : ""
                }`}
              >
                <div className="font-display text-xl font-bold text-red">{p.n}</div>
                <div className="mt-2 font-semibold text-navy text-sm">{p.t}</div>
                <div className="mt-1.5 text-xs text-[#6b6f80] leading-relaxed">
                  {p.d}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

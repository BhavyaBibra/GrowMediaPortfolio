"use client";

import { Reveal, RevealItem, RevealStagger } from "./Reveal";
import { RollingValue } from "./RollingNumber";

const BIG_STATS = [
  { text: "25M+", label: "Organic views delivered to date" },
  { text: "1M+", label: "Views generated every month" },
  { text: "500+", label: "Leads generated monthly across clients" },
];

const SECONDARY = [
  { num: "2+ Yrs", label: "of hands-on experience running paid & organic campaigns across industries" },
  { num: "20+", label: "brands actively managed across 6 different industries" },
  { num: "300%", label: "average return on ad spend delivered for performance campaigns" },
];

export function Results() {
  return (
    <section id="results" className="py-24 sm:py-32 bg-white">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-7 py-14 sm:px-14 sm:py-16">
            <div className="absolute inset-0 grid-fade pointer-events-none opacity-60" />
            <div className="relative">
              <span className="text-xs font-bold tracking-[0.3em] text-red uppercase">
                The proof
              </span>
              <h2 className="mt-4 max-w-2xl font-display text-3xl sm:text-4xl font-medium leading-tight text-white">
                We don&apos;t just create content — we{" "}
                <span className="text-red font-semibold">convert attention into leads</span>,
                and leads into revenue.
              </h2>

              <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
                {BIG_STATS.map((s) => (
                  <div key={s.label} className="border-l-2 border-red pl-5">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-white">
                      <RollingValue text={s.text} />
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-white/55 leading-relaxed max-w-[16ch]">
                      {s.label}
                    </div>
                  </div>
                ))}
                <div className="border-l-2 border-red pl-5">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white">
                    <RollingValue text="3:1" />
                  </div>
                  <div className="mt-2 text-xs sm:text-sm text-white/55 leading-relaxed max-w-[16ch]">
                    Average ROAS (~300% return)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <RevealStagger className="mt-6 grid sm:grid-cols-3 gap-5">
          {SECONDARY.map((s) => (
            <RevealItem key={s.num}>
              <div className="h-full rounded-2xl border border-[#e4e4ea] p-7 text-center">
                <div className="font-display text-2xl font-bold text-red"><RollingValue text={s.num} /></div>
                <div className="mt-2 text-sm text-[#6b6f80] leading-relaxed">{s.label}</div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-6">
          <div className="rounded-2xl border-l-4 border-red border-y border-r border-[#e4e4ea] px-7 py-6">
            <p className="text-sm sm:text-base text-[#4a4d5e] leading-relaxed">
              <span className="font-semibold text-navy">How we measure success:</span>{" "}
              every campaign is tracked against real business outcomes — leads
              captured, cost per lead, and return on ad spend — reviewed with
              clients on a regular reporting cadence, not just vanity metrics
              like likes or follower counts.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

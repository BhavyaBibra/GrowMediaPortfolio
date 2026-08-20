"use client";

import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const WHY = [
  {
    n: "01",
    title: "Industry-Specific Playbooks",
    body: "We don't run one strategy for every brand. Automobile, real estate, F&B, and fashion clients each get creative and media plans built around how their specific audience actually buys.",
  },
  {
    n: "02",
    title: "In-House Creative + Performance, Under One Roof",
    body: "Content production and paid media sit on the same team, so creative is built to perform from day one instead of being handed off between agencies.",
  },
  {
    n: "03",
    title: "Numbers We Stand Behind",
    body: "Every campaign is tracked against real business outcomes — leads, ROAS, and views — not just likes and follower counts.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <Reveal>
              <span className="text-xs font-bold tracking-[0.3em] text-red uppercase">
                Who we are
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-navy">
                About Us
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4a4d5e]">
                Grow Media is a full-service branding and digital media agency
                built for brands that want to be seen, remembered, and
                chosen. Over 2+ years, we&apos;ve partnered with businesses
                across automobiles, real estate, architecture, fashion, and
                food &amp; beverage — turning scroll-stopping content into
                measurable growth.
              </p>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4a4d5e]">
                We don&apos;t just create content; we build brand ecosystems
                where strategy, storytelling, and performance marketing work
                together under one roof.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <div className="rounded-2xl bg-navy px-6 py-5 sm:px-8 sm:py-6">
                <div className="text-[10px] font-bold tracking-[0.25em] text-white/40 uppercase mb-3">
                  Industries we serve
                </div>
                <div className="text-sm sm:text-base text-white/85 leading-loose">
                  Automobile &middot; Real Estate &middot; Architecture &middot;{" "}
                  Fashion &amp; Eyewear &middot; Clothing &middot;{" "}
                  <span className="text-red font-semibold">Food &amp; Beverage</span>
                </div>
              </div>
            </Reveal>
          </div>

          <RevealStagger className="flex flex-col gap-0">
            {WHY.map((w, i) => (
              <RevealItem
                key={w.n}
                className={`py-6 ${i !== 0 ? "border-t border-[#e4e4ea]" : ""}`}
              >
                <div className="flex gap-5">
                  <span className="font-display text-lg font-bold text-red">{w.n}</span>
                  <div>
                    <h3 className="font-semibold text-navy text-base sm:text-lg">
                      {w.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#6b6f80] leading-relaxed">
                      {w.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}

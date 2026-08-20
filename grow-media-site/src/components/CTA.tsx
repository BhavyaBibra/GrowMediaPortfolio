"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { MorphBlob } from "./MorphBlob";
import { CONTACT } from "@/lib/data";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-28 sm:py-36">
      <div className="absolute inset-0 grid-fade pointer-events-none" />
      <MorphBlob className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[560px] h-[560px] bg-red/15 blur-[120px] pointer-events-none" />

      <div className="container-x relative text-center">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.3em] text-red uppercase">
            Let&apos;s work together
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-medium tracking-[-0.02em] text-white">
            Ready to <span className="text-red">grow</span> your brand?
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href={CONTACT.emailHref}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", damping: 18, stiffness: 260 }}
              className="group inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 text-sm sm:text-base font-semibold text-white"
            >
              <Mail size={17} />
              {CONTACT.email}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
            <motion.a
              href={CONTACT.phoneHref}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", damping: 18, stiffness: 260 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm sm:text-base font-semibold text-white/90"
            >
              <Phone size={17} />
              {CONTACT.phone}
            </motion.a>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-16 text-xs tracking-[0.3em] text-white/35 uppercase">
            Branding &middot; Digi Media &middot; Strategies
          </div>
        </Reveal>
      </div>
    </section>
  );
}

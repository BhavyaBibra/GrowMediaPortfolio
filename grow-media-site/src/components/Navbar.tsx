"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CONTACT } from "@/lib/data";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#results", label: "Results" },
  { href: "#clients", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean
    ) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 inset-x-0 z-50"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 24, stiffness: 200 }}
      >
        <motion.div
          className="container-x"
          animate={{ paddingTop: scrolled ? 10 : 20, paddingBottom: scrolled ? 10 : 20 }}
          transition={{ type: "spring", damping: 26, stiffness: 220 }}
        >
          <div
            className="flex items-center justify-between rounded-2xl px-4 sm:px-5 transition-colors"
            style={{
              background: scrolled ? "rgba(5,7,26,0.72)" : "transparent",
              backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
              boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,0.25)" : "none",
              border: scrolled
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid transparent",
            }}
          >
            <a href="#top" className="flex items-center gap-2 py-2.5">
              <Image
                src="/logos/grow-media.png"
                alt="Grow Media"
                width={132}
                height={66}
                className="h-9 w-auto"
                priority
              />
            </a>

            <nav
              className="hidden md:flex items-center gap-1 relative"
              onMouseLeave={() => setHovered(null)}
            >
              {LINKS.map((link) => {
                const isActive = hovered ? hovered === link.href : active === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHovered(link.href)}
                    className="relative px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: "spring", damping: 24, stiffness: 260 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={CONTACT.emailHref}
                className="hidden sm:inline-flex items-center rounded-full bg-red px-4 py-2 text-sm font-semibold text-white transition-transform active:scale-95 hover:brightness-110"
              >
                Let&apos;s Talk
              </a>
              <button
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white/90"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-navy/95"
              style={{ backdropFilter: "blur(16px)" }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="relative z-10 flex flex-col items-center justify-center h-full gap-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ type: "spring", damping: 22, stiffness: 200 }}
            >
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-3xl font-display font-medium text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={CONTACT.emailHref}
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-red px-6 py-3 text-base font-semibold text-white"
              >
                Let&apos;s Talk
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

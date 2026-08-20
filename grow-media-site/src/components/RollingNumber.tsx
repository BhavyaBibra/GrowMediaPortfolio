"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ROWS = Array.from({ length: 10 }, (_, i) => i);

function RollingDigit({
  digit,
  active,
  delay,
}: {
  digit: number;
  active: boolean;
  delay: number;
}) {
  return (
    <span
      className="relative inline-block overflow-hidden align-bottom"
      style={{ height: "1em", width: "0.62em" }}
    >
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        initial={{ y: "0em" }}
        animate={{ y: active ? `-${digit}em` : "0em" }}
        transition={{
          type: "spring",
          damping: 16,
          stiffness: 80,
          mass: 1,
          delay,
        }}
      >
        {ROWS.map((n) => (
          <span
            key={n}
            className="flex items-center justify-center"
            style={{ height: "1em", lineHeight: "1em" }}
          >
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Renders a string like "25M+", "500+", "3:1", "2+ Yrs" where every digit
 * rolls into place like a slot-machine / odometer reel, and non-digit
 * characters (letters, +, :, %) render statically in place.
 */
export function RollingValue({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const chars = text.split("");

  if (reduced) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  return (
    <span ref={ref} className={`${className ?? ""} tabular-nums`}>
      {chars.map((ch, i) => {
        if (/[0-9]/.test(ch)) {
          const d = Number(ch);
          const digitPos = chars.slice(0, i).filter((c) => /[0-9]/.test(c)).length;
          const delay = digitPos * 0.1;
          return (
            <RollingDigit key={i} digit={d} active={inView} delay={delay} />
          );
        }
        return <span key={i}>{ch}</span>;
      })}
    </span>
  );
}

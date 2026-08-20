"use client";

import { motion, useReducedMotion } from "framer-motion";

export function MorphBlob({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  const shapes = [
    "60% 40% 30% 70% / 60% 30% 70% 40%",
    "30% 60% 70% 40% / 50% 60% 30% 60%",
    "50% 60% 30% 70% / 40% 50% 60% 50%",
    "60% 40% 30% 70% / 60% 30% 70% 40%",
  ];

  return (
    <motion.div
      aria-hidden
      className={className}
      animate={
        reduced
          ? undefined
          : {
              borderRadius: shapes,
              rotate: [0, 20, -10, 0],
              scale: [1, 1.08, 0.96, 1],
            }
      }
      transition={{
        duration: 16,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ borderRadius: shapes[0] }}
    />
  );
}

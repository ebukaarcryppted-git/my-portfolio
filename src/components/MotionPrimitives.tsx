"use client";

import React from "react";
import { motion } from "framer-motion";

export const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const APPLE_VIEWPORT = {
  once: true,
  amount: "some" as const,
};

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={APPLE_VIEWPORT}
      transition={{ duration: 0.55, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpringMeter({
  level,
  delay = 0,
}: {
  level: number;
  delay?: number;
}) {
  return (
    <div className="h-[3px] flex-1 rounded-full bg-[var(--pill-bg)] overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: level / 100 }}
        viewport={APPLE_VIEWPORT}
        transition={{ duration: 0.75, delay, ease: APPLE_EASE }}
        style={{ transformOrigin: "0% 50%" }}
        className="h-full w-full rounded-full bg-[var(--text-primary)]"
      />
    </div>
  );
}

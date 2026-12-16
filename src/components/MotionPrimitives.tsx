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
      transition={{ duration: 0.5, delay, ease: APPLE_EASE }}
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
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3D Levitating Solid Card — zero shadows, zero transparency, zero gradients.
 * Achieves tactile 3D floating depth via solid bottom bevel, gentle continuous bob,
 * and interactive 3D perspective tilt on hover.
 */
export function Floating3DCard({
  children,
  className = "",
  variant = "surface",
  floatOffset = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "surface" | "accent" | "dark" | "hero";
  floatOffset?: number;
  id?: string;
}) {
  const variantClass =
    variant === "accent"
      ? "bento-3d-accent"
      : variant === "dark"
      ? "bento-3d-dark"
      : variant === "hero"
      ? "bento-3d-hero-card"
      : "bento-3d-card";

  const duration = 4.4 + (floatOffset % 3) * 0.55;
  const delay = (floatOffset % 5) * 0.25;

  return (
    <motion.div
      id={id}
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{
        y: -10,
        rotateX: 4,
        rotateY: -3,
        transition: APPLE_SPRING,
      }}
      whileTap={{ y: -2, scale: 0.99 }}
      style={{ transformPerspective: 1000, transformStyle: "preserve-3d" }}
      className={`${variantClass} ${className}`}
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
    <div className="h-[5px] flex-1 rounded-full bg-[var(--pill-bg)] overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: level / 100 }}
        viewport={APPLE_VIEWPORT}
        transition={{ duration: 0.7, delay, ease: APPLE_EASE }}
        style={{ transformOrigin: "0% 50%" }}
        className="h-full w-full rounded-full bg-[var(--accent)]"
      />
    </div>
  );
}

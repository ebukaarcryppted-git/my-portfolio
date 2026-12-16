"use client";

import React from "react";

export const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 38,
  mass: 0.85,
};

/**
 * Stationary wrapper — zero bouncing, zero bobbing, zero scroll jump.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function HeroItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

/**
 * Stationary Flat Bento Card — zero bounce, zero 3D bottom ledge, strictly 5-color palette.
 */
export function BentoCard({
  children,
  className = "",
  variant = "surface",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "surface" | "ice" | "steel" | "prussian" | "navy";
  id?: string;
}) {
  const variantClass =
    variant === "ice"
      ? "bento-flat-ice"
      : variant === "steel"
      ? "bento-flat-steel"
      : variant === "prussian"
      ? "bento-flat-prussian"
      : variant === "navy"
      ? "bento-flat-navy"
      : "bento-flat-card";

  return (
    <div id={id} className={`${variantClass} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Stationary Flat Meter Bar using the 5-color palette.
 */
export function SpringMeter({ level }: { level: number; delay?: number }) {
  return (
    <div className="h-[6px] flex-1 rounded-full bg-[#B3CFE5] dark:bg-[#0A1931] border border-[#4A7FA7] overflow-hidden">
      <div
        style={{ width: `${level}%` }}
        className="h-full rounded-full bg-[#1A3D63] dark:bg-[#B3CFE5]"
      />
    </div>
  );
}

"use client";

import React from "react";
import { profileData } from "@/data/portfolio";

interface AvailabilityBadgeProps {
  showLocation?: boolean;
  onDark?: boolean;
}

export function AvailabilityBadge({
  showLocation = false,
  onDark = false,
}: AvailabilityBadgeProps) {
  return (
    <div
      className={`inline-flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1 max-w-full px-4 py-1.5 rounded-full border-2 text-[11.5px] sm:text-[12px] leading-snug tracking-[0.01em] ${
        onDark
          ? "bg-[#323A47] border-[#475263] text-white"
          : "bg-[var(--surface-1)] border-[var(--border-solid)] text-[var(--text-primary)]"
      }`}
    >
      <span>{profileData.availability}</span>

      {showLocation && (
        <>
          <span
            className={`hidden sm:inline-block h-3 w-[1.5px] ${
              onDark ? "bg-[#5B677C]" : "bg-[var(--border-strong)]"
            }`}
            aria-hidden="true"
          />
          <span className={onDark ? "text-[#B8C2D4]" : "text-[var(--text-secondary)]"}>
            {profileData.location}
          </span>
        </>
      )}
    </div>
  );
}

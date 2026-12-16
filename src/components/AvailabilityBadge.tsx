"use client";

import React from "react";
import { profileData } from "@/data/portfolio";

interface AvailabilityBadgeProps {
  showLocation?: boolean;
}

export function AvailabilityBadge({
  showLocation = false,
}: AvailabilityBadgeProps) {
  return (
    <div className="inline-flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1 max-w-full px-3 sm:px-3.5 py-1.5 rounded-xl border border-[#30D158]/30 bg-[#30D158]/[0.07] dark:bg-[#30D158]/[0.1] backdrop-blur-md shadow-[0_2px_14px_rgba(48,209,88,0.08)] text-[11px] sm:text-[12px] leading-snug tracking-[0.01em]">
      <span className="inline-flex items-center gap-2">
        <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#30D158] opacity-55" />
          <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#30D158]" />
        </span>

        <span className="text-[var(--text-primary)]">
          {profileData.availability}
        </span>
      </span>

      {showLocation && (
        <>
          <span
            className="hidden sm:inline-block h-3 w-[1px] bg-[#30D158]/30"
            aria-hidden="true"
          />
          <span className="text-[var(--text-secondary)]">
            {profileData.location}
          </span>
        </>
      )}
    </div>
  );
}

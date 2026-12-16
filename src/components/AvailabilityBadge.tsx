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
    <div className="apple-glass-pill inline-flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1 max-w-full px-3.5 sm:px-4 py-1.5 text-[11.5px] sm:text-[12px] leading-snug tracking-[0.01em]">
      <span className="text-[var(--text-primary)]">
        {profileData.availability}
      </span>

      {showLocation && (
        <>
          <span
            className="hidden sm:inline-block h-3 w-[1px] bg-[var(--hairline-strong)]"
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

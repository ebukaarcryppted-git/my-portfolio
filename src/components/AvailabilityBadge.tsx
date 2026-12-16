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
      className={`inline-flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1 max-w-full px-4 py-1.5 rounded-full border text-[11.5px] sm:text-[12px] leading-snug tracking-[0.01em] ${
        onDark
          ? "bg-[#1A3D63] border-[#4A7FA7] text-[#F6FAFD]"
          : "bg-[#0A1931] border-[#4A7FA7] text-[#F6FAFD]"
      }`}
    >
      <span>{profileData.availability}</span>

      {showLocation && (
        <>
          <span
            className="hidden sm:inline-block h-3 w-[1.5px] bg-[#4A7FA7]"
            aria-hidden="true"
          />
          <span className="text-[#B3CFE5]">{profileData.location}</span>
        </>
      )}
    </div>
  );
}

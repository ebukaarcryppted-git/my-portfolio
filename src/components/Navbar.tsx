"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  Globe,
  Menu,
  Moon,
  Sun,
  Video,
  X,
} from "lucide-react";
import { profileData } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

interface NavbarProps {
  activePage: "web2" | "web3";
}

export function Navbar({ activePage }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks =
    activePage === "web2"
      ? [
          { label: "Specialties", href: "#specialties" },
          { label: "Workflow", href: "#workflow" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ]
      : [
          { label: "Organizations", href: "#organizations" },
          { label: "Focus", href: "#focus" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ];

  return (
    <header className="sticky top-0 z-50 bg-[var(--page-bg)] border-b border-[var(--border-strong)]">
      <div className="w-full max-w-[1560px] mx-auto px-3 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Lowercase Wordmark */}
        <Link
          href={activePage === "web2" ? "/" : "/web3"}
          className="font-heading lowercase text-[16.5px] sm:text-[20px] tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          {profileData.displayName}
        </Link>

        {/* Image-1 Style Capsule Track Switcher */}
        <nav
          aria-label="Switch portfolio track"
          className="capsule-track !p-1 !gap-1 sm:!p-[5px] sm:!gap-1.5 shrink-0"
        >
          <Link
            href="/"
            title="Web2 · Video Portfolio"
            className={
              activePage === "web2"
                ? "capsule-pill-active inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 text-[11.5px] sm:text-[12.5px] whitespace-nowrap"
                : "capsule-circle-slot px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11.5px] sm:text-[12px] gap-1 sm:gap-1.5 whitespace-nowrap"
            }
          >
            <Video className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span>Web2</span>
          </Link>

          <Link
            href="/web3"
            title="Web3 · Partnerships Portfolio"
            className={
              activePage === "web3"
                ? "capsule-pill-active inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 text-[11.5px] sm:text-[12.5px] whitespace-nowrap"
                : "capsule-circle-slot px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11.5px] sm:text-[12px] gap-1 sm:gap-1.5 whitespace-nowrap"
            }
          >
            <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span>Web3</span>
          </Link>
        </nav>

        {/* Desktop Links + Image-1 Style Action Capsule */}
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <div className="flex items-center gap-5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Image-1 Capsule Dock: Expanded Resume Pill + Circular Theme Slot */}
          <div className="capsule-track">
            <a
              href={profileData.resumeUrl}
              download="Ebuka-Chinemerem-Resume.pdf"
              className="capsule-pill-active inline-flex items-center gap-2 px-4 py-1.5 text-[12.5px] whitespace-nowrap"
            >
              <ArrowDownToLine className="w-3.5 h-3.5 shrink-0" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="capsule-circle-slot w-8 h-8"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Capsule Controls */}
        <div className="flex md:hidden capsule-track !p-1 !gap-1 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="capsule-circle-slot w-7 h-7"
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="capsule-pill-active w-8 h-7 inline-flex items-center justify-center"
          >
            {mobileOpen ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <Menu className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Stationary Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-strong)] bg-[#0A1931] text-[#F6FAFD]">
          <div className="px-4 py-4 space-y-3">
            <div className="flex flex-col">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#F6FAFD] border-b border-[#1A3D63] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="capsule-track w-full justify-between">
              <a
                href={profileData.resumeUrl}
                download="Ebuka-Chinemerem-Resume.pdf"
                className="capsule-pill-active inline-flex items-center justify-center gap-2 flex-1 py-2.5 text-[14px]"
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

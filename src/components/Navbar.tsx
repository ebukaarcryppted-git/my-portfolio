"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  Globe,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Video,
  X,
} from "lucide-react";
import { profileData } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export type PortfolioPageId = "web2" | "ai" | "web3";

interface NavbarProps {
  activePage: PortfolioPageId;
}

const PAGE_TABS: {
  id: PortfolioPageId;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "web2", label: "Video Editor", href: "/", icon: Video },
  { id: "ai", label: "AI Video Creator", href: "/ai-video/", icon: Sparkles },
  { id: "web3", label: "Web3", href: "/web3/", icon: Globe },
];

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
      : activePage === "ai"
      ? [
          { label: "AI Projects", href: "#projects" },
          { label: "Pipeline", href: "#pipeline" },
          { label: "Contact", href: "#contact" },
        ]
      : [
          { label: "Organizations", href: "#organizations" },
          { label: "Focus", href: "#focus" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ];

  const brandHref =
    activePage === "web2"
      ? "/"
      : activePage === "ai"
      ? "/ai-video/"
      : "/web3/";

  return (
    <header className="sticky top-0 z-50 bg-[var(--page-bg)] border-b border-[var(--border-strong)]">
      <div className="w-full max-w-[1560px] mx-auto px-3 sm:px-8 lg:px-12 py-2.5 md:py-0 md:h-16 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
        {/* Top Row on Mobile / Left Cluster on Desktop: ebukaar + 3-Page Switcher right beside ebukaar */}
        <div className="flex items-center justify-between md:justify-start gap-3 sm:gap-5">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              href={brandHref}
              className="font-heading lowercase text-[18px] sm:text-[20px] tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap shrink-0"
            >
              {profileData.displayName}
            </Link>

            {/* Desktop 3-Page Capsule Switcher positioned directly beside ebukaar */}
            <nav
              aria-label="Switch portfolio page"
              className="hidden md:inline-flex capsule-track shrink-0"
            >
              {PAGE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activePage === tab.id;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    className={
                      isActive
                        ? "capsule-pill-active inline-flex items-center gap-2 px-4 py-1.5 text-[12.5px] whitespace-nowrap"
                        : "capsule-circle-slot px-3.5 py-1.5 text-[12px] gap-1.5 whitespace-nowrap"
                    }
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Mobile Capsule Controls on Right of Row 1 */}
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

        {/* Mobile 3-Page Capsule Switcher Row (Full Labels, Swipeable if Ultra-Narrow, Zero Clipping) */}
        <nav
          aria-label="Switch portfolio page"
          className="flex md:hidden capsule-track !p-1 !gap-1 w-full justify-between overflow-x-auto no-scrollbar"
        >
          {PAGE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activePage === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={
                  isActive
                    ? "capsule-pill-active flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-[11.5px] whitespace-nowrap"
                    : "capsule-circle-slot flex-1 px-2.5 py-1.5 text-[11.5px] gap-1 whitespace-nowrap"
                }
              >
                <Icon className="w-3 h-3 shrink-0" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Side: Section Links + Action Capsule */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0">
          <div className="hidden xl:flex items-center gap-5">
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

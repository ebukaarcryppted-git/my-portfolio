"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, Menu, Moon, Sun, X } from "lucide-react";
import { profileData } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export type PortfolioPageId = "web2" | "ai" | "evaluator" | "web3";

interface NavbarProps {
  activePage: PortfolioPageId;
}

const PAGE_TABS: {
  id: PortfolioPageId;
  label: string;
  href: string;
}[] = [
  { id: "web2", label: "Video Editor", href: "/" },
  { id: "ai", label: "AI Video Creator", href: "/ai-video/" },
  { id: "evaluator", label: "AI Training & Evaluator", href: "/ai-evaluator/" },
  { id: "web3", label: "Web3", href: "/web3/" },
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
      : activePage === "evaluator"
      ? [
          { label: "Capabilities", href: "#capabilities" },
          { label: "Methodology", href: "#methodology" },
          { label: "Experience", href: "#experience" },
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
      : activePage === "evaluator"
      ? "/ai-evaluator/"
      : "/web3/";

  const activeResumeUrl =
    activePage === "evaluator"
      ? profileData.aiEvaluatorResumeUrl
      : profileData.resumeUrl;

  const activeResumeFilename =
    activePage === "evaluator"
      ? "Ebuka-Chinemerem-AI-Evaluator-CV.pdf"
      : "Ebuka-Chinemerem-Resume.pdf";

  return (
    <header className="sticky top-0 z-50 bg-[var(--page-bg)] border-b border-[var(--border-strong)]">
      <div className="w-full max-w-[1560px] mx-auto px-3 sm:px-8 lg:px-12 py-2.5 lg:py-0 lg:h-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-4">
        {/* Top Row on Mobile/Tablet / Left Cluster on Desktop: ebukaar + Icon-Free 4-Page Switcher */}
        <div className="flex items-center justify-between lg:justify-start gap-3 sm:gap-5">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              href={brandHref}
              className="font-heading lowercase text-[18px] sm:text-[20px] tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap shrink-0"
            >
              {profileData.displayName}
            </Link>

            {/* Desktop 4-Page Capsule Switcher (No Icons) */}
            <nav
              aria-label="Switch portfolio page"
              className="hidden lg:inline-flex capsule-track shrink-0"
            >
              {PAGE_TABS.map((tab) => {
                const isActive = activePage === tab.id;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    className={
                      isActive
                        ? "capsule-pill-active inline-flex items-center justify-center px-3.5 py-1.5 text-[12px] whitespace-nowrap"
                        : "capsule-circle-slot px-3 py-1.5 text-[12px] whitespace-nowrap"
                    }
                  >
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Mobile & Tablet Capsule Controls on Right of Row 1 */}
          <div className="flex lg:hidden capsule-track !p-1 !gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="capsule-circle-slot w-8 h-8"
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
              className="capsule-pill-active w-9 h-8 inline-flex items-center justify-center"
            >
              {mobileOpen ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                <Menu className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile (2x2 Bento Pill Grid) & Tablet (1x4 Bar) 4-Page Capsule Switcher (No Icons, Zero Horizontal Scroll) */}
        <nav
          aria-label="Switch portfolio page"
          className="capsule-track grid grid-cols-2 sm:flex lg:hidden rounded-[20px] sm:rounded-full p-1 gap-1 w-full"
        >
          {PAGE_TABS.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={
                  isActive
                    ? "capsule-pill-active sm:flex-1 inline-flex items-center justify-center px-2.5 sm:px-3 py-1.5 min-h-[34px] text-[11.5px] sm:text-[12px] leading-tight text-center sm:whitespace-nowrap"
                    : "capsule-circle-slot sm:flex-1 px-2.5 sm:px-3 py-1.5 min-h-[34px] text-[11.5px] sm:text-[12px] leading-tight text-center sm:whitespace-nowrap"
                }
              >
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Side: Section Links + Action Capsule */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
          <div className="hidden xl:flex items-center gap-4">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="capsule-track">
            <a
              href={activeResumeUrl}
              download={activeResumeFilename}
              className="capsule-pill-active inline-flex items-center gap-2 px-3.5 py-1.5 text-[12px] whitespace-nowrap"
            >
              <ArrowDownToLine className="w-3.5 h-3.5 shrink-0" />
              <span>{activePage === "evaluator" ? "Eval CV" : "Resume"}</span>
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

      {/* Stationary Mobile/Tablet Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-strong)] bg-[#0A1931] text-[#F6FAFD]">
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
                href={activeResumeUrl}
                download={activeResumeFilename}
                className="capsule-pill-active inline-flex items-center justify-center gap-2 flex-1 py-2.5 text-[14px]"
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>
                  {activePage === "evaluator"
                    ? "Download AI Evaluator CV (PDF)"
                    : "Download Resume (PDF)"}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

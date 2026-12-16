"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, Menu, Moon, Sun, X } from "lucide-react";
import { profileData } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { APPLE_EASE, APPLE_SPRING } from "@/components/MotionPrimitives";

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
    <header className="sticky top-0 z-50 backdrop-blur-2xl bg-[var(--page-bg)]/80 border-b border-[var(--hairline)]">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Minimal Wordmark in lowercase */}
        <Link
          href={activePage === "web2" ? "/" : "/web3"}
          className="font-heading lowercase text-[17px] sm:text-[19px] tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          {profileData.displayName}
        </Link>

        {/* Native iOS / macOS Segmented Page Switcher with Spring Sliding Pill */}
        <nav
          aria-label="Switch portfolio track"
          className="relative inline-flex items-center p-[3px] rounded-full bg-[var(--pill-bg)] shrink-0"
        >
          <Link
            href="/"
            className={`relative z-10 px-3 sm:px-4 py-1.5 sm:py-1 rounded-full text-[12px] sm:text-[12.5px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors ${
              activePage === "web2"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {activePage === "web2" && (
              <motion.span
                layoutId="nav-track-pill"
                transition={APPLE_SPRING}
                style={{
                  backgroundColor: "var(--pill-active-bg)",
                  boxShadow: "var(--pill-active-shadow)",
                }}
                className="absolute inset-0 -z-10 rounded-full"
              />
            )}
            Web2 <span className="hidden sm:inline opacity-60">· Video</span>
          </Link>

          <Link
            href="/web3"
            className={`relative z-10 px-3 sm:px-4 py-1.5 sm:py-1 rounded-full text-[12px] sm:text-[12.5px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors ${
              activePage === "web3"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {activePage === "web3" && (
              <motion.span
                layoutId="nav-track-pill"
                transition={APPLE_SPRING}
                style={{
                  backgroundColor: "var(--pill-active-bg)",
                  boxShadow: "var(--pill-active-shadow)",
                }}
                className="absolute inset-0 -z-10 rounded-full"
              />
            )}
            Web3{" "}
            <span className="hidden sm:inline opacity-60">· Partnerships</span>
          </Link>
        </nav>

        {/* Desktop Links + Resume + Theme Switch */}
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <div className="flex items-center gap-5">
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

          <div className="flex items-center gap-2">
            <motion.a
              whileTap={{ scale: 0.96 }}
              href={profileData.resumeUrl}
              download="Ebuka-Chinemerem-Resume.pdf"
              className="apple-pill-secondary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] whitespace-nowrap"
            >
              <ArrowDownToLine className="w-3.5 h-3.5 opacity-75" />
              <span>Resume</span>
            </motion.a>

            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="w-8 h-8 rounded-full bg-[var(--pill-bg)] hover:bg-[var(--surface-2)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Controls (40px touch-friendly targets) */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="w-9 h-9 rounded-full bg-[var(--pill-bg)] flex items-center justify-center text-[var(--text-secondary)]"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="w-9 h-9 rounded-full bg-[var(--pill-bg)] flex items-center justify-center text-[var(--text-secondary)]"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Animated Minimal Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: APPLE_EASE }}
            className="md:hidden overflow-hidden border-t border-[var(--hairline)] bg-[var(--page-bg)]/95 backdrop-blur-2xl"
          >
            <div className="px-4 py-4 space-y-3">
              <div className="flex flex-col">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-[15px] font-medium text-[var(--text-primary)] border-b border-[var(--hairline)] last:border-b-0"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <a
                href={profileData.resumeUrl}
                download="Ebuka-Chinemerem-Resume.pdf"
                className="apple-pill-primary inline-flex items-center justify-center gap-2 w-full min-h-[46px] text-[14.5px]"
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

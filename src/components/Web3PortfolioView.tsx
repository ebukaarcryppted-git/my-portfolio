"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import {
  APPLE_EASE,
  APPLE_SPRING,
  HeroItem,
  Reveal,
} from "@/components/MotionPrimitives";
import { profileData, web3Data } from "@/data/portfolio";

const FILTER_OPTIONS = [
  "All",
  "Active",
  "Networks & Alpha",
  "BTC & Collectibles",
  "Community",
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

export function Web3PortfolioView() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const filteredOrgs = web3Data.experience.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Active") return item.active;
    return item.sector === filter;
  });

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="web3" />

      <main>
        {/* ================= HERO (Wide Split Canvas) ================= */}
        <section className="pt-8 sm:pt-16 lg:pt-20 pb-12 sm:pb-20">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            {/* Top-Right Apple Glassmorphism Availability Pill */}
            <HeroItem delay={0} className="flex justify-end mb-6 sm:mb-10">
              <AvailabilityBadge showLocation />
            </HeroItem>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-end">
              {/* Left 7 Cols: Monumental Headline + CTAs */}
              <div className="lg:col-span-7">
                <HeroItem delay={0.07}>
                  <h1>
                    <span className="block font-display text-[clamp(1.6rem,5.6vw,4.15rem)] tracking-[0.01em] leading-[1.08] text-[var(--text-primary)]">
                      Business Development,
                    </span>
                    <span className="block font-heading text-[clamp(1.25rem,3.1vw,2.75rem)] tracking-[-0.01em] leading-[1.18] text-[var(--text-tertiary)] mt-2.5 sm:mt-3">
                      Collaboration &amp; Partnership Manager.
                    </span>
                  </h1>
                </HeroItem>

                {/* Clean Apple Pill Actions (Thumb-Friendly Grid on Mobile) */}
                <HeroItem delay={0.2}>
                  <div className="mt-7 sm:mt-9 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      href="#contact"
                      className="apple-pill-primary col-span-2 sm:col-span-1 inline-flex items-center justify-center px-6 min-h-[46px] text-[14.5px]"
                    >
                      Get in touch
                    </motion.a>

                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      href={profileData.resumeUrl}
                      download="Ebuka-Chinemerem-Resume.pdf"
                      className="apple-pill-secondary inline-flex items-center justify-center gap-1.5 px-4 sm:px-6 min-h-[46px] text-[13.5px] sm:text-[14.5px] whitespace-nowrap"
                    >
                      <ArrowDownToLine className="w-4 h-4 opacity-75 shrink-0" />
                      <span>Resume</span>
                    </motion.a>

                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      href="https://x.com/ebukaarcryppted"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-pill-secondary inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 min-h-[46px] text-[13.5px] sm:text-[14.5px] whitespace-nowrap"
                    >
                      <span className="sm:hidden">X Profile</span>
                      <span className="hidden sm:inline">@ebukaarcryppted</span>
                      <ArrowUpRight className="w-4 h-4 opacity-75 shrink-0" />
                    </motion.a>
                  </div>
                </HeroItem>
              </div>

              {/* Right 5 Cols: Biography + Squircle Logo Dock */}
              <div className="lg:col-span-5 space-y-6">
                {web3Data.shortBio.trim().length > 0 && (
                  <HeroItem delay={0.13}>
                    <p className="text-[15.5px] sm:text-[17px] leading-[1.65] text-[var(--text-secondary)]">
                      {web3Data.shortBio}
                    </p>
                  </HeroItem>
                )}

                <HeroItem delay={0.19}>
                  <div>
                    <p className="text-[12.5px] font-medium text-[var(--text-tertiary)] mb-3">
                      Organizations &amp; ecosystems
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {web3Data.experience.map((org) => (
                        <motion.a
                          key={org.id}
                          href={`#org-${org.id}`}
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.96 }}
                          transition={APPLE_SPRING}
                          title={`${org.company} — ${org.role}`}
                          className="group relative w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] overflow-hidden border border-[var(--hairline)] bg-black shadow-sm hover:shadow-md"
                        >
                          <img
                            src={org.logo}
                            alt={`${org.company} logo`}
                            className="w-full h-full object-cover"
                          />
                        </motion.a>
                      ))}

                      <a
                        href="#organizations"
                        className="inline-flex items-center justify-center h-11 sm:h-12 px-3.5 rounded-[14px] border border-dashed border-[var(--hairline-strong)] bg-[var(--surface-1)] text-[12.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                      >
                        and More
                      </a>
                    </div>
                  </div>
                </HeroItem>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TRACK RECORD BENTO (Full Wide Canvas) ================= */}
        <section className="pb-16 sm:pb-24">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {web3Data.stats.map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={idx * 0.06}
                  className={idx === 0 ? "col-span-2 sm:col-span-1" : ""}
                >
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={APPLE_SPRING}
                    className="bento-card p-5 sm:p-7 flex flex-col justify-between min-h-[140px] sm:min-h-[164px] h-full"
                  >
                    <div className="font-display text-[1.85rem] sm:text-[2.55rem] tracking-[0.01em] leading-none tabular-nums">
                      {stat.value}
                    </div>
                    <div className="mt-4 sm:mt-6">
                      <div className="font-heading text-[14px] sm:text-[15px] tracking-normal">
                        {stat.label}
                      </div>
                      <p className="text-[12.5px] sm:text-[13px] text-[var(--text-secondary)] mt-1 leading-snug">
                        {stat.detail}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ORGANIZATIONS & ECOSYSTEMS GRID ================= */}
        <section
          id="organizations"
          className="py-16 sm:py-24 border-t border-[var(--hairline)] scroll-mt-14"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
              <div className="shrink-0">
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                  Ecosystems
                </p>
                <h2 className="font-heading text-[1.75rem] sm:text-[2.5rem] tracking-[-0.01em] leading-[1.12]">
                  Organizations &amp;{" "}
                  <span className="text-[var(--text-tertiary)]">
                    communities.
                  </span>
                </h2>
              </div>

              {/* Native iOS Segmented Filter with Smooth Horizontal Touch Scroll on Mobile */}
              <div className="relative inline-flex flex-nowrap items-center p-[3px] rounded-full bg-[var(--pill-bg)] overflow-x-auto no-scrollbar snap-x max-w-full shrink-0 self-start lg:self-auto">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={`relative z-10 snap-start px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      filter === option
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {filter === option && (
                      <motion.span
                        layoutId="web3-org-filter-pill"
                        transition={APPLE_SPRING}
                        style={{
                          backgroundColor: "var(--pill-active-bg)",
                          boxShadow: "var(--pill-active-shadow)",
                        }}
                        className="absolute inset-0 -z-10 rounded-full"
                      />
                    )}
                    {option}
                  </button>
                ))}
              </div>
            </Reveal>

            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
            >
              <AnimatePresence mode="popLayout">
                {filteredOrgs.map((org) => (
                  <motion.article
                    layout
                    key={org.id}
                    id={`org-${org.id}`}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="bento-card p-5 sm:p-6 flex flex-col justify-between sm:min-h-[268px] scroll-mt-20"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[15px] sm:rounded-[16px] overflow-hidden border border-[var(--hairline)] bg-black shrink-0 shadow-sm">
                          <img
                            src={org.logo}
                            alt={`${org.company} logo`}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {org.active ? (
                          <span className="apple-glass-pill inline-flex items-center px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--text-primary)]">
                            Active
                          </span>
                        ) : (
                          <span className="text-[12px] text-[var(--text-tertiary)] tabular-nums pt-1">
                            {org.duration}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-[17px] tracking-normal">
                          {org.company}
                        </h3>
                        {org.website && (
                          <a
                            href={org.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${org.company}`}
                            className="text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors shrink-0 p-1 -mr-1"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      <p className="text-[13.5px] text-[var(--text-secondary)] mt-1 leading-snug">
                        {org.role}
                      </p>

                      {org.badgeMetric && (
                        <div className="apple-glass-pill mt-3 inline-block px-3 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                          {org.badgeMetric}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[var(--hairline)] space-y-1 text-[12px] text-[var(--text-tertiary)] tabular-nums">
                      <div className="text-[var(--text-secondary)] font-medium">
                        {org.period}
                      </div>
                      <div>
                        {org.employmentType} · {org.locationType}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ================= CORE FOCUS AREAS ================= */}
        <section
          id="focus"
          className="py-16 sm:py-24 border-t border-[var(--hairline)] scroll-mt-14"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="max-w-[640px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Core Focus
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12]">
                Growth built on{" "}
                <span className="text-[var(--text-tertiary)]">
                  trusted relationships.
                </span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
              {web3Data.pillars.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={APPLE_SPRING}
                    className="bento-card p-5 sm:p-8 flex flex-col justify-between sm:min-h-[210px] h-full"
                  >
                    <div>
                      <h3 className="font-heading text-[18.5px] sm:text-[20px] tracking-normal mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] leading-[1.55] text-[var(--text-secondary)]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[var(--hairline)] flex flex-wrap gap-1.5">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[var(--pill-bg)] text-[11.5px] font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE TIMELINE ================= */}
        <section
          id="experience"
          className="py-16 sm:py-24 border-t border-[var(--hairline)] scroll-mt-14"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                  Experience
                </p>
                <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12]">
                  Role history.
                </h2>
              </div>

              <a
                href={profileData.resumeUrl}
                download="Ebuka-Chinemerem-Resume.pdf"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--accent)] hover:underline"
              >
                <span>Download resume</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </Reveal>

            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {web3Data.experience.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.04}>
                  <div className="py-6 sm:py-7 space-y-3.5 sm:space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                      <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                        <div className="w-11 h-11 rounded-[12px] overflow-hidden border border-[var(--hairline)] bg-black shrink-0 mt-0.5 sm:mt-0">
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-heading text-[15.5px] sm:text-[16px] tracking-normal leading-snug">
                              {exp.role}
                            </h3>
                            {exp.active && (
                              <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                                Active
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-1.5 text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] mt-0.5">
                            <span className="font-medium text-[var(--text-primary)]">
                              {exp.company}
                            </span>
                            <span className="opacity-40">·</span>
                            <span>{exp.employmentType}</span>
                            <span className="opacity-40">·</span>
                            <span>{exp.locationType}</span>
                            {exp.website && (
                              <>
                                <span className="opacity-40">·</span>
                                <a
                                  href={exp.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 text-[var(--accent)] hover:underline"
                                >
                                  <span>{exp.handle || exp.website}</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </a>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:block items-center justify-between sm:text-right text-[12.5px] sm:text-[13px] tabular-nums pl-0 sm:pl-0 shrink-0">
                        <div className="font-medium text-[var(--text-primary)]">
                          {exp.period}
                        </div>
                        <div className="text-[var(--text-tertiary)]">
                          {exp.duration}
                        </div>
                      </div>
                    </div>

                    {/* Optional Highlight Block (full width on mobile, indented on desktop) */}
                    {(exp.summary ||
                      (exp.highlights && exp.highlights.length > 0)) && (
                      <div className="pl-0 sm:pl-[3.75rem] space-y-2.5 max-w-[740px]">
                        {exp.badgeMetric && (
                          <div className="apple-glass-pill inline-flex items-center px-3 py-1 text-[11.5px] sm:text-[12px] font-medium text-[var(--text-primary)]">
                            {exp.badgeMetric}
                          </div>
                        )}
                        {exp.summary && (
                          <p className="text-[14px] sm:text-[14.5px] text-[var(--text-secondary)] leading-relaxed">
                            {exp.summary}
                          </p>
                        )}
                        {exp.highlights && exp.highlights.length > 0 && (
                          <ul className="space-y-1.5">
                            {exp.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[var(--text-secondary)]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-tertiary)] mt-2 shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <ContactSection
          mode="web3"
          title={web3Data.ctaTitle}
          subtitle={web3Data.ctaCopy}
        />
      </main>
    </div>
  );
}

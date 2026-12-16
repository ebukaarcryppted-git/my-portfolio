"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownCircle,
  ArrowDownToLine,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import {
  APPLE_EASE,
  APPLE_SPRING,
  Floating3DCard,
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

const WEB3_HERO_CARDS = [
  {
    title: "Business Dev",
    subtitle: "Deal flow, GTM growth, founder outreach",
    tag: "BD Strategy",
  },
  {
    title: "Collaborations",
    subtitle: "Alpha activations, cross-community launches",
    tag: "Ecosystems",
  },
  {
    title: "Partnerships",
    subtitle: "Long-term partner alignment & co-marketing",
    tag: "Multi-Chain",
  },
];

export function Web3PortfolioView() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const filteredOrgs = web3Data.experience.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Active") return item.active;
    return item.sector === filter;
  });

  const getOrgSpan = (idx: number, total: number) => {
    if (total === 8) {
      if (idx === 0) return "sm:col-span-2 lg:col-span-6";
      if (idx === 1 || idx === 2) return "sm:col-span-1 lg:col-span-3";
      if (idx === 3 || idx === 4 || idx === 5) return "sm:col-span-1 lg:col-span-4";
      return "sm:col-span-1 lg:col-span-6";
    }
    if (total === 3 && idx === 0) return "sm:col-span-2 lg:col-span-6";
    if (total === 3) return "sm:col-span-1 lg:col-span-3";
    return "sm:col-span-1 lg:col-span-4";
  };

  const getFocusSpan = (idx: number) => {
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    if (idx === 2) return "md:col-span-5";
    return "md:col-span-7";
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="web3" />

      <main>
        {/* ================= REFERENCE-INSPIRED FRAMED HERO ================= */}
        <section className="pt-6 sm:pt-10 pb-12 sm:pb-16">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="rounded-[28px] sm:rounded-[34px] border-2 border-[var(--border-solid)] bg-[var(--surface-1)] overflow-hidden">
              {/* Top Solid Charcoal Hero Stage */}
              <div className="bg-[var(--surface-contrast)] text-white p-5 sm:p-10 lg:p-12 xl:p-14">
                {/* Top-Right Solid Availability Pill */}
                <HeroItem delay={0} className="flex justify-end mb-7 sm:mb-10">
                  <AvailabilityBadge showLocation onDark />
                </HeroItem>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
                  {/* Left 6 Cols: Badge, Headline, Bio, Solid White Action Capsule & Quick Links */}
                  <div className="lg:col-span-6 space-y-6">
                    <HeroItem delay={0.05}>
                      <span className="inline-block px-4 py-1.5 rounded-xl bg-[var(--accent)] text-white text-[12px] font-medium tracking-wide">
                        Web3 · BD &amp; Partnerships
                      </span>
                    </HeroItem>

                    <HeroItem delay={0.09}>
                      <h1>
                        <span className="block font-display text-[clamp(1.6rem,4.3vw,3.35rem)] tracking-[0.01em] leading-[1.08] text-white">
                          Business Development,
                        </span>
                        <span className="block font-heading text-[clamp(1.2rem,2.4vw,2.05rem)] leading-[1.22] text-[#B8C2D4] mt-2.5">
                          Collaboration &amp; Partnership Manager.
                        </span>
                      </h1>
                    </HeroItem>

                    {web3Data.shortBio.trim().length > 0 && (
                      <HeroItem delay={0.14}>
                        <p className="text-[14.5px] sm:text-[16px] leading-[1.65] text-[#CBD3E2] max-w-[600px]">
                          {web3Data.shortBio}
                        </p>
                      </HeroItem>
                    )}

                    {/* Reference-Inspired Solid White Action Capsule Bar */}
                    <HeroItem delay={0.19}>
                      <div className="rounded-[22px] sm:rounded-full bg-[#FFFFFF] text-[#14171D] border-2 border-[#D5D9E2] p-2.5 sm:pl-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-6 px-2 sm:px-0 py-1 sm:py-0">
                          <div>
                            <div className="text-[11px] text-[#757E8F]">
                              Chains
                            </div>
                            <div className="text-[13px] font-heading text-[#14171D]">
                              BTC, ETH &amp; Multi-Chain
                            </div>
                          </div>
                          <span
                            className="hidden sm:inline-block h-7 w-[1.5px] bg-[#D5D9E2]"
                            aria-hidden="true"
                          />
                          <div>
                            <div className="text-[11px] text-[#757E8F]">
                              Timezone
                            </div>
                            <div className="text-[13px] font-heading text-[#14171D]">
                              {profileData.location}
                            </div>
                          </div>
                        </div>

                        <motion.a
                          whileTap={{ scale: 0.97 }}
                          href="#contact"
                          className="solid-pill-primary inline-flex items-center justify-center px-6 min-h-[46px] text-[14px] whitespace-nowrap shrink-0"
                        >
                          Get in touch
                        </motion.a>
                      </div>
                    </HeroItem>

                    {/* Quick Circular-Icon Actions matching reference lower links */}
                    <HeroItem delay={0.23}>
                      <div className="flex flex-wrap items-center gap-5 pt-1 text-[13.5px] text-white">
                        <a
                          href={profileData.resumeUrl}
                          download="Ebuka-Chinemerem-Resume.pdf"
                          className="inline-flex items-center gap-2 hover:text-[#B8C2D4] transition-colors"
                        >
                          <span>Download Resume</span>
                          <span className="w-6 h-6 rounded-full bg-white text-[#14171D] inline-flex items-center justify-center">
                            <ArrowDownToLine className="w-3.5 h-3.5" />
                          </span>
                        </a>

                        <a
                          href="https://x.com/ebukaarcryppted"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 hover:text-[#B8C2D4] transition-colors"
                        >
                          <span className="sm:hidden">X Profile</span>
                          <span className="hidden sm:inline">@ebukaarcryppted</span>
                          <span className="w-6 h-6 rounded-full bg-white text-[#14171D] inline-flex items-center justify-center">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </a>

                        <a
                          href="#organizations"
                          className="inline-flex items-center gap-2 hover:text-[#B8C2D4] transition-colors"
                        >
                          <span>Organizations</span>
                          <ArrowDownCircle className="w-5 h-5 text-white" />
                        </a>
                      </div>
                    </HeroItem>
                  </div>

                  {/* Right 6 Cols: Framed Coral Badge + Levitating 3D Hero Cards */}
                  <div className="lg:col-span-6 space-y-6">
                    <HeroItem delay={0.12} className="flex justify-start lg:justify-center">
                      <div className="relative inline-block">
                        <div
                          className="absolute -top-2 -right-2 inset-0 rounded-[18px] border-2 border-white pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="relative rounded-[18px] bg-[#E88479] text-white px-6 py-3 font-heading text-[16px] sm:text-[18px] tracking-normal">
                          Core Focus
                        </div>
                      </div>
                    </HeroItem>

                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
                      {WEB3_HERO_CARDS.map((card, idx) => (
                        <Floating3DCard
                          key={card.title}
                          variant="hero"
                          floatOffset={idx}
                          className="p-5 flex flex-col justify-between min-h-[168px]"
                        >
                          <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-[#242A34] border border-[#475263] text-[11px] text-[#E88479] mb-4">
                              {card.tag}
                            </span>
                            <h3 className="font-heading text-[16px] text-white leading-snug">
                              {card.title}
                            </h3>
                          </div>
                          <p className="text-[12.5px] text-[#B8C2D4] mt-3 leading-relaxed">
                            {card.subtitle}
                          </p>
                        </Floating3DCard>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Contrasting Solid Dock Bar with 8 Real Logos + "and More" */}
              <div className="bg-[var(--surface-1)] border-t-2 border-[var(--border-solid)] px-5 sm:px-10 lg:px-12 xl:px-14 py-6 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <div className="px-4 py-2.5 rounded-2xl bg-[var(--page-bg)] border-2 border-[var(--border-solid)]">
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      Web3 Track Record
                    </div>
                    <div className="font-heading text-[15px] text-[var(--text-primary)]">
                      16 Organizations · 6+ Yrs
                    </div>
                  </div>
                </div>

                {/* Logo Dock Row */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  {web3Data.experience.map((org) => (
                    <motion.a
                      key={org.id}
                      href={`#org-${org.id}`}
                      whileHover={{ y: -4, scale: 1.06 }}
                      whileTap={{ scale: 0.96 }}
                      transition={APPLE_SPRING}
                      title={`${org.company} — ${org.role}`}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] overflow-hidden border-2 border-[var(--border-solid)] hover:border-[var(--accent)] bg-black"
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
                    className="inline-flex items-center justify-center h-11 sm:h-12 px-4 rounded-[14px] border-2 border-dashed border-[var(--border-strong)] bg-[var(--page-bg)] text-[12.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                  >
                    and More
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3D LEVITATING ASYMMETRIC BENTO METRICS ================= */}
        <section className="py-10 sm:py-14">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
              {web3Data.stats.map((stat, idx) => {
                const span =
                  idx === 0
                    ? "col-span-2 lg:col-span-6"
                    : "col-span-1 lg:col-span-3";
                const variant =
                  idx === 0 ? "dark" : idx === 1 ? "accent" : "surface";
                const isInverted = variant === "dark" || variant === "accent";
                return (
                  <Reveal key={stat.label} delay={idx * 0.06} className={span}>
                    <Floating3DCard
                      variant={variant}
                      floatOffset={idx}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[172px] sm:min-h-[205px] h-full"
                    >
                      <div className="font-display text-[2rem] sm:text-[3.1rem] tracking-[0.01em] leading-none tabular-nums">
                        {stat.value}
                      </div>
                      <div className="mt-6">
                        <div className="font-heading text-[15px] sm:text-[18px] tracking-normal">
                          {stat.label}
                        </div>
                        <p
                          className={`text-[12.5px] sm:text-[14px] mt-1.5 leading-snug ${
                            isInverted
                              ? "text-[#DCE4F2]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {stat.detail}
                        </p>
                      </div>
                    </Floating3DCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ORGANIZATIONS 3D BENTO MOSAIC ================= */}
        <section
          id="organizations"
          className="py-16 sm:py-24 border-t-2 border-[var(--border-solid)] scroll-mt-16"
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

              {/* Solid Segmented Filter */}
              <div className="relative inline-flex flex-nowrap items-center p-1 rounded-full bg-[var(--pill-bg)] border-2 border-[var(--border-solid)] overflow-x-auto no-scrollbar snap-x max-w-full shrink-0 self-start lg:self-auto">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={`relative z-10 snap-start px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      filter === option
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {filter === option && (
                      <motion.span
                        layoutId="web3-org-filter-pill"
                        transition={APPLE_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--pill-active-bg)] border border-[var(--border-strong)]"
                      />
                    )}
                    {option}
                  </button>
                ))}
              </div>
            </Reveal>

            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5"
            >
              <AnimatePresence mode="popLayout">
                {filteredOrgs.map((org, idx) => {
                  const isFeatured = org.id === "insightblitz";
                  return (
                    <motion.div
                      layout
                      key={org.id}
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, ease: APPLE_EASE }}
                      className={getOrgSpan(idx, filteredOrgs.length)}
                    >
                      <Floating3DCard
                        id={`org-${org.id}`}
                        variant={isFeatured ? "dark" : "surface"}
                        floatOffset={idx}
                        className="p-6 flex flex-col justify-between min-h-[250px] h-full scroll-mt-20"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-5">
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[15px] overflow-hidden border-2 border-[var(--border-solid)] bg-black shrink-0">
                              <img
                                src={org.logo}
                                alt={`${org.company} logo`}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {org.active ? (
                              <span
                                className={`px-3 py-1 rounded-full text-[11.5px] font-medium border-2 ${
                                  isFeatured
                                    ? "bg-[#323A47] border-[#475263] text-white"
                                    : "bg-[var(--page-bg)] border-[var(--border-solid)] text-[var(--text-primary)]"
                                }`}
                              >
                                Active
                              </span>
                            ) : (
                              <span className="text-[12px] text-[var(--text-tertiary)] tabular-nums pt-1">
                                {org.duration}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-heading text-[18px] tracking-normal">
                              {org.company}
                            </h3>
                            {org.website && (
                              <a
                                href={org.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${org.company}`}
                                className={`transition-colors shrink-0 p-1 -mr-1 ${
                                  isFeatured
                                    ? "text-[#B8C2D4] hover:text-white"
                                    : "text-[var(--text-tertiary)] hover:text-[var(--accent)]"
                                }`}
                              >
                                <ArrowUpRight className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          <p
                            className={`text-[13.5px] mt-1 leading-snug ${
                              isFeatured
                                ? "text-[#CBD3E2]"
                                : "text-[var(--text-secondary)]"
                            }`}
                          >
                            {org.role}
                          </p>

                          {org.badgeMetric && (
                            <div
                              className={`mt-3 inline-block px-3 py-1 rounded-full text-[11.5px] font-medium border ${
                                isFeatured
                                  ? "bg-[#323A47] border-[#475263] text-white"
                                  : "bg-[var(--page-bg)] border-[var(--border-solid)] text-[var(--text-primary)]"
                              }`}
                            >
                              {org.badgeMetric}
                            </div>
                          )}
                        </div>

                        <div
                          className={`mt-5 pt-4 border-t-2 space-y-1 text-[12px] tabular-nums ${
                            isFeatured
                              ? "border-[#3A4456] text-[#B8C2D4]"
                              : "border-[var(--border-solid)] text-[var(--text-tertiary)]"
                          }`}
                        >
                          <div
                            className={
                              isFeatured
                                ? "text-white font-medium"
                                : "text-[var(--text-secondary)] font-medium"
                            }
                          >
                            {org.period}
                          </div>
                          <div>
                            {org.employmentType} · {org.locationType}
                          </div>
                        </div>
                      </Floating3DCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ================= CORE FOCUS 3D BENTO MOSAIC ================= */}
        <section
          id="focus"
          className="py-16 sm:py-24 border-t-2 border-[var(--border-solid)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="max-w-[680px] mb-10 sm:mb-14">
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

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {web3Data.pillars.map((pillar, idx) => (
                <Reveal
                  key={pillar.title}
                  delay={idx * 0.06}
                  className={getFocusSpan(idx)}
                >
                  <Floating3DCard
                    variant={idx === 0 ? "dark" : "surface"}
                    floatOffset={idx}
                    className="p-6 sm:p-8 flex flex-col justify-between min-h-[210px] h-full"
                  >
                    <div>
                      <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal mb-2.5">
                        {pillar.title}
                      </h3>
                      <p
                        className={`text-[14.5px] sm:text-[15px] leading-[1.6] ${
                          idx === 0
                            ? "text-[#CBD3E2]"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {pillar.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t-2 flex flex-wrap gap-2 ${
                        idx === 0
                          ? "border-[#3A4456]"
                          : "border-[var(--border-solid)]"
                      }`}
                    >
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full text-[11.5px] font-medium border ${
                            idx === 0
                              ? "bg-[#323A47] border-[#475263] text-white"
                              : "bg-[var(--page-bg)] border-[var(--border-solid)] text-[var(--text-secondary)]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Floating3DCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE TIMELINE 3D BENTO CARDS ================= */}
        <section
          id="experience"
          className="py-16 sm:py-24 border-t-2 border-[var(--border-solid)] scroll-mt-16"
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

            <div className="grid grid-cols-1 gap-4">
              {web3Data.experience.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.04}>
                  <Floating3DCard
                    floatOffset={idx}
                    className="p-5 sm:p-7 space-y-3.5 sm:space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                      <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                        <div className="w-11 h-11 rounded-[12px] overflow-hidden border-2 border-[var(--border-solid)] bg-black shrink-0 mt-0.5 sm:mt-0">
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-heading text-[15.5px] sm:text-[17px] tracking-normal leading-snug">
                              {exp.role}
                            </h3>
                            {exp.active && (
                              <span className="solid-status-pill px-2.5 py-0.5 text-[11px] font-medium">
                                Active
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-1.5 text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] mt-0.5">
                            <span className="font-medium text-[var(--text-primary)]">
                              {exp.company}
                            </span>
                            <span>·</span>
                            <span>{exp.employmentType}</span>
                            <span>·</span>
                            <span>{exp.locationType}</span>
                            {exp.website && (
                              <>
                                <span>·</span>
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

                      <div className="flex sm:block items-center justify-between sm:text-right text-[12.5px] sm:text-[13px] tabular-nums shrink-0">
                        <div className="font-medium text-[var(--text-primary)]">
                          {exp.period}
                        </div>
                        <div className="text-[var(--text-tertiary)]">
                          {exp.duration}
                        </div>
                      </div>
                    </div>

                    {(exp.summary ||
                      (exp.highlights && exp.highlights.length > 0)) && (
                      <div className="pl-0 sm:pl-[3.75rem] space-y-2.5 max-w-[760px]">
                        {exp.badgeMetric && (
                          <div className="solid-status-pill inline-flex items-center px-3 py-1 text-[11.5px] sm:text-[12px] font-medium">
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
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </Floating3DCard>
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

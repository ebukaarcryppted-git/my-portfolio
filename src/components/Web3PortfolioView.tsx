"use client";

import React, { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Blocks,
  ChevronDown,
  Globe,
  Handshake,
  Layers,
  Mail,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { BentoCard } from "@/components/MotionPrimitives";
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
    list: "Deal flow, GTM strategy, ecosystem outreach",
    icon: Network,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian" as const,
  },
  {
    title: "Collaborations",
    list: "Alpha activations, launch campaigns, NFTs",
    icon: Handshake,
    span: "col-span-1 sm:col-span-2",
    tone: "ice" as const,
  },
  {
    title: "Partnerships",
    list: "Partner alignment & co-marketing execution",
    icon: ShieldCheck,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian-featured" as const,
  },
  {
    title: "Multi-Chain Scope",
    list: "BTC, ETH, Robinhood, startup Web3 projects & other chains",
    icon: Blocks,
    span: "col-span-1 sm:col-span-3",
    tone: "steel" as const,
  },
  {
    title: "Community Ops",
    list: "Moderation structure, holder trust & active growth",
    icon: Users,
    span: "col-span-2 sm:col-span-3",
    tone: "prussian" as const,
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
        {/* ================= STEPPED S-CURVE CUTOUT HERO (REFERENCE LAYOUT) ================= */}
        <section className="pt-5 sm:pt-8 pb-12 sm:pb-16">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            {/* Outer #F6FAFD Showcase Frame */}
            <div className="rounded-[28px] sm:rounded-[36px] border-2 border-[#4A7FA7] bg-[#F6FAFD] text-[#0A1931] p-3 sm:p-4 lg:p-5">
              {/* Upper Deep Navy (#0A1931) Stage */}
              <div className="bg-[#0A1931] text-[#F6FAFD] rounded-t-[22px] sm:rounded-t-[26px] rounded-b-none lg:rounded-br-[26px] px-4 sm:px-9 lg:px-11 pt-5 sm:pt-8 pb-6 sm:pb-9">
                {/* Top-Right Solid Availability Pill */}
                <div className="flex justify-end mb-6 sm:mb-8">
                  <AvailabilityBadge showLocation onDark />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left 5 Columns: Graphic Badge, Headline, Bio, Solid White Capsule Bar */}
                  <div className="lg:col-span-5 space-y-5">
                    {/* Top-Left Graphic Pill Block matching reference */}
                    <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[14px] bg-[#1A3D63] border border-[#4A7FA7]">
                      <span className="w-6 h-6 rounded-full bg-[#B3CFE5] text-[#0A1931] inline-flex items-center justify-center">
                        <Globe className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-heading text-[12.5px] text-[#F6FAFD] tracking-wide">
                        Web3 · BD &amp; Partnerships
                      </span>
                    </div>

                    <h1>
                      <span className="block font-display text-[clamp(1.55rem,3.6vw,2.95rem)] tracking-[0.01em] leading-[1.08] text-[#F6FAFD]">
                        Business Development,
                      </span>
                      <span className="block font-heading text-[clamp(1.1rem,1.9vw,1.65rem)] leading-[1.26] text-[#B3CFE5] mt-2">
                        Collaboration &amp; Partnership Manager.
                      </span>
                    </h1>

                    {web3Data.shortBio.trim().length > 0 && (
                      <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#B3CFE5]">
                        {web3Data.shortBio}
                      </p>
                    )}

                    {/* Solid #F6FAFD Multi-Column Bar with Image-1 Capsule CTA */}
                    <div className="rounded-[20px] sm:rounded-full bg-[#F6FAFD] text-[#0A1931] border border-[#B3CFE5] p-2 sm:pl-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                      <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-5 px-2 sm:px-0 py-1 sm:py-0">
                        <div>
                          <div className="text-[11px] text-[#4A7FA7]">
                            Chains
                          </div>
                          <div className="text-[12.5px] font-heading text-[#0A1931] inline-flex items-center gap-1">
                            <span>BTC, ETH &amp; More</span>
                            <ChevronDown className="w-3.5 h-3.5 text-[#4A7FA7]" />
                          </div>
                        </div>
                        <span
                          className="hidden sm:inline-block h-6 w-[1px] bg-[#B3CFE5]"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="text-[11px] text-[#4A7FA7]">
                            Location
                          </div>
                          <div className="text-[12.5px] font-heading text-[#0A1931] inline-flex items-center gap-1">
                            <span>{profileData.location}</span>
                            <ChevronDown className="w-3.5 h-3.5 text-[#4A7FA7]" />
                          </div>
                        </div>
                      </div>

                      {/* Image-1 Capsule Button */}
                      <div className="capsule-track justify-between sm:justify-start">
                        <a
                          href="#contact"
                          className="capsule-pill-active w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-[13px] whitespace-nowrap"
                        >
                          <Mail className="w-3.5 h-3.5 shrink-0" />
                          <span>Get in touch</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right 7 Columns: Wire-Arch Tag + 3 Horizontal Cards + Bottom-Right Note */}
                  <div className="lg:col-span-7 space-y-5">
                    {/* Outlined Wire Loop Arch wrapping Solid Tag ("Our Special Service" style) */}
                    <div className="flex justify-center">
                      <div className="border-2 border-[#F6FAFD] border-b-0 rounded-t-[22px] px-3 pt-3 pb-4 -mb-6">
                        <div className="rounded-[14px] bg-[#4A7FA7] text-[#F6FAFD] px-5 py-2.5 font-heading text-[15px] sm:text-[16px]">
                          Core Focus
                        </div>
                      </div>
                    </div>

                    {/* 5-Card Bento Mosaic (2+2+1 on Mobile, 3 Top + 2 Wide Bottom on Tablet/Desktop) */}
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 sm:gap-3 relative z-10">
                      {WEB3_HERO_CARDS.map((card) => {
                        const IconComponent = card.icon;
                        const isIce = card.tone === "ice";
                        const isSteel = card.tone === "steel";
                        const isFeatured = card.tone === "prussian-featured";
                        return (
                          <div
                            key={card.title}
                            className={`${card.span} rounded-[18px] sm:rounded-[20px] p-3 sm:p-4 flex flex-col justify-between min-h-[118px] sm:min-h-[136px] min-w-0 border ${
                              isIce
                                ? "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                                : isSteel
                                ? "bg-[#4A7FA7] border-[#B3CFE5] text-[#F6FAFD]"
                                : isFeatured
                                ? "bg-[#1A3D63] border-[#B3CFE5] text-[#F6FAFD]"
                                : "bg-[#1A3D63] border-[#4A7FA7] text-[#F6FAFD]"
                            }`}
                          >
                            <div className="flex flex-col items-start sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 mb-1.5 sm:mb-2 min-w-0">
                              <span
                                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center shrink-0 ${
                                  isIce
                                    ? "bg-[#0A1931] text-[#F6FAFD]"
                                    : "bg-[#B3CFE5] text-[#0A1931]"
                                }`}
                              >
                                <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </span>
                              <h3
                                className={`font-heading text-[13px] sm:text-[15.5px] leading-tight min-w-0 break-words ${
                                  isIce ? "text-[#0A1931]" : "text-[#F6FAFD]"
                                }`}
                              >
                                {card.title}
                              </h3>
                            </div>
                            <p
                              className={`text-[11.5px] sm:text-[12px] leading-snug sm:leading-relaxed ${
                                isIce
                                  ? "text-[#1A3D63]"
                                  : isSteel
                                  ? "text-[#F6FAFD]"
                                  : "text-[#B3CFE5]"
                              }`}
                            >
                              {card.list}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Single Straight-Line Direct Contact Note */}
                    <div className="flex justify-start md:justify-end pt-1">
                      <p className="text-[12px] text-[#B3CFE5] sm:whitespace-nowrap leading-relaxed">
                        Direct X / Telegram{" "}
                        <span className="text-[#F6FAFD] font-medium">
                          @ebukaarcryppted
                        </span>{" "}
                        for collabs, or{" "}
                        <a
                          href="#organizations"
                          className="text-[#B3CFE5] underline hover:text-[#F6FAFD]"
                        >
                          browse organizations
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stepped Cutout Lower Row: Left Extended Dark Tab + S-Curve Fillet + Right Logo Tiles */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                {/* Left 5 Columns: Extended Dark Navy Tab + Bottom-Left Showcase Mini-Card */}
                <div className="lg:col-span-5">
                  <div className="relative bg-[#0A1931] text-[#F6FAFD] rounded-t-none rounded-b-[22px] lg:rounded-b-[26px] px-4 sm:px-9 lg:px-11 pt-1 pb-5 lg:py-4">
                    {/* Smooth S-Curve Fillet Connector on Desktop */}
                    <svg
                      viewBox="0 0 32 32"
                      className="hidden lg:block absolute top-0 -right-[32px] w-8 h-8 text-[#0A1931] pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M 0 0 L 32 0 Q 0 0 0 32 Z" fill="currentColor" />
                    </svg>

                    {/* Image-1 Capsule Quick Links inside the Lower Dark Tab */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="capsule-track">
                        <a
                          href={profileData.resumeUrl}
                          download="Ebuka-Chinemerem-Resume.pdf"
                          className="capsule-pill-active inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px]"
                        >
                          <ArrowDownToLine className="w-3.5 h-3.5" />
                          <span>Resume</span>
                        </a>
                        <a
                          href="https://x.com/ebukaarcryppted"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="capsule-circle-slot px-3 py-1.5 text-[12px] gap-1"
                        >
                          <span className="sm:hidden">X Profile</span>
                          <span className="hidden sm:inline">@ebukaarcryppted</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Left Compact Mini-Card underneath the Dark Tab */}
                  <div className="pt-4 px-1 sm:px-3 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-[16px] bg-[#1A3D63] border border-[#4A7FA7] text-[#F6FAFD] flex items-center justify-center font-display text-[15px] shrink-0">
                      6Y+
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11.5px] text-[#4A7FA7] truncate">
                        Since 2021 · {profileData.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 mt-1">
                        <span className="font-heading text-[15px] text-[#0A1931]">
                          16 Organizations · 3 Active
                        </span>
                        <a
                          href="#contact"
                          className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] text-[11px] font-medium"
                        >
                          Partner Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 7 Columns: 8 Official Web3 Logos + "and More" tucked into the Stepped Shelf */}
                <div className="lg:col-span-7 pt-5 lg:pt-6 lg:pl-10">
                  <div className="rounded-[20px] bg-[#B3CFE5] border border-[#4A7FA7] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                      {web3Data.experience.map((org) => (
                        <a
                          key={org.id}
                          href={`#org-${org.id}`}
                          title={`${org.company} — ${org.role}`}
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-[13px] sm:rounded-[14px] overflow-hidden border border-[#1A3D63] hover:border-[#0A1931] bg-[#0A1931]"
                        >
                          <img
                            src={org.logo}
                            alt={`${org.company} logo`}
                            className="w-full h-full object-cover"
                          />
                        </a>
                      ))}
                    </div>

                    <a
                      href="#organizations"
                      className="capsule-track"
                    >
                      <span className="capsule-pill-active px-3.5 py-1.5 text-[12px] whitespace-nowrap">
                        and More
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STATIONARY ASYMMETRIC BENTO METRICS ================= */}
        <section className="py-10 sm:py-14">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
              {web3Data.stats.map((stat, idx) => {
                const span =
                  idx === 0
                    ? "col-span-2 lg:col-span-6"
                    : "col-span-1 lg:col-span-3";
                const variant =
                  idx === 0 ? "navy" : idx === 1 ? "ice" : "prussian";
                const isIceTile = variant === "ice";
                return (
                  <div key={stat.label} className={span}>
                    <BentoCard
                      variant={variant}
                      className="p-4 sm:p-8 flex flex-col justify-between min-h-[144px] sm:min-h-[196px] h-full"
                    >
                      <div className="font-display text-[1.55rem] sm:text-[3rem] tracking-[0.01em] leading-none tabular-nums">
                        {stat.value}
                      </div>
                      <div className="mt-4 sm:mt-6">
                        <div className="font-heading text-[14px] sm:text-[18px] tracking-normal">
                          {stat.label}
                        </div>
                        <p
                          className={`text-[12.5px] sm:text-[14px] mt-1.5 leading-snug ${
                            isIceTile ? "text-[#1A3D63]" : "text-[#B3CFE5]"
                          }`}
                        >
                          {stat.detail}
                        </p>
                      </div>
                    </BentoCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ORGANIZATIONS STATIONARY BENTO MOSAIC ================= */}
        <section
          id="organizations"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
              <div className="shrink-0">
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                  Ecosystems
                </p>
                <h2 className="font-heading text-[1.75rem] sm:text-[2.5rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                  Organizations &amp; communities.
                </h2>
              </div>

              {/* Image-1 Capsule Track Filter Bar */}
              <div className="capsule-track overflow-x-auto no-scrollbar snap-x max-w-full shrink-0 self-start lg:self-auto">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={
                      filter === option
                        ? "capsule-pill-active snap-start inline-flex items-center gap-1.5 px-4 py-1.5 text-[12px] whitespace-nowrap shrink-0"
                        : "capsule-circle-slot snap-start px-3.5 py-1.5 text-[12px] whitespace-nowrap shrink-0"
                    }
                  >
                    <Layers className="w-3 h-3 shrink-0" />
                    <span>{option}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
              {filteredOrgs.map((org, idx) => {
                const isFeatured = org.id === "insightblitz";
                const isIce = idx === 2 || idx === 5;
                const variant = isFeatured
                  ? "navy"
                  : isIce
                  ? "ice"
                  : "surface";
                return (
                  <div
                    key={org.id}
                    className={getOrgSpan(idx, filteredOrgs.length)}
                  >
                    <BentoCard
                      id={`org-${org.id}`}
                      variant={variant}
                      className="p-6 flex flex-col justify-between min-h-[246px] h-full scroll-mt-20"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[15px] overflow-hidden border border-[#4A7FA7] bg-[#0A1931] shrink-0">
                            <img
                              src={org.logo}
                              alt={`${org.company} logo`}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {org.active ? (
                            <span
                              className={`px-3 py-1 rounded-full text-[11.5px] font-medium border ${
                                isFeatured
                                  ? "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                                  : "bg-[#0A1931] border-[#4A7FA7] text-[#F6FAFD]"
                              }`}
                            >
                              Active
                            </span>
                          ) : (
                            <span
                              className={`text-[12px] tabular-nums pt-1 ${
                                isIce
                                  ? "text-[#1A3D63]"
                                  : "text-[var(--text-tertiary)]"
                              }`}
                            >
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
                              className="capsule-circle-slot w-8 h-8 shrink-0"
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <p
                          className={`text-[13.5px] mt-1 leading-snug ${
                            isFeatured
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {org.role}
                        </p>

                        {org.badgeMetric && (
                          <div className="mt-3 inline-block px-3 py-1 rounded-full text-[11.5px] font-medium bg-[#1A3D63] border border-[#4A7FA7] text-[#F6FAFD]">
                            {org.badgeMetric}
                          </div>
                        )}
                      </div>

                      <div
                        className={`mt-5 pt-4 border-t space-y-1 text-[12px] tabular-nums ${
                          isFeatured
                            ? "border-[#4A7FA7] text-[#B3CFE5]"
                            : isIce
                            ? "border-[#4A7FA7] text-[#1A3D63]"
                            : "border-[var(--border-strong)] text-[var(--text-tertiary)]"
                        }`}
                      >
                        <div
                          className={
                            isFeatured
                              ? "text-[#F6FAFD] font-medium"
                              : isIce
                              ? "text-[#0A1931] font-medium"
                              : "text-[var(--text-secondary)] font-medium"
                          }
                        >
                          {org.period}
                        </div>
                        <div>
                          {org.employmentType} · {org.locationType}
                        </div>
                      </div>
                    </BentoCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CORE FOCUS STATIONARY BENTO MOSAIC ================= */}
        <section
          id="focus"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-[680px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Core Focus
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                Growth built on trusted relationships.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {web3Data.pillars.map((pillar, idx) => {
                const variant =
                  idx === 0
                    ? "navy"
                    : idx === 1
                    ? "ice"
                    : idx === 2
                    ? "surface"
                    : "prussian";
                const isDark = variant === "navy" || variant === "prussian";
                const isIce = variant === "ice";
                return (
                  <div key={pillar.title} className={getFocusSpan(idx)}>
                    <BentoCard
                      variant={variant}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[205px] h-full"
                    >
                      <div>
                        <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal mb-2.5">
                          {pillar.title}
                        </h3>
                        <p
                          className={`text-[14.5px] sm:text-[15px] leading-[1.6] ${
                            isDark
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {pillar.summary}
                        </p>
                      </div>

                      <div
                        className={`mt-6 pt-4 border-t flex flex-wrap gap-2 ${
                          isDark
                            ? "border-[#4A7FA7]"
                            : "border-[var(--border-strong)]"
                        }`}
                      >
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 rounded-full text-[11.5px] font-medium border ${
                              isDark
                                ? "bg-[#1A3D63] border-[#4A7FA7] text-[#F6FAFD]"
                                : isIce
                                ? "bg-[#F6FAFD] border-[#4A7FA7] text-[#0A1931]"
                                : "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </BentoCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE TIMELINE STATIONARY BENTO CARDS ================= */}
        <section
          id="experience"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                  Experience
                </p>
                <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12]">
                  Role history.
                </h2>
              </div>

              {/* Image-1 Capsule Resume Button */}
              <div className="capsule-track self-start sm:self-auto">
                <a
                  href={profileData.resumeUrl}
                  download="Ebuka-Chinemerem-Resume.pdf"
                  className="capsule-pill-active inline-flex items-center gap-2 px-4 py-2 text-[13px]"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span>Download resume</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {web3Data.experience.map((exp) => (
                <BentoCard
                  key={exp.id}
                  className="p-5 sm:p-7 space-y-3.5 sm:space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                      <div className="w-11 h-11 rounded-[12px] overflow-hidden border border-[#4A7FA7] bg-[#0A1931] shrink-0 mt-0.5 sm:mt-0">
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
                            <span className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] border border-[#4A7FA7] text-[11px] font-medium">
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
                                className="inline-flex items-center gap-0.5 text-[#4A7FA7] dark:text-[#B3CFE5] hover:underline"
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
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#B3CFE5] text-[#0A1931] border border-[#4A7FA7] text-[11.5px] sm:text-[12px] font-medium">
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
                              <span className="w-1.5 h-1.5 rounded-full bg-[#4A7FA7] mt-2 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </BentoCard>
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

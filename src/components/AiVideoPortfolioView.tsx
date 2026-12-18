"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Camera,
  ChevronDown,
  Clapperboard,
  Film,
  Layers,
  Mail,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { BentoCard } from "@/components/MotionPrimitives";
import { aiVideoData, profileData } from "@/data/portfolio";

const AI_FILTER_OPTIONS = [
  "All",
  "Narrative & Action",
  "Commercial & Brand",
  "Character & Agent FX",
] as const;

type AiFilterOption = (typeof AI_FILTER_OPTIONS)[number];

const AI_HERO_BENTO_CARDS = [
  {
    title: "AI Commercials",
    list: "Luxury brand ad flows, product launches, social reels",
    icon: Sparkles,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian" as const,
  },
  {
    title: "One-Take Action",
    list: "Continuous chases & seamless VFX clips",
    icon: Camera,
    span: "col-span-1 sm:col-span-2",
    tone: "ice" as const,
  },
  {
    title: "3D & Characters",
    list: "Cantina 3D rigs & episodic micro-series",
    icon: Bot,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian-featured" as const,
  },
  {
    title: "Narrative AI Films",
    list: "Character reference bibles, 4K story arcs, genre shorts",
    icon: Film,
    span: "col-span-1 sm:col-span-3",
    tone: "steel" as const,
  },
  {
    title: "Voice & Agent FX",
    list: "ElevenLabs, Invideo Agent Two & SFX",
    icon: Wand2,
    span: "col-span-2 sm:col-span-3",
    tone: "prussian" as const,
  },
];

const AI_HERO_ENGINES = [
  "Seedance 2.5",
  "Kling AI",
  "Omni",
  "Happywan",
  "Runway",
  "Midjourney",
  "Google Flow",
  "ElevenLabs",
];

export function AiVideoPortfolioView() {
  const [filter, setFilter] = useState<AiFilterOption>("All");

  const filteredProjects = aiVideoData.projects.filter((project) => {
    if (filter === "All") return true;
    return project.category === filter;
  });

  const getMetricSpan = (idx: number) => {
    if (idx === 0) return "col-span-1 lg:col-span-5";
    if (idx === 1) return "col-span-2 sm:col-span-1 lg:col-span-7";
    if (idx === 2) return "col-span-2 lg:col-span-7";
    return "col-span-1 lg:col-span-5";
  };

  const getMetricMobileOrder = (idx: number) => {
    // On 2-col mobile: pair compact 20+ (idx 0) & 4K (idx 3) on row 1, and full-width 10M+ (idx 1) & 15+ (idx 2) below!
    if (idx === 0) return "order-1 lg:order-1";
    if (idx === 3) return "order-2 lg:order-4";
    if (idx === 1) return "order-3 lg:order-2";
    return "order-4 lg:order-3";
  };

  const getMetricVariant = (
    idx: number
  ): "navy" | "prussian" | "steel" | "ice" => {
    if (idx === 0) return "ice";
    if (idx === 1) return "prussian";
    if (idx === 2) return "navy";
    return "steel";
  };

  const getProjectSpan = (idx: number, total: number) => {
    if (total >= 9) {
      if (idx === 0) return "md:col-span-7";
      if (idx === 1) return "md:col-span-5";
      if (idx === 2) return "md:col-span-5";
      if (idx === 3) return "md:col-span-7";
      if (idx === 4 || idx === 5 || idx === 6) return "md:col-span-4";
      return "md:col-span-6";
    }
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    return "md:col-span-6";
  };

  const getPipelineSpan = (idx: number) => {
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    if (idx === 2) return "md:col-span-5";
    return "md:col-span-7";
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="ai" />

      <main>
        {/* ================= STEPPED S-CURVE CUTOUT HERO (AI VIDEO CREATOR) ================= */}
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
                  {/* Left 5 Columns */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[14px] bg-[#1A3D63] border border-[#4A7FA7]">
                      <span className="w-6 h-6 rounded-full bg-[#B3CFE5] text-[#0A1931] inline-flex items-center justify-center">
                        <Clapperboard className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-heading text-[12.5px] text-[#F6FAFD] tracking-wide">
                        GenAI Film &amp; Commercial Studio
                      </span>
                    </div>

                    <h1>
                      <span className="block font-display text-[clamp(1.65rem,3.9vw,3.1rem)] tracking-[0.01em] leading-[1.08] text-[#F6FAFD]">
                        {aiVideoData.roleTitle}.
                      </span>
                      <span className="block font-heading text-[clamp(1.05rem,1.7vw,1.4rem)] leading-[1.3] text-[#B3CFE5] mt-2.5">
                        {aiVideoData.heroSubtitle}
                      </span>
                    </h1>

                    <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#B3CFE5]">
                      {aiVideoData.shortBio}
                    </p>

                    {/* Solid #F6FAFD Multi-Column Bar with Image-1 Capsule CTA */}
                    <div className="rounded-[22px] bg-[#F6FAFD] text-[#0A1931] border border-[#B3CFE5] p-3 sm:pl-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 px-1 sm:px-0 min-w-0 flex-1">
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] text-[#4A7FA7]">
                            Engines
                          </div>
                          <div className="text-[12px] sm:text-[12.5px] font-heading text-[#0A1931] leading-snug inline-flex items-center gap-1 flex-wrap">
                            <span>
                              Seedance, Kling, Omni, Happywan, Runway, Midjourney, etc.
                            </span>
                            <ChevronDown className="w-3.5 h-3.5 text-[#4A7FA7] shrink-0" />
                          </div>
                        </div>
                        <span
                          className="hidden sm:inline-block h-7 w-[1px] bg-[#B3CFE5] shrink-0"
                          aria-hidden="true"
                        />
                        <div className="shrink-0">
                          <div className="text-[11px] text-[#4A7FA7]">
                            Delivery
                          </div>
                          <div className="text-[12px] sm:text-[12.5px] font-heading text-[#0A1931] inline-flex items-center gap-1">
                            <span>Up to 4K Master</span>
                            <ChevronDown className="w-3.5 h-3.5 text-[#4A7FA7]" />
                          </div>
                        </div>
                      </div>

                      <div className="capsule-track justify-between sm:justify-start shrink-0">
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

                  {/* Right 7 Columns: Wire-Arch Tag + 5-Card Bento Mosaic + Straight-Line Note */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex justify-center">
                      <div className="border-2 border-[#F6FAFD] border-b-0 rounded-t-[22px] px-3 pt-3 pb-4 -mb-6">
                        <div className="rounded-[14px] bg-[#4A7FA7] text-[#F6FAFD] px-5 py-2.5 font-heading text-[15px] sm:text-[16px]">
                          AI Capabilities
                        </div>
                      </div>
                    </div>

                    {/* 5-Card Bento Mosaic (2+2+1 on Mobile, 3 Top + 2 Wide Bottom on Tablet/Desktop) */}
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 sm:gap-3 relative z-10">
                      {AI_HERO_BENTO_CARDS.map((card) => {
                        const IconComponent = card.icon;
                        const isIce = card.tone === "ice";
                        const isSteel = card.tone === "steel";
                        const isFeatured = card.tone === "prussian-featured";
                        return (
                          <div
                            key={card.title}
                            className={`${card.span} rounded-[18px] sm:rounded-[20px] p-3.5 sm:p-4 flex flex-col justify-between min-h-[114px] sm:min-h-[136px] border ${
                              isIce
                                ? "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                                : isSteel
                                ? "bg-[#4A7FA7] border-[#B3CFE5] text-[#F6FAFD]"
                                : isFeatured
                                ? "bg-[#1A3D63] border-[#B3CFE5] text-[#F6FAFD]"
                                : "bg-[#1A3D63] border-[#4A7FA7] text-[#F6FAFD]"
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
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
                                className={`font-heading text-[13.5px] sm:text-[15.5px] leading-tight ${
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

                    {/* Single Straight-Line Direct Note */}
                    <div className="flex justify-start md:justify-end pt-1">
                      <p className="text-[12px] text-[#B3CFE5] sm:whitespace-nowrap leading-relaxed">
                        Watch reels on{" "}
                        <a
                          href={aiVideoData.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F6FAFD] font-medium underline"
                        >
                          @blu3aquafina
                        </a>
                        , or{" "}
                        <a
                          href="#projects"
                          className="text-[#B3CFE5] underline hover:text-[#F6FAFD]"
                        >
                          explore AI productions below
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stepped Cutout Lower Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                <div className="lg:col-span-5">
                  <div className="relative bg-[#0A1931] text-[#F6FAFD] rounded-t-none rounded-b-[22px] lg:rounded-b-[26px] px-4 sm:px-9 lg:px-11 pt-1 pb-5 lg:py-4">
                    <svg
                      viewBox="0 0 32 32"
                      className="hidden lg:block absolute top-0 -right-[32px] w-8 h-8 text-[#0A1931] pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M 0 0 L 32 0 Q 0 0 0 32 Z" fill="currentColor" />
                    </svg>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="capsule-track">
                        <a
                          href={aiVideoData.contraWorkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="capsule-pill-active inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px]"
                        >
                          <span>Contra Work</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={aiVideoData.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="capsule-circle-slot px-3 py-1.5 text-[12px] gap-1"
                        >
                          <span>@blu3aquafina</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Left Showcase Mini-Card */}
                  <div className="pt-4 px-1 sm:px-3 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-[16px] bg-[#1A3D63] border border-[#4A7FA7] text-[#F6FAFD] flex items-center justify-center font-display text-[15px] shrink-0">
                      4K
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11.5px] text-[#4A7FA7] truncate">
                        Contra Verified · {profileData.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 mt-1">
                        <span className="font-heading text-[15px] text-[#0A1931]">
                          20+ AI Builds · 10M+ Views
                        </span>
                        <a
                          href="#contact"
                          className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] text-[11px] font-medium"
                        >
                          Create Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 7 Columns: 8 Core AI Engine Tiles tucked into the Stepped Shelf */}
                <div className="lg:col-span-7 pt-5 lg:pt-6 lg:pl-10">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                    {AI_HERO_ENGINES.map((engine) => (
                      <div
                        key={engine}
                        className="h-12 sm:h-14 rounded-[16px] bg-[#B3CFE5] border border-[#4A7FA7] flex items-center justify-center px-2.5 font-heading text-[12.5px] sm:text-[13.5px] text-[#0A1931] text-center"
                      >
                        {engine}
                      </div>
                    ))}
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
              {aiVideoData.stats.map((metric, idx) => {
                const variant = getMetricVariant(idx);
                const isLightTile = variant === "ice";
                return (
                  <div
                    key={metric.label}
                    className={`${getMetricSpan(idx)} ${getMetricMobileOrder(idx)}`}
                  >
                    <BentoCard
                      variant={variant}
                      className="p-4 sm:p-8 flex flex-col justify-between min-h-[144px] sm:min-h-[196px] h-full"
                    >
                      <div className="font-display text-[1.65rem] sm:text-[3rem] tracking-[0.01em] leading-none tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-4 sm:mt-6">
                        <div className="font-heading text-[14px] sm:text-[18px] tracking-normal">
                          {metric.label}
                        </div>
                        <p
                          className={`text-[12.5px] sm:text-[14px] mt-1.5 leading-snug ${
                            isLightTile ? "text-[#1A3D63]" : "text-[#B3CFE5]"
                          }`}
                        >
                          {metric.detail}
                        </p>
                      </div>
                    </BentoCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= AI VIDEO PRODUCTIONS BENTO MOSAIC ================= */}
        <section
          id="projects"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                  Contra &amp; Instagram Showcase
                </p>
                <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                  Featured AI films &amp; commercials.
                </h2>
              </div>

              {/* Image-1 Capsule Filter Bar */}
              <div className="capsule-track overflow-x-auto no-scrollbar snap-x max-w-full shrink-0 self-start lg:self-auto">
                {AI_FILTER_OPTIONS.map((option) => (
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

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {filteredProjects.map((project, idx) => {
                const variant =
                  idx === 0
                    ? "navy"
                    : idx === 2
                    ? "ice"
                    : idx === 4
                    ? "prussian"
                    : "surface";
                const isDark = variant === "navy" || variant === "prussian";
                const isIce = variant === "ice";
                return (
                  <div
                    key={project.id}
                    className={getProjectSpan(idx, filteredProjects.length)}
                  >
                    <BentoCard
                      variant={variant}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[250px] h-full"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <span
                            className={`px-3 py-1 rounded-full text-[11.5px] font-medium border ${
                              isDark
                                ? "bg-[#1A3D63] border-[#4A7FA7] text-[#B3CFE5]"
                                : isIce
                                ? "bg-[#F6FAFD] border-[#4A7FA7] text-[#0A1931]"
                                : "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                            }`}
                          >
                            {project.category}
                          </span>

                          {project.highlight && (
                            <span
                              className={`px-3 py-1 rounded-full text-[11px] font-medium border ${
                                isDark
                                  ? "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                                  : "bg-[#0A1931] border-[#4A7FA7] text-[#F6FAFD]"
                              }`}
                            >
                              {project.highlight}
                            </span>
                          )}
                        </div>

                        <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal mb-2.5">
                          {project.title}
                        </h3>

                        <p
                          className={`text-[14px] sm:text-[15px] leading-[1.6] ${
                            isDark
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools.map((tool) => (
                            <span
                              key={tool}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                                isDark
                                  ? "bg-[#0A1931] border-[#4A7FA7] text-[#F6FAFD]"
                                  : isIce
                                  ? "bg-[#F6FAFD] border-[#4A7FA7] text-[#0A1931]"
                                  : "bg-[#B3CFE5] border-[#4A7FA7] text-[#0A1931]"
                              }`}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        {/* Image-1 Capsule Project Action Bar */}
                        <div className="pt-2 flex flex-wrap items-center gap-2">
                          <div className="capsule-track">
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="capsule-pill-active inline-flex items-center gap-1.5 px-4 py-1.5 text-[12px]"
                            >
                              <span>View on Contra</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>

                            {project.secondaryHref && (
                              <a
                                href={project.secondaryHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="capsule-circle-slot px-3 py-1.5 text-[12px] gap-1"
                              >
                                <span>{project.secondaryLabel || "Reel"}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </BentoCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 4-STAGE AI VIDEO PIPELINE BENTO ================= */}
        <section
          id="pipeline"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-[740px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Generative Workflow
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                Character consistency from prompt to 4K master.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {aiVideoData.pipeline.map((stage, idx) => {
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
                  <div key={stage.phase} className={getPipelineSpan(idx)}>
                    <BentoCard
                      variant={variant}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[205px] h-full"
                    >
                      <div>
                        <div
                          className={`text-[12px] font-medium mb-2 ${
                            isDark
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[var(--text-tertiary)]"
                          }`}
                        >
                          {stage.phase}
                        </div>
                        <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal mb-1">
                          {stage.tools}
                        </h3>
                        <div
                          className={`text-[13px] font-medium mb-3 ${
                            isDark
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[#4A7FA7]"
                          }`}
                        >
                          {stage.subtitle}
                        </div>
                      </div>

                      <p
                        className={`text-[14px] sm:text-[15px] leading-[1.6] ${
                          isDark
                            ? "text-[#F6FAFD]"
                            : isIce
                            ? "text-[#0A1931]"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {stage.description}
                      </p>
                    </BentoCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <ContactSection
          mode="ai"
          title={aiVideoData.ctaTitle}
          subtitle={aiVideoData.ctaCopy}
        />
      </main>
    </div>
  );
}

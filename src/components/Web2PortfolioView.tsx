"use client";

import React from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clapperboard,
  Film,
  Layers,
  Mail,
  Sliders,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { BentoCard, SpringMeter } from "@/components/MotionPrimitives";
import { profileData, web2Data } from "@/data/portfolio";

const HERO_SERVICE_CARDS = [
  {
    title: "Commercials",
    list: "Brand spots, paid social ads, promo campaigns",
    icon: Film,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian" as const,
  },
  {
    title: "Short & Long-Form",
    list: "Vertical reels, shorts, and full episodes",
    icon: Layers,
    span: "col-span-1 sm:col-span-2",
    tone: "ice" as const,
  },
  {
    title: "YouTube & Reels",
    list: "Retention hooks, watch-time structure, reveals",
    icon: Clapperboard,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian-featured" as const,
  },
  {
    title: "Narrative",
    list: "Story-driven arcs, emotional pacing, visual continuity",
    icon: BookOpen,
    span: "col-span-1 sm:col-span-3",
    tone: "steel" as const,
  },
  {
    title: "Sound & Color",
    list: "Dynamic sound design, grading, ElevenLabs AI",
    icon: Sliders,
    span: "col-span-2 sm:col-span-3",
    tone: "prussian" as const,
  },
];

const HERO_TOOL_TILES = ["CapCut", "Premiere Pro", "Frame.io", "ElevenLabs"];

export function Web2PortfolioView() {
  const getMetricSpan = (idx: number) => {
    if (idx === 0) return "col-span-1 lg:col-span-5";
    if (idx === 1) return "col-span-1 lg:col-span-7";
    if (idx === 2) return "col-span-2 lg:col-span-7";
    return "col-span-2 lg:col-span-5";
  };

  const getMetricVariant = (
    idx: number
  ): "navy" | "prussian" | "steel" | "ice" => {
    if (idx === 0) return "ice";
    if (idx === 1) return "prussian";
    if (idx === 2) return "navy";
    return "steel";
  };

  const getSpecialtySpan = (idx: number) => {
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    if (idx === 2 || idx === 3 || idx === 4) return "md:col-span-4";
    return "md:col-span-12";
  };

  const getSpecialtyVariant = (
    idx: number
  ): "surface" | "ice" | "prussian" | "navy" => {
    if (idx === 0) return "navy";
    if (idx === 3) return "ice";
    if (idx === 5) return "prussian";
    return "surface";
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="web2" />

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
                        <Sparkles className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-heading text-[12.5px] text-[#F6FAFD] tracking-wide">
                        Video Editor · Post Studio
                      </span>
                    </div>

                    <h1>
                      <span className="block font-display text-[clamp(1.65rem,3.9vw,3.1rem)] tracking-[0.01em] leading-[1.08] text-[#F6FAFD]">
                        {web2Data.roleTitle}.
                      </span>
                      <span className="block font-heading text-[clamp(1.05rem,1.7vw,1.4rem)] leading-[1.3] text-[#B3CFE5] mt-2.5">
                        {web2Data.heroSubtitle}
                      </span>
                    </h1>

                    <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#B3CFE5]">
                      {web2Data.shortBio}
                    </p>

                    {/* Solid #F6FAFD Multi-Column Bar with Image-1 Capsule CTA */}
                    <div className="rounded-[20px] sm:rounded-full bg-[#F6FAFD] text-[#0A1931] border border-[#B3CFE5] p-2 sm:pl-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                      <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-5 px-2 sm:px-0 py-1 sm:py-0">
                        <div>
                          <div className="text-[11px] text-[#4A7FA7]">
                            Formats
                          </div>
                          <div className="text-[12.5px] font-heading text-[#0A1931] inline-flex items-center gap-1">
                            <span>Ads &amp; Reels</span>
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
                          Core Specialties
                        </div>
                      </div>
                    </div>

                    {/* 5-Card Bento Mosaic inside Hero (2+2+1 on Mobile, 3+2 on Tablet/Desktop) */}
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 sm:gap-3 relative z-10">
                      {HERO_SERVICE_CARDS.map((card) => {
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
                        Direct email{" "}
                        <span className="text-[#F6FAFD] font-medium">
                          {profileData.email}
                        </span>{" "}
                        for briefs, or{" "}
                        <a
                          href="#workflow"
                          className="text-[#B3CFE5] underline hover:text-[#F6FAFD]"
                        >
                          check my workflow
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stepped Cutout Lower Row: Left Extended Dark Tab + S-Curve Fillet + Right Partner Tiles */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                {/* Left 5 Columns: Extended Dark Navy Tab + Bottom-Left Showcase Mini-Card */}
                <div className="lg:col-span-5">
                  {/* Extended Dark Navy Lower Tab (Seamless on Mobile, Stepped Cutout on Desktop) */}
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
                          href="https://contra.com/ebukaarcryppted/work"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="capsule-circle-slot px-3 py-1.5 text-[12px] gap-1"
                        >
                          <span>Contra</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Left Compact Mini-Card underneath the Dark Tab */}
                  <div className="pt-4 px-1 sm:px-3 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-[16px] bg-[#1A3D63] border border-[#4A7FA7] text-[#F6FAFD] flex items-center justify-center font-display text-[15px] shrink-0">
                      5Y
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11.5px] text-[#4A7FA7] truncate">
                        {profileData.regionLabel} · {profileData.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 mt-1">
                        <span className="font-heading text-[15px] text-[#0A1931]">
                          43+ Projects · 8.5M+ Reach
                        </span>
                        <a
                          href="#contact"
                          className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] text-[11px] font-medium"
                        >
                          Book Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 7 Columns: 4 Solid Rounded Tool Tiles tucked into the Stepped Shelf */}
                <div className="lg:col-span-7 pt-5 lg:pt-6 lg:pl-10">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {HERO_TOOL_TILES.map((tool) => (
                      <div
                        key={tool}
                        className="h-16 sm:h-20 rounded-[18px] bg-[#B3CFE5] border border-[#4A7FA7] flex items-center justify-center px-3 font-heading text-[14px] sm:text-[15px] text-[#0A1931] text-center"
                      >
                        {tool}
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
              {web2Data.achievements.map((metric, idx) => {
                const variant = getMetricVariant(idx);
                const isLightTile = variant === "ice";
                return (
                  <div key={metric.label} className={getMetricSpan(idx)}>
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

        {/* ================= SPECIALTIES STATIONARY BENTO MOSAIC ================= */}
        <section
          id="specialties"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-[740px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Specialties &amp; Freelance Services
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                Every format, cut for attention and clarity.
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)]">
                {web2Data.freelanceServicesSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {web2Data.specialties.map((item, idx) => {
                const variant = getSpecialtyVariant(idx);
                const isDarkCard = variant === "navy" || variant === "prussian";
                const isIceCard = variant === "ice";
                return (
                  <div key={item.id} className={getSpecialtySpan(idx)}>
                    <BentoCard
                      variant={variant}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[205px] h-full"
                    >
                      <div>
                        <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal mb-2.5">
                          {item.title}
                        </h3>
                        <p
                          className={`text-[14px] sm:text-[15px] leading-[1.6] ${
                            isDarkCard
                              ? "text-[#B3CFE5]"
                              : isIceCard
                              ? "text-[#1A3D63]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {item.summary}
                        </p>
                      </div>

                      <div
                        className={`mt-6 pt-4 border-t flex flex-wrap gap-2 ${
                          isDarkCard
                            ? "border-[#4A7FA7]"
                            : "border-[var(--border-strong)]"
                        }`}
                      >
                        {item.deliverables.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 rounded-full text-[11.5px] font-medium border ${
                              isDarkCard
                                ? "bg-[#1A3D63] border-[#4A7FA7] text-[#F6FAFD]"
                                : isIceCard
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

        {/* ================= SOFTWARE & WORKFLOW STATIONARY BENTO ================= */}
        <section
          id="workflow"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-[740px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Technical Skills &amp; Pipeline
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                Precision tools. Predictable turnaround.
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)]">
                {web2Data.technicalSkillsSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 flex">
                <BentoCard className="p-6 sm:p-9 flex flex-col justify-between w-full">
                  <div className="flex items-baseline justify-between mb-6">
                    <h3 className="font-heading text-[18px] tracking-normal">
                      Software &amp; Craft
                    </h3>
                    <span className="text-[12.5px] text-[var(--text-tertiary)]">
                      Proficiency
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border-strong)]">
                    {web2Data.software.map((tool) => (
                      <div
                        key={tool.name}
                        className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6"
                      >
                        <div className="flex items-baseline justify-between sm:block min-w-0">
                          <div className="text-[14.5px] font-medium">
                            {tool.name}
                          </div>
                          <div className="text-[12px] text-[var(--text-tertiary)]">
                            {tool.category}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-56 shrink-0">
                          <SpringMeter level={tool.level} />
                          <span className="text-[12.5px] sm:text-[13px] font-medium text-[var(--text-secondary)] tabular-nums w-9 text-right">
                            {tool.level}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </BentoCard>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                {web2Data.workflow.map((stage, idx) => (
                  <BentoCard
                    key={stage.step}
                    variant={idx === 0 ? "prussian" : idx === 1 ? "ice" : "surface"}
                    className="p-6 sm:p-7 flex-1 flex flex-col justify-between w-full"
                  >
                    <div>
                      <div
                        className={`text-[12px] font-medium mb-2.5 ${
                          idx === 0
                            ? "text-[#B3CFE5]"
                            : idx === 1
                            ? "text-[#1A3D63]"
                            : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {stage.category}
                      </div>
                      <h3 className="font-heading text-[17px] tracking-normal">
                        {stage.tools}
                      </h3>
                      <p
                        className={`text-[13px] font-medium mt-0.5 ${
                          idx === 0
                            ? "text-[#B3CFE5]"
                            : idx === 1
                            ? "text-[#1A3D63]"
                            : "text-[#4A7FA7]"
                        }`}
                      >
                        {stage.subtitle}
                      </p>
                    </div>
                    <p
                      className={`text-[13.5px] leading-[1.55] mt-3 ${
                        idx === 0
                          ? "text-[#F6FAFD]"
                          : idx === 1
                          ? "text-[#0A1931]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {stage.description}
                    </p>
                  </BentoCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= WORK EXPERIENCE STATIONARY BENTO ================= */}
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
                  Five years of post-production.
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
                  <span>Download full resume</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {web2Data.experience.map((exp) => (
                <BentoCard
                  key={exp.period}
                  className="p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="md:col-span-4 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[13.5px] sm:text-[14px] font-medium text-[var(--text-secondary)] tabular-nums">
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] border border-[#4A7FA7] text-[11px] font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-[14px] text-[var(--text-tertiary)]">
                      {exp.company}
                    </div>
                  </div>

                  <div className="md:col-span-8 space-y-3.5">
                    <div>
                      <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal">
                        {exp.role}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15.5px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                        {exp.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 sm:gap-3 text-[14px] sm:text-[14.5px] leading-[1.55] text-[var(--text-secondary)]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4A7FA7] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </BentoCard>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <ContactSection
          mode="web2"
          title={web2Data.ctaTitle}
          subtitle={web2Data.ctaCopy}
        />
      </main>
    </div>
  );
}

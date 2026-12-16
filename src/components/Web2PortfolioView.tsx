"use client";

import React from "react";
import { motion } from "framer-motion";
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
  Floating3DCard,
  HeroItem,
  Reveal,
  SpringMeter,
} from "@/components/MotionPrimitives";
import { profileData, web2Data } from "@/data/portfolio";

const HERO_SERVICE_CARDS = [
  {
    title: "Commercials & Reels",
    subtitle: "Paid ads, brand promos, viral retention pacing",
    tag: "Short & Ad",
  },
  {
    title: "YouTube & Reveals",
    subtitle: "Long-form edits, product launches, food showcases",
    tag: "Long & Launch",
  },
  {
    title: "Sound & Color",
    subtitle: "Dynamic sound design, grading, ElevenLabs AI",
    tag: "Post Craft",
  },
];

const HERO_TOOL_PILLS = ["CapCut", "Premiere Pro", "Frame.io", "ElevenLabs"];

export function Web2PortfolioView() {
  const getMetricSpan = (idx: number) => {
    if (idx === 0) return "col-span-2 lg:col-span-5";
    if (idx === 1) return "col-span-1 lg:col-span-7";
    if (idx === 2) return "col-span-1 lg:col-span-7";
    return "col-span-2 lg:col-span-5";
  };

  const getMetricVariant = (
    idx: number
  ): "surface" | "accent" | "dark" => {
    if (idx === 2) return "dark";
    if (idx === 0) return "accent";
    return "surface";
  };

  const getSpecialtySpan = (idx: number) => {
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    if (idx === 2 || idx === 3 || idx === 4) return "md:col-span-4";
    return "md:col-span-12";
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="web2" />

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
                        Web2 · Video Post-Production
                      </span>
                    </HeroItem>

                    <HeroItem delay={0.09}>
                      <h1>
                        <span className="block font-display text-[clamp(1.7rem,4.6vw,3.55rem)] tracking-[0.01em] leading-[1.08] text-white">
                          {web2Data.roleTitle}.
                        </span>
                        <span className="block font-heading text-[clamp(1.1rem,2.1vw,1.7rem)] leading-[1.28] text-[#B8C2D4] mt-3">
                          {web2Data.heroSubtitle}
                        </span>
                      </h1>
                    </HeroItem>

                    <HeroItem delay={0.14}>
                      <p className="text-[14.5px] sm:text-[16px] leading-[1.65] text-[#CBD3E2] max-w-[600px]">
                        {web2Data.shortBio}
                      </p>
                    </HeroItem>

                    {/* Reference-Inspired Solid White Action Capsule Bar */}
                    <HeroItem delay={0.19}>
                      <div className="rounded-[22px] sm:rounded-full bg-[#FFFFFF] text-[#14171D] border-2 border-[#D5D9E2] p-2.5 sm:pl-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-6 px-2 sm:px-0 py-1 sm:py-0">
                          <div>
                            <div className="text-[11px] text-[#757E8F]">
                              Specialty
                            </div>
                            <div className="text-[13px] font-heading text-[#14171D]">
                              Commercials &amp; Reels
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
                          href="https://contra.com/ebukaarcryppted/work"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 hover:text-[#B8C2D4] transition-colors"
                        >
                          <span>Contra Portfolio</span>
                          <span className="w-6 h-6 rounded-full bg-white text-[#14171D] inline-flex items-center justify-center">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </a>

                        <a
                          href="#specialties"
                          className="inline-flex items-center gap-2 hover:text-[#B8C2D4] transition-colors"
                        >
                          <span>Specialties</span>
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
                          Core Specialties
                        </div>
                      </div>
                    </HeroItem>

                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
                      {HERO_SERVICE_CARDS.map((card, idx) => (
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

              {/* Bottom Contrasting Solid Dock Bar matching reference bottom strip */}
              <div className="bg-[var(--surface-1)] border-t-2 border-[var(--border-solid)] px-5 sm:px-10 lg:px-12 xl:px-14 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="px-4 py-2.5 rounded-2xl bg-[var(--page-bg)] border-2 border-[var(--border-solid)]">
                    <div className="text-[11px] text-[var(--text-tertiary)]">
                      Track Record
                    </div>
                    <div className="font-heading text-[15px] text-[var(--text-primary)]">
                      43+ Projects · 8.5M+ Reach
                    </div>
                  </div>
                  <div className="text-[13px] text-[var(--text-secondary)]">
                    Post-production stack used across 60+ brands
                  </div>
                </div>

                {/* 4 Solid Tool Pills matching reference logo row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
                  {HERO_TOOL_PILLS.map((tool) => (
                    <div
                      key={tool}
                      className="px-5 py-3 rounded-2xl bg-[var(--page-bg)] border-2 border-[var(--border-solid)] text-center font-heading text-[13.5px] text-[var(--text-primary)] whitespace-nowrap"
                    >
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3D LEVITATING ASYMMETRIC BENTO METRICS ================= */}
        <section className="py-10 sm:py-14">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
              {web2Data.achievements.map((metric, idx) => {
                const variant = getMetricVariant(idx);
                const isInverted = variant === "accent" || variant === "dark";
                return (
                  <Reveal
                    key={metric.label}
                    delay={idx * 0.06}
                    className={getMetricSpan(idx)}
                  >
                    <Floating3DCard
                      variant={variant}
                      floatOffset={idx}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[172px] sm:min-h-[205px] h-full"
                    >
                      <div className="font-display text-[2rem] sm:text-[3.1rem] tracking-[0.01em] leading-none tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-6">
                        <div className="font-heading text-[15px] sm:text-[18px] tracking-normal">
                          {metric.label}
                        </div>
                        <p
                          className={`text-[12.5px] sm:text-[14px] mt-1.5 leading-snug ${
                            isInverted
                              ? "text-[#DCE4F2]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {metric.detail}
                        </p>
                      </div>
                    </Floating3DCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SPECIALTIES 3D BENTO MOSAIC ================= */}
        <section
          id="specialties"
          className="py-16 sm:py-24 border-t-2 border-[var(--border-solid)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="max-w-[740px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Specialties &amp; Freelance Services
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12]">
                Every format, cut for{" "}
                <span className="text-[var(--text-tertiary)]">
                  attention and clarity.
                </span>
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)]">
                {web2Data.freelanceServicesSummary}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {web2Data.specialties.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={idx * 0.05}
                  className={getSpecialtySpan(idx)}
                >
                  <Floating3DCard
                    variant={idx === 0 ? "dark" : "surface"}
                    floatOffset={idx + 1}
                    className="p-6 sm:p-8 flex flex-col justify-between min-h-[210px] h-full"
                  >
                    <div>
                      <h3 className="font-heading text-[19px] sm:text-[21px] tracking-normal mb-2.5">
                        {item.title}
                      </h3>
                      <p
                        className={`text-[14px] sm:text-[15px] leading-[1.6] ${
                          idx === 0
                            ? "text-[#CBD3E2]"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {item.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t-2 flex flex-wrap gap-2 ${
                        idx === 0
                          ? "border-[#3A4456]"
                          : "border-[var(--border-solid)]"
                      }`}
                    >
                      {item.deliverables.map((tag) => (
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

        {/* ================= SOFTWARE & WORKFLOW 3D BENTO ================= */}
        <section
          id="workflow"
          className="py-16 sm:py-24 border-t-2 border-[var(--border-solid)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="max-w-[740px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Technical Skills &amp; Pipeline
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12]">
                Precision tools.{" "}
                <span className="text-[var(--text-tertiary)]">
                  Predictable turnaround.
                </span>
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)]">
                {web2Data.technicalSkillsSummary}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Software Spec Sheet 3D Bento Card */}
              <Reveal className="lg:col-span-7 flex">
                <Floating3DCard
                  floatOffset={0}
                  className="p-6 sm:p-9 flex flex-col justify-between w-full"
                >
                  <div className="flex items-baseline justify-between mb-6">
                    <h3 className="font-heading text-[18px] tracking-normal">
                      Software &amp; Craft
                    </h3>
                    <span className="text-[12.5px] text-[var(--text-tertiary)]">
                      Proficiency
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border-solid)]">
                    {web2Data.software.map((tool, idx) => (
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
                          <SpringMeter level={tool.level} delay={idx * 0.05} />
                          <span className="text-[12.5px] sm:text-[13px] font-medium text-[var(--text-secondary)] tabular-nums w-9 text-right">
                            {tool.level}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Floating3DCard>
              </Reveal>

              {/* 3-Stage Production Workflow 3D Bento Stack */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {web2Data.workflow.map((stage, idx) => (
                  <Reveal
                    key={stage.step}
                    delay={0.08 + idx * 0.07}
                    className="flex-1 flex"
                  >
                    <Floating3DCard
                      floatOffset={idx + 2}
                      className="p-6 sm:p-7 flex-1 flex flex-col justify-between w-full"
                    >
                      <div>
                        <div className="text-[12px] text-[var(--text-tertiary)] font-medium mb-2.5">
                          {stage.category}
                        </div>
                        <h3 className="font-heading text-[17px] tracking-normal">
                          {stage.tools}
                        </h3>
                        <p className="text-[13px] font-medium text-[var(--accent)] mt-0.5">
                          {stage.subtitle}
                        </p>
                      </div>
                      <p className="text-[13.5px] leading-[1.55] text-[var(--text-secondary)] mt-3">
                        {stage.description}
                      </p>
                    </Floating3DCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= WORK EXPERIENCE 3D BENTO LIST ================= */}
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
                  Five years of post-production.
                </h2>
              </div>

              <a
                href={profileData.resumeUrl}
                download="Ebuka-Chinemerem-Resume.pdf"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--accent)] hover:underline"
              >
                <span>Download full resume</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </Reveal>

            <div className="grid grid-cols-1 gap-5">
              {web2Data.experience.map((exp, idx) => (
                <Reveal key={exp.period} delay={idx * 0.06}>
                  <Floating3DCard
                    floatOffset={idx}
                    className="p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start"
                  >
                    <div className="md:col-span-4 space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[13.5px] sm:text-[14px] font-medium text-[var(--text-secondary)] tabular-nums">
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="solid-status-pill px-2.5 py-0.5 text-[11px] font-medium">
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
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Floating3DCard>
                </Reveal>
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

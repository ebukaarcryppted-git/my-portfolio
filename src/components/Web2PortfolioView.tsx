"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import {
  APPLE_SPRING,
  HeroItem,
  Reveal,
  SpringMeter,
} from "@/components/MotionPrimitives";
import { profileData, web2Data } from "@/data/portfolio";

export function Web2PortfolioView() {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="web2" />

      <main>
        {/* ================= HERO (Wide Split Canvas) ================= */}
        <section className="pt-8 sm:pt-16 lg:pt-20 pb-12 sm:pb-20">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            {/* Top-Right Apple Glassmorphism Availability Pill */}
            <HeroItem delay={0} className="flex justify-end mb-6 sm:mb-10">
              <AvailabilityBadge showLocation />
            </HeroItem>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-end">
              {/* Left 7 Cols: Monumental Display Headline + CTAs */}
              <div className="lg:col-span-7">
                <HeroItem delay={0.07}>
                  <h1>
                    <span className="block font-display text-[clamp(1.75rem,6.2vw,4.35rem)] tracking-[0.01em] leading-[1.06] text-[var(--text-primary)]">
                      {web2Data.roleTitle}.
                    </span>
                    <span className="block font-heading text-[clamp(1.15rem,2.6vw,2.2rem)] tracking-[-0.01em] leading-[1.24] text-[var(--text-tertiary)] mt-3 sm:mt-4">
                      {web2Data.heroSubtitle}
                    </span>
                  </h1>
                </HeroItem>

                {/* Clean Apple Pill Actions (Thumb-Friendly Grid on Mobile) */}
                <HeroItem delay={0.18}>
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
                      href="https://contra.com/ebukaarcryppted/work"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-pill-secondary inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 min-h-[46px] text-[13.5px] sm:text-[14.5px] whitespace-nowrap"
                    >
                      <span>Contra</span>
                      <ArrowUpRight className="w-4 h-4 opacity-75 shrink-0" />
                    </motion.a>
                  </div>
                </HeroItem>
              </div>

              {/* Right 5 Cols: Biography anchored cleanly across wide desktop */}
              <HeroItem delay={0.14} className="lg:col-span-5 lg:pb-1">
                <p className="text-[15.5px] sm:text-[17.5px] lg:text-[18px] leading-[1.65] text-[var(--text-secondary)]">
                  {web2Data.shortBio}
                </p>
              </HeroItem>
            </div>
          </div>
        </section>

        {/* ================= KEYNOTE METRICS BENTO (Full Wide Canvas) ================= */}
        <section className="pb-16 sm:pb-24">
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {web2Data.achievements.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.06}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={APPLE_SPRING}
                    className="bento-card p-4 sm:p-7 flex flex-col justify-between min-h-[136px] sm:min-h-[168px] h-full"
                  >
                    <div className="font-display text-[1.7rem] sm:text-[2.55rem] tracking-[0.01em] leading-none tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-4 sm:mt-6">
                      <div className="font-heading text-[13.5px] sm:text-[15px] tracking-normal">
                        {metric.label}
                      </div>
                      <p className="text-[12px] sm:text-[13px] text-[var(--text-secondary)] mt-1 leading-snug">
                        {metric.detail}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SPECIALTIES & FREELANCE SERVICES ================= */}
        <section
          id="specialties"
          className="py-16 sm:py-24 border-t border-[var(--hairline)] scroll-mt-14"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="max-w-[680px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Specialties & Freelance Services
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
              {web2Data.specialties.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={APPLE_SPRING}
                    className="bento-card p-5 sm:p-7 flex flex-col justify-between sm:min-h-[220px] h-full"
                  >
                    <div>
                      <h3 className="font-heading text-[18px] sm:text-[19px] tracking-normal mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[var(--hairline)] flex flex-wrap gap-1.5">
                      {item.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[var(--pill-bg)] text-[11.5px] font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SOFTWARE & PRODUCTION WORKFLOW ================= */}
        <section
          id="workflow"
          className="py-16 sm:py-24 border-t border-[var(--hairline)] scroll-mt-14"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <Reveal className="max-w-[680px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Technical Skills & Pipeline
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
              {/* Software Spec Sheet with Mobile-Stacked Full-Width Spring Meters */}
              <Reveal className="lg:col-span-7 flex">
                <div className="bento-card p-5 sm:p-9 flex flex-col justify-between w-full">
                  <div className="flex items-baseline justify-between mb-5 sm:mb-6">
                    <h3 className="font-heading text-[17px] sm:text-[18px] tracking-normal">
                      Software & Craft
                    </h3>
                    <span className="text-[12px] sm:text-[12.5px] text-[var(--text-tertiary)]">
                      Proficiency
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--hairline)]">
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
                </div>
              </Reveal>

              {/* 3-Stage Production Workflow Bento Stack */}
              <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4">
                {web2Data.workflow.map((stage, idx) => (
                  <Reveal key={stage.step} delay={0.08 + idx * 0.07} className="flex-1 flex">
                    <motion.div
                      whileHover={{ y: -2 }}
                      transition={APPLE_SPRING}
                      className="bento-card p-5 sm:p-7 flex-1 flex flex-col justify-between w-full"
                    >
                      <div>
                        <div className="text-[12px] text-[var(--text-tertiary)] font-medium mb-2.5 sm:mb-3">
                          {stage.category}
                        </div>
                        <h3 className="font-heading text-[16.5px] sm:text-[17px] tracking-normal">
                          {stage.tools}
                        </h3>
                        <p className="text-[13px] font-medium text-[var(--accent)] mt-0.5">
                          {stage.subtitle}
                        </p>
                      </div>
                      <p className="text-[13.5px] leading-[1.55] text-[var(--text-secondary)] mt-3">
                        {stage.description}
                      </p>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= WORK EXPERIENCE ================= */}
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

            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {web2Data.experience.map((exp, idx) => (
                <Reveal key={exp.period} delay={idx * 0.06}>
                  <div className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
                    <div className="md:col-span-4 space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[13.5px] sm:text-[14px] font-medium text-[var(--text-secondary)] tabular-nums">
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-[13.5px] sm:text-[14px] text-[var(--text-tertiary)]">
                        {exp.company}
                      </div>
                    </div>

                    <div className="md:col-span-8 space-y-3.5 sm:space-y-4">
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
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-tertiary)] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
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

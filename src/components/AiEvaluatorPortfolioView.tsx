"use client";

import React from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Bot,
  Bug,
  ChevronDown,
  ClipboardCheck,
  GitCompare,
  Mail,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { aiEvaluatorData, profileData } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { BentoCard, SpringMeter } from "@/components/MotionPrimitives";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";

const EVAL_HERO_BENTO_CARDS = [
  {
    title: "AI Output Eval",
    list: "Contra Network rubric scoring, RLHF & output QA",
    icon: ClipboardCheck,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian" as const,
  },
  {
    title: "Agent Testing",
    list: "Tool use, memory & multi-step task harnesses",
    icon: Bot,
    span: "col-span-1 sm:col-span-2",
    tone: "ice" as const,
  },
  {
    title: "Red Teaming",
    list: "Safety & adversarial audits on chatbots & RAG",
    icon: ShieldAlert,
    span: "col-span-1 sm:col-span-2",
    tone: "prussian" as const,
  },
  {
    title: "Failure Analysis",
    list: "Measurable failure taxonomies — cut errors 40%",
    icon: Bug,
    span: "col-span-1 sm:col-span-3",
    tone: "steel" as const,
  },
  {
    title: "Regression QA",
    list: "Automated eval checks & LLM release benchmarks",
    icon: GitCompare,
    span: "col-span-2 sm:col-span-3",
    tone: "prussian-featured" as const,
  },
];

const EVAL_HERO_DOMAINS = [
  "Contra Network",
  "Prompt Eval",
  "Agent Testing",
  "Red Teaming",
  "RAG Pipelines",
  "Failure Analysis",
  "Regression QA",
  "Benchmarking",
];

export function AiEvaluatorPortfolioView() {
  const getMetricSpan = (idx: number) => {
    if (idx === 0) return "col-span-1 lg:col-span-5";
    if (idx === 1) return "col-span-2 sm:col-span-1 lg:col-span-7";
    if (idx === 2) return "col-span-2 lg:col-span-7";
    return "col-span-1 lg:col-span-5";
  };

  const getMetricMobileOrder = (idx: number) => {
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

  const getCapabilitySpan = (idx: number) => {
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    if (idx === 2) return "md:col-span-5";
    if (idx === 3) return "md:col-span-7";
    return "md:col-span-6";
  };

  const getCapabilityVariant = (
    idx: number
  ): "surface" | "ice" | "prussian" | "navy" => {
    if (idx === 0) return "navy";
    if (idx === 3) return "ice";
    if (idx === 4) return "prussian";
    return "surface";
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">
      <Navbar activePage="evaluator" />

      <main>
        {/* ================= STEPPED S-CURVE CUTOUT HERO (AI TRAINING & EVALUATOR) ================= */}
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
                      <span className="w-6 h-6 rounded-full bg-[#B3CFE5] text-[#0A1931] inline-flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-heading text-[12.5px] text-[#F6FAFD] tracking-wide">
                        Contra Network · {aiEvaluatorData.cvSubtitle}
                      </span>
                    </div>

                    <h1>
                      <span className="block font-display text-[clamp(1.6rem,3.7vw,2.95rem)] tracking-[0.01em] leading-[1.08] text-[#F6FAFD]">
                        {aiEvaluatorData.roleTitle}.
                      </span>
                      <span className="block font-heading text-[clamp(1.05rem,1.65vw,1.38rem)] leading-[1.3] text-[#B3CFE5] mt-2.5">
                        {aiEvaluatorData.heroSubtitle}
                      </span>
                    </h1>

                    <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#B3CFE5]">
                      {aiEvaluatorData.shortBio}
                    </p>

                    {/* Solid #F6FAFD Multi-Row Bar with Full-Width Focus & Image-1 Capsule CTA */}
                    <div className="rounded-[22px] bg-[#F6FAFD] text-[#0A1931] border border-[#B3CFE5] p-3.5 sm:p-4 space-y-3">
                      <div className="px-0.5">
                        <div className="text-[11px] text-[#4A7FA7]">
                          Focus Areas
                        </div>
                        <div className="text-[12px] sm:text-[13px] font-heading text-[#0A1931] leading-snug mt-0.5">
                          <span>
                            AI Training, Output Scoring, Agent QA, Red Teaming &amp; RAG Evals
                          </span>
                          <ChevronDown className="inline-block w-3.5 h-3.5 text-[#4A7FA7] ml-1 align-middle" />
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-[#B3CFE5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                        <div className="px-0.5">
                          <div className="text-[11px] text-[#4A7FA7]">
                            Active Network
                          </div>
                          <div className="text-[12px] sm:text-[12.5px] font-heading text-[#0A1931] inline-flex items-center gap-1">
                            <span>Contra Network &amp; AI Labs</span>
                            <ChevronDown className="w-3.5 h-3.5 text-[#4A7FA7]" />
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
                  </div>

                  {/* Right 7 Columns: Wire-Arch Tag + 5-Card Bento Mosaic + Straight-Line Note */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex justify-center">
                      <div className="border-2 border-[#F6FAFD] border-b-0 rounded-t-[22px] px-3 pt-3 pb-4 -mb-6">
                        <div className="rounded-[14px] bg-[#4A7FA7] text-[#F6FAFD] px-5 py-2.5 font-heading text-[15px] sm:text-[16px]">
                          Evaluation Scope
                        </div>
                      </div>
                    </div>

                    {/* 5-Card Bento Mosaic (2+2+1 on Mobile, 3 Top + 2 Wide Bottom on Tablet/Desktop) */}
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 sm:gap-3 relative z-10">
                      {EVAL_HERO_BENTO_CARDS.map((card) => {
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

                    {/* Single Straight-Line Direct Note */}
                    <div className="flex justify-start md:justify-end pt-1">
                      <p className="text-[12px] text-[#B3CFE5] sm:whitespace-nowrap leading-relaxed">
                        Evaluating AI outputs on{" "}
                        <a
                          href={aiEvaluatorData.contraProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F6FAFD] font-medium underline"
                        >
                          Contra Network
                        </a>
                        , or{" "}
                        <a
                          href="#experience"
                          className="text-[#B3CFE5] underline hover:text-[#F6FAFD]"
                        >
                          review QA &amp; testing history below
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
                          href={profileData.aiEvaluatorResumeUrl}
                          download="Ebuka-Chinemerem-AI-Evaluator-CV.pdf"
                          className="capsule-pill-active inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px]"
                        >
                          <ArrowDownToLine className="w-3.5 h-3.5" />
                          <span>AI Evaluator CV</span>
                        </a>
                        <a
                          href={aiEvaluatorData.contraProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="capsule-circle-slot px-3 py-1.5 text-[12px] gap-1"
                        >
                          <span>Contra Network</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Left Showcase Mini-Card */}
                  <div className="pt-4 px-1 sm:px-3 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-[16px] bg-[#1A3D63] border border-[#4A7FA7] text-[#F6FAFD] flex items-center justify-center font-display text-[13.5px] shrink-0">
                      -40%
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11.5px] text-[#4A7FA7] truncate">
                        Contra Network · {profileData.location}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 mt-1">
                        <span className="font-heading text-[15px] text-[#0A1931]">
                          40% Error Drop · LLM &amp; Agent QA
                        </span>
                        <a
                          href="#contact"
                          className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] text-[11px] font-medium"
                        >
                          Hire Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 7 Columns: 8 Core AI Evaluation Domain Tiles tucked into the Stepped Shelf */}
                <div className="lg:col-span-7 pt-5 lg:pt-6 lg:pl-10">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                    {EVAL_HERO_DOMAINS.map((domain) => (
                      <div
                        key={domain}
                        className="h-12 sm:h-14 rounded-[16px] bg-[#B3CFE5] border border-[#4A7FA7] flex items-center justify-center px-2.5 font-heading text-[12.5px] sm:text-[13.5px] text-[#0A1931] text-center"
                      >
                        {domain}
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
              {aiEvaluatorData.stats.map((metric, idx) => {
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
                      <div className="font-display text-[1.55rem] sm:text-[2.85rem] tracking-[0.01em] leading-none tabular-nums">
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

        {/* ================= CORE AI TRAINING & EVALUATION CAPABILITIES BENTO ================= */}
        <section
          id="capabilities"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-[760px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                AI Training, Evaluation &amp; Agent QA
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                Turning vague AI behavior into measurable fixes.
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)]">
                Structured output evaluation, adversarial red-teaming, and quantitative agent test harnesses across LLMs, multimodal tools, and RAG systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {aiEvaluatorData.capabilities.map((item, idx) => {
                const variant = getCapabilityVariant(idx);
                const isDarkCard = variant === "navy" || variant === "prussian";
                const isIceCard = variant === "ice";
                return (
                  <div key={item.id} className={getCapabilitySpan(idx)}>
                    <BentoCard
                      variant={variant}
                      className="p-6 sm:p-8 flex flex-col justify-between min-h-[215px] h-full"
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

        {/* ================= EXPERTISE PROFICIENCY & 4-PHASE METHODOLOGY BENTO ================= */}
        <section
          id="methodology"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-[760px] mb-10 sm:mb-14">
              <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                Expertise &amp; QA Pipeline
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                Reproducible rubrics. Reliable production agents.
              </h2>
              <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)]">
                Combining human-in-the-loop training judgment on Contra Network with disciplined agent QA, red-team discovery, and automated regression checks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 flex">
                <BentoCard className="p-6 sm:p-9 flex flex-col justify-between w-full">
                  <div className="flex items-baseline justify-between mb-6">
                    <h3 className="font-heading text-[18px] tracking-normal">
                      Evaluation &amp; Testing Expertise
                    </h3>
                    <span className="text-[12.5px] text-[var(--text-tertiary)]">
                      Proficiency
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border-strong)]">
                    {aiEvaluatorData.expertise.map((skill) => (
                      <div
                        key={skill.name}
                        className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6"
                      >
                        <div className="flex items-baseline justify-between sm:block min-w-0">
                          <div className="text-[14.5px] font-medium">
                            {skill.name}
                          </div>
                          <div className="text-[12px] text-[var(--text-tertiary)]">
                            {skill.category}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-56 shrink-0">
                          <SpringMeter level={skill.level} />
                          <span className="text-[12.5px] sm:text-[13px] font-medium text-[var(--text-secondary)] tabular-nums w-9 text-right">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </BentoCard>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {aiEvaluatorData.methodology.map((stage, idx) => {
                  const variant =
                    idx === 0
                      ? "prussian"
                      : idx === 1
                      ? "ice"
                      : idx === 2
                      ? "surface"
                      : "navy";
                  const isDark = variant === "prussian" || variant === "navy";
                  const isIce = variant === "ice";
                  return (
                    <BentoCard
                      key={stage.phase}
                      variant={variant}
                      className="p-5 sm:p-6 flex-1 flex flex-col justify-between w-full"
                    >
                      <div>
                        <div
                          className={`text-[12px] font-medium mb-1.5 ${
                            isDark
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[var(--text-tertiary)]"
                          }`}
                        >
                          {stage.phase}
                        </div>
                        <h3 className="font-heading text-[16.5px] tracking-normal">
                          {stage.tools}
                        </h3>
                        <p
                          className={`text-[12.5px] font-medium mt-0.5 ${
                            isDark
                              ? "text-[#B3CFE5]"
                              : isIce
                              ? "text-[#1A3D63]"
                              : "text-[#4A7FA7]"
                          }`}
                        >
                          {stage.subtitle}
                        </p>
                      </div>
                      <p
                        className={`text-[13px] leading-[1.55] mt-2.5 ${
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
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= AI TRAINING & AGENT QA EXPERIENCE BENTO ================= */}
        <section
          id="experience"
          className="py-16 sm:py-24 border-t border-[var(--border-strong)] scroll-mt-16"
        >
          <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] mb-2.5">
                  Work Experience
                </p>
                <h2 className="font-heading text-[1.75rem] sm:text-[2.6rem] tracking-[-0.01em] leading-[1.12] text-[var(--text-primary)]">
                  AI training, agent testing, and systems QA.
                </h2>
              </div>

              {/* Image-1 Capsule AI Evaluator CV Button */}
              <div className="capsule-track self-start sm:self-auto">
                <a
                  href={profileData.aiEvaluatorResumeUrl}
                  download="Ebuka-Chinemerem-AI-Evaluator-CV.pdf"
                  className="capsule-pill-active inline-flex items-center gap-2 px-4 py-2 text-[13px]"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span>Download AI Evaluator CV</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {aiEvaluatorData.experience.map((exp) => (
                <BentoCard
                  key={exp.id}
                  className="p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="md:col-span-4 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[13.5px] sm:text-[14px] font-medium text-[var(--text-secondary)] tabular-nums">
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#B3CFE5] text-[#0A1931] border border-[#4A7FA7] text-[11px] font-medium">
                          Current
                        </span>
                      )}
                      {exp.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0A1931] text-[#F6FAFD] border border-[#4A7FA7] text-[11px] font-medium">
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-[14.5px] font-medium text-[var(--text-tertiary)]">
                      {exp.company}
                    </div>

                    {exp.href && (
                      <div className="pt-1">
                        <div className="capsule-track">
                          <a
                            href={exp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="capsule-pill-active inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px]"
                          >
                            <span>{exp.hrefLabel || "View Profile"}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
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
          mode="evaluator"
          title={aiEvaluatorData.ctaTitle}
          subtitle={aiEvaluatorData.ctaCopy}
        />
      </main>
    </div>
  );
}

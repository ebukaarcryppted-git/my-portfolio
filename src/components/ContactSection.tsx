"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Mail,
  Send,
  UserCheck,
} from "lucide-react";
import { profileData, socialLinks } from "@/data/portfolio";
import { BentoCard } from "@/components/MotionPrimitives";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";

interface ContactSectionProps {
  mode: "web2" | "ai" | "evaluator" | "web3";
  title: string;
  subtitle: string;
}

export function ContactSection({ mode, title, subtitle }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [engagement, setEngagement] = useState<
    "Full-Time Role" | "Freelance Project"
  >(mode === "web2" ? "Freelance Project" : "Full-Time Role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const activeResumeUrl =
    mode === "evaluator"
      ? profileData.aiEvaluatorResumeUrl
      : profileData.resumeUrl;

  const activeResumeFilename =
    mode === "evaluator"
      ? "Ebuka-Chinemerem-AI-Evaluator-CV.pdf"
      : "Ebuka-Chinemerem-Resume.pdf";

  const orderedSocials = [...socialLinks].sort((a, b) => {
    const score = (item: (typeof socialLinks)[number]) => {
      if (mode === "evaluator" && item.id === "contra") return -1;
      if (item.priority === mode) return 0;
      if (item.priority === "both") return 1;
      return 2;
    };
    return score(a) - score(b);
  });

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const track =
      mode === "web2"
        ? "Video Editor — Full-Stack Video Post-Production"
        : mode === "ai"
        ? "AI Video Creator — Generative AI Film & Commercials"
        : mode === "evaluator"
        ? "AI Training & Evaluator — Contra Network & AI Agent QA"
        : "Web3 — Business Development & Partnerships";
    const subject = encodeURIComponent(
      `${engagement} Inquiry (${mode.toUpperCase()}) — ${name || "Portfolio"}`
    );
    const body = encodeURIComponent(
      [
        `Hi ebukaar,`,
        ``,
        `Name / Company: ${name || "Not provided"}`,
        `Email: ${email || "Not provided"}`,
        `Track: ${track}`,
        `Type: ${engagement}`,
        ``,
        message || "I would like to discuss working together.",
      ].join("\n")
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="pt-16 sm:pt-24 pb-12 sm:pb-16 scroll-mt-16">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <BentoCard variant="navy" className="rounded-[28px] p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Left Column: Title, Image-1 Capsule Action Bar & Social Capsules */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5 sm:space-y-3">
                <h2 className="font-heading text-[1.75rem] sm:text-[2.45rem] tracking-[-0.01em] leading-[1.12] text-[#F6FAFD]">
                  {title}
                </h2>
                <p className="text-[15px] sm:text-[17px] leading-[1.55] text-[#B3CFE5] max-w-md">
                  {subtitle}
                </p>
              </div>

              {/* Image-1 Capsule Button Group: Primary Email Pill + Circular Copy & Resume Slots */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="capsule-track">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="capsule-pill-active inline-flex items-center gap-2 px-5 py-2.5 text-[14px]"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Email me</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy("email", profileData.email)}
                    title={`Copy ${profileData.email}`}
                    aria-label={`Copy ${profileData.email}`}
                    className="capsule-circle-slot w-10 h-10"
                  >
                    {copiedKey === "email" ? (
                      <Check className="w-4 h-4 text-[#F6FAFD]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  <a
                    href={activeResumeUrl}
                    download={activeResumeFilename}
                    title={
                      mode === "evaluator"
                        ? "Download AI Evaluator CV (PDF)"
                        : "Download Resume (PDF)"
                    }
                    aria-label={
                      mode === "evaluator"
                        ? "Download AI Evaluator CV (PDF)"
                        : "Download Resume (PDF)"
                    }
                    className="capsule-circle-slot w-10 h-10"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                  </a>
                </div>

                <span className="text-[13px] text-[#B3CFE5]">
                  {copiedKey === "email"
                    ? "Email copied to clipboard"
                    : profileData.email}
                </span>
              </div>

              {/* Direct Channels using Image-1 Capsule Button Style */}
              <div className="pt-5 border-t border-[#1A3D63] space-y-3">
                <div className="text-[12px] text-[#B3CFE5]">
                  Direct channels
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {orderedSocials.map((social) =>
                    social.href ? (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="capsule-track max-w-full"
                      >
                        <span className="capsule-pill-active inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] sm:text-[12.5px] shrink-0">
                          <span>{social.label}</span>
                        </span>
                        <span className="px-2 sm:px-2.5 text-[11.5px] sm:text-[12px] text-[#B3CFE5] inline-flex items-center gap-1 min-w-0">
                          <span className="truncate">{social.handle}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </span>
                      </a>
                    ) : (
                      <button
                        key={social.id}
                        type="button"
                        onClick={() =>
                          handleCopy(
                            social.id,
                            social.copyValue || social.handle
                          )
                        }
                        title={`Copy ${social.label} username: ${social.handle}`}
                        className="capsule-track max-w-full"
                      >
                        <span className="capsule-pill-active inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] sm:text-[12.5px] shrink-0">
                          <span>{social.label}</span>
                        </span>
                        <span className="px-2 sm:px-2.5 text-[11.5px] sm:text-[12px] text-[#B3CFE5] inline-flex items-center gap-1 min-w-0">
                          <span className="truncate">
                            {copiedKey === social.id
                              ? "Copied"
                              : social.handle}
                          </span>
                          {copiedKey === social.id ? (
                            <Check className="w-3.5 h-3.5 text-[#F6FAFD] shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1A3D63] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#B3CFE5]">
                <span>{profileData.location}</span>
                <span>{profileData.fullName}</span>
              </div>
            </div>

            {/* Right Column: Right-Aligned Availability + Stationary Inquiry Bento Card */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex justify-end">
                <AvailabilityBadge onDark />
              </div>

              <BentoCard variant="prussian" className="p-5 sm:p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Image-1 Capsule Segmented Switcher */}
                  <div className="capsule-track w-full grid grid-cols-2">
                    {(["Full-Time Role", "Freelance Project"] as const).map(
                      (option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setEngagement(option)}
                          className={
                            engagement === option
                              ? "capsule-pill-active inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[11.5px] sm:text-[12.5px] whitespace-nowrap"
                              : "capsule-circle-slot px-2 py-2 text-[11.5px] sm:text-[12.5px] gap-1.5 border-0 bg-transparent whitespace-nowrap"
                          }
                        >
                          {option === "Full-Time Role" ? (
                            <UserCheck className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Briefcase className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{option}</span>
                        </button>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or team"
                      aria-label="Your name or team"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A1931] border border-[#4A7FA7] text-[#F6FAFD] text-[16px] sm:text-[14px] placeholder:text-[#B3CFE5] focus:outline-none focus:border-[#F6FAFD] transition-colors"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A1931] border border-[#4A7FA7] text-[#F6FAFD] text-[16px] sm:text-[14px] placeholder:text-[#B3CFE5] focus:outline-none focus:border-[#F6FAFD] transition-colors"
                    />
                  </div>

                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      mode === "web2"
                        ? "Tell me about your video project, timeline, or role..."
                        : mode === "ai"
                        ? "Tell me about your AI film, brand commercial, or generative video brief..."
                        : mode === "evaluator"
                        ? "Tell me about your AI training rubric, LLM or agent evaluation suite, or QA role..."
                        : "Tell me about your protocol, partnership goal, or role..."
                    }
                    aria-label="Message"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A1931] border border-[#4A7FA7] text-[#F6FAFD] text-[16px] sm:text-[14px] placeholder:text-[#B3CFE5] focus:outline-none focus:border-[#F6FAFD] transition-colors resize-none"
                  />

                  {/* Image-1 Capsule Submit Button */}
                  <div className="capsule-track w-full">
                    <button
                      type="submit"
                      className="capsule-pill-active w-full min-h-[44px] inline-flex items-center justify-center gap-2 text-[14px]"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>Send inquiry</span>
                    </button>
                  </div>
                </form>
              </BentoCard>
            </div>
          </div>
        </BentoCard>

        {/* Stationary Flat Footer */}
        <footer className="mt-14 pt-6 border-t border-[var(--border-strong)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[var(--text-secondary)]">
          <div className="font-heading lowercase text-[15px] tracking-[-0.01em] text-[var(--text-primary)]">
            {profileData.displayName}{" "}
            <span className="font-sans normal-case text-[12.5px] tracking-normal text-[var(--text-secondary)]">
              · {profileData.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Video Editor
            </Link>
            <Link
              href="/ai-video/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              AI Video Creator
            </Link>
            <Link
              href="/ai-evaluator/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              AI Training &amp; Evaluator
            </Link>
            <Link
              href="/web3/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Web3
            </Link>
            <a
              href="https://x.com/ebukaarcryppted"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              X
            </a>
            <a
              href="https://www.linkedin.com/in/dothraki/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://contra.com/ebukaarcryppted/work"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Contra
            </a>
            <a
              href={activeResumeUrl}
              download={activeResumeFilename}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {mode === "evaluator" ? "AI Evaluator CV" : "Resume PDF"}
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

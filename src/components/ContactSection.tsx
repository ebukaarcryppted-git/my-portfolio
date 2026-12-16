"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from "lucide-react";
import { profileData, socialLinks } from "@/data/portfolio";
import {
  APPLE_SPRING,
  Floating3DCard,
  Reveal,
} from "@/components/MotionPrimitives";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";

interface ContactSectionProps {
  mode: "web2" | "web3";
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

  const orderedSocials = [...socialLinks].sort((a, b) => {
    const score = (item: (typeof socialLinks)[number]) => {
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
        ? "Web2 — Full-Stack Video Editor"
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
        <Reveal>
          <div className="bento-3d-card rounded-[28px] p-5 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
              {/* Left Column: Copy, Actions & Direct Channels */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2.5 sm:space-y-3">
                  <h2 className="font-heading text-[1.75rem] sm:text-[2.45rem] tracking-[-0.01em] leading-[1.12]">
                    {title}
                  </h2>
                  <p className="text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)] max-w-md">
                    {subtitle}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={`mailto:${profileData.email}`}
                    className="solid-pill-primary inline-flex items-center justify-center gap-2 px-6 min-h-[46px] text-[14px]"
                  >
                    <span>Email me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => handleCopy("email", profileData.email)}
                    className="solid-pill-secondary inline-flex items-center justify-center gap-2 px-5 min-h-[46px] text-[13.5px] sm:text-[14px]"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="w-4 h-4 text-[var(--accent)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{profileData.email}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Solid Social Channels Pill Grid */}
                <div className="pt-5 border-t-2 border-[var(--border-solid)] space-y-3">
                  <div className="text-[12px] text-[var(--text-tertiary)]">
                    Direct channels
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {orderedSocials.map((social) =>
                      social.href ? (
                        <motion.a
                          key={social.id}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-full bg-[var(--page-bg)] border-2 border-[var(--border-solid)] hover:border-[var(--accent)] text-[12.5px] text-[var(--text-primary)] transition-colors"
                        >
                          <span>{social.label}</span>
                          <span className="text-[var(--text-tertiary)] text-[11.5px]">
                            {social.handle}
                          </span>
                          <ArrowUpRight className="w-3 h-3 text-[var(--text-tertiary)]" />
                        </motion.a>
                      ) : (
                        <motion.button
                          key={social.id}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() =>
                            handleCopy(
                              social.id,
                              social.copyValue || social.handle
                            )
                          }
                          title={`Copy ${social.label} username: ${social.handle}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-full bg-[var(--page-bg)] border-2 border-[var(--border-solid)] hover:border-[var(--accent)] text-[12.5px] text-[var(--text-primary)] transition-colors"
                        >
                          <span>{social.label}</span>
                          <span className="text-[var(--text-tertiary)] text-[11.5px]">
                            {copiedKey === social.id
                              ? "Copied"
                              : social.handle}
                          </span>
                          {copiedKey === social.id ? (
                            <Check className="w-3 h-3 text-[var(--accent)]" />
                          ) : (
                            <Copy className="w-3 h-3 text-[var(--text-tertiary)]" />
                          )}
                        </motion.button>
                      )
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t-2 border-[var(--border-solid)] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--text-tertiary)]">
                  <span>{profileData.location}</span>
                  <span>{profileData.fullName}</span>
                  <a
                    href={profileData.resumeUrl}
                    download="Ebuka-Chinemerem-Resume.pdf"
                    className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline font-medium"
                  >
                    <ArrowDownToLine className="w-3.5 h-3.5" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Right-Aligned Solid Pill + Floating 3D Inquiry Card */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex justify-end">
                  <AvailabilityBadge />
                </div>

                <Floating3DCard floatOffset={1} className="p-5 sm:p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Solid Segmented Inquiry Type */}
                    <div className="relative grid grid-cols-2 p-1 rounded-full bg-[var(--pill-bg)] border-2 border-[var(--border-solid)]">
                      {(["Full-Time Role", "Freelance Project"] as const).map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setEngagement(option)}
                            className={`relative z-10 py-2 sm:py-1.5 rounded-full text-[12.5px] font-medium transition-colors ${
                              engagement === option
                                ? "text-[var(--text-primary)]"
                                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {engagement === option && (
                              <motion.span
                                layoutId={`contact-engagement-pill-${mode}`}
                                transition={APPLE_SPRING}
                                className="absolute inset-0 -z-10 rounded-full bg-[var(--pill-active-bg)] border border-[var(--border-strong)]"
                              />
                            )}
                            {option}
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--page-bg)] border-2 border-[var(--border-solid)] text-[16px] sm:text-[14px] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address"
                        aria-label="Email address"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--page-bg)] border-2 border-[var(--border-solid)] text-[16px] sm:text-[14px] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>

                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        mode === "web2"
                          ? "Tell me about your video project, timeline, or role..."
                          : "Tell me about your protocol, partnership goal, or role..."
                      }
                      aria-label="Message"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--page-bg)] border-2 border-[var(--border-solid)] text-[16px] sm:text-[14px] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                    />

                    <motion.button
                      whileTap={{ scale: 0.985 }}
                      type="submit"
                      className="solid-pill-primary w-full min-h-[46px] text-[14.5px]"
                    >
                      Send inquiry
                    </motion.button>
                  </form>
                </Floating3DCard>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Solid Flat Footer */}
        <footer className="mt-14 pt-6 border-t-2 border-[var(--border-solid)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[var(--text-tertiary)]">
          <div className="font-heading lowercase text-[15px] tracking-[-0.01em] text-[var(--text-primary)]">
            {profileData.displayName}{" "}
            <span className="font-sans normal-case text-[12.5px] tracking-normal text-[var(--text-tertiary)]">
              · {profileData.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Web2 · Video
            </Link>
            <Link
              href="/web3"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Web3 · Partnerships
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
              href={profileData.resumeUrl}
              download="Ebuka-Chinemerem-Resume.pdf"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from "lucide-react";
import { profileData, socialLinks } from "@/data/portfolio";
import { APPLE_SPRING, Reveal } from "@/components/MotionPrimitives";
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

  // Order socials so the most relevant platforms appear first on each page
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
    <section id="contact" className="pt-16 sm:pt-28 pb-12 sm:pb-16 scroll-mt-16">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="bento-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
              {/* Left Calm Copy, Direct Actions & Social Pills */}
              <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-3">
                  <h2 className="font-heading text-[1.75rem] sm:text-[2.45rem] tracking-[-0.01em] leading-[1.12]">
                    {title}
                  </h2>
                  <p className="text-[15px] sm:text-[17px] leading-[1.55] text-[var(--text-secondary)] max-w-md">
                    {subtitle}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={`mailto:${profileData.email}`}
                    className="apple-pill-primary inline-flex items-center justify-center gap-2 px-5 min-h-[44px] text-[14px]"
                  >
                    <span>Email me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => handleCopy("email", profileData.email)}
                    className="apple-pill-secondary inline-flex items-center justify-center gap-2 px-4 sm:px-5 min-h-[44px] text-[13.5px] sm:text-[14px]"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="w-4 h-4 text-[#30D158]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 opacity-70 shrink-0" />
                        <span className="truncate">{profileData.email}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Social Channels Pill Grid */}
                <div className="pt-4 border-t border-[var(--hairline)] space-y-2.5">
                  <div className="text-[12px] text-[var(--text-tertiary)]">
                    Direct channels
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {orderedSocials.map((social) =>
                      social.href ? (
                        <motion.a
                          key={social.id}
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.97 }}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-full bg-[var(--page-bg)] border border-[var(--hairline)] hover:border-[var(--hairline-strong)] text-[12.5px] text-[var(--text-primary)] transition-colors"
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
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() =>
                            handleCopy(
                              social.id,
                              social.copyValue || social.handle
                            )
                          }
                          title={`Copy ${social.label} username: ${social.handle}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-full bg-[var(--page-bg)] border border-[var(--hairline)] hover:border-[var(--hairline-strong)] text-[12.5px] text-[var(--text-primary)] transition-colors"
                        >
                          <span>{social.label}</span>
                          <span className="text-[var(--text-tertiary)] text-[11.5px]">
                            {copiedKey === social.id
                              ? "Copied"
                              : social.handle}
                          </span>
                          {copiedKey === social.id ? (
                            <Check className="w-3 h-3 text-[#30D158]" />
                          ) : (
                            <Copy className="w-3 h-3 text-[var(--text-tertiary)]" />
                          )}
                        </motion.button>
                      )
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--text-tertiary)]">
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

              {/* Right Column: Redesigned Status Badge (Right-Aligned) + Minimalist Message Sheet */}
              <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
                <div className="flex justify-end">
                  <AvailabilityBadge />
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-3.5 sm:space-y-4 bg-[var(--page-bg)] rounded-[20px] sm:rounded-[22px] p-4 sm:p-6 border border-[var(--hairline)]"
                >
                {/* iOS Segmented Inquiry Type with Spring Sliding Pill */}
                <div className="relative grid grid-cols-2 p-[3px] rounded-full bg-[var(--pill-bg)]">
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
                            style={{
                              backgroundColor: "var(--pill-active-bg)",
                              boxShadow: "var(--pill-active-shadow)",
                            }}
                            className="absolute inset-0 -z-10 rounded-full"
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-1)] border border-[var(--hairline)] text-[16px] sm:text-[14px] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-1)] border border-[var(--hairline)] text-[16px] sm:text-[14px] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-1)] border border-[var(--hairline)] text-[16px] sm:text-[14px] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                />

                <motion.button
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  className="apple-pill-primary w-full min-h-[46px] text-[14.5px]"
                >
                  Send inquiry
                </motion.button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quiet Apple-Style Footer */}
        <footer className="mt-14 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[var(--text-tertiary)]">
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

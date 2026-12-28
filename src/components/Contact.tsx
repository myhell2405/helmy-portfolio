"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { BlurReveal, ParallaxFrame } from "@/components/ui/MotionPrimitives";

const socials = [
  {
    name: "GitHub",
    handleEn: "@myhell2405",
    handleId: "@myhell2405",
    href: "https://github.com/myhell2405",
    accent: "#7C3AED",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .7a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.81 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .7Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handleEn: "Connect professionally",
    handleId: "Terhubung secara profesional",
    href: "https://www.linkedin.com/in/myhell2405",
    accent: "#60A5FA",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.25 6.94 1.97 1.97 0 0 0 5.25 3ZM20.44 13.41c0-3.47-1.85-5.09-4.32-5.09-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36V20h3.38v-5.7c0-1.5.28-2.95 2.14-2.95 1.84 0 1.87 1.72 1.87 3.05V20h3.69v-6.59Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handleEn: "@hlmy.akrim",
    handleId: "@hlmy.akrim",
    href: "https://www.instagram.com/hlmy.akrim/",
    accent: "#6366F1",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-5 w-5"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    handleEn: "Facebook Profile",
    handleId: "Profil Facebook",
    href: "https://www.facebook.com/share/19scoeS3ey/",
    accent: "#60A5FA",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M14.5 8.5V6.8c0-.8.5-1 1-1h2.5V2h-3.5C10.8 2 9.5 4.2 9.5 6.5v2H7v4h2.5v9.5h5V12.5h3l.5-4h-3.5Z" />
      </svg>
    ),
  },
  {
    name: "X",
    handleEn: "@mmyyeelll",
    handleId: "@mmyyeelll",
    href: "https://x.com/mmyyeelll",
    accent: "#A1A1B5",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.4L2.8 2h6.4l4.5 5.9L18.9 2Zm-1.1 17.8h1.7L8.1 4.1H6.3l11.5 15.7Z" />
      </svg>
    ),
  },
];

const EMAIL = "helmyakrim@gmail.com";

export default function Contact() {
  const { t, unlockAchievement } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      unlockAchievement("connector");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-12 md:py-24"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[30%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[150px]" />
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_75%)]" />
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-[family-name:var(--font-space-grotesk)] text-[18vw] font-bold leading-none tracking-[-0.08em] text-[var(--text)] opacity-[0.025]">
          CONNECT
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <BlurReveal origin="bottom" distance={30} className="max-w-5xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--accent)]" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
              {t("06 // Contact", "06 // Kontak")}
            </p>
          </div>

          <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(3.2rem,9vw,7.5rem)] font-bold leading-[0.86] tracking-[-0.06em] text-[var(--text)]">
            {t("Let's", "Mari")}
            <br />
            <span className="bg-gradient-to-r from-[var(--text-dim)] via-[var(--accent-light)] to-[var(--accent)] bg-clip-text text-transparent">
              {t("connect.", "terhubung.")}
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--text-muted)] md:text-lg">
            {t(
              "Have an idea, opportunity, or simply want to discuss technology and data? My inbox is always open.",
              "Punya ide, peluang, atau sekadar ingin mendiskusikan teknologi dan data? Kotak masuk saya selalu terbuka.",
            )}
          </p>
        </BlurReveal>

        {/* Main contact area */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Email Bento Card */}
          <ParallaxFrame offset={12} className="h-full">
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 22, filter: "blur(8px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-7 md:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent-light)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-5 w-5"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                      Email
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {t("Best way to reach me", "Cara terbaik menghubungi saya")}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                >
                  {copied ? t("✓ Copied!", "✓ Tersalin!") : t("Copy Email", "Salin Email")}
                </button>
              </div>

              <div className="mt-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${EMAIL}`}
                    onClick={() => unlockAchievement("connector")}
                    className="break-all font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-[-0.03em] text-[var(--text)] transition-colors hover:text-[var(--accent-light)] md:text-4xl"
                  >
                    {EMAIL}
                  </a>

                  <a
                    href={`mailto:${EMAIL}`}
                    onClick={() => unlockAchievement("connector")}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    {t("Send a message", "Kirim pesan")} ↗
                  </a>
                </div>

                <p className="mt-4 max-w-md text-sm leading-6 text-[var(--text-muted)]">
                  {t(
                    "Collaboration, opportunities, projects, or professional conversations.",
                    "Kolaborasi, peluang, proyek, atau percakapan profesional.",
                  )}
                </p>

                {/* WhatsApp quick contact inside the Email card */}
                <a
                  href="https://wa.me/6285263679022?s=t"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => unlockAchievement("connector")}
                  className="group/wa mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/80 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/55 hover:bg-[#25D366]/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#25D366]/35 bg-[#25D366]/15 text-[#25D366] transition-transform duration-300 group-hover/wa:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M12.04 2C6.54 2 2.08 6.46 2.08 11.96c0 1.75.46 3.46 1.33 4.97L2 22l5.2-1.36a9.93 9.93 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96C22.01 6.46 17.54 2 12.04 2Zm5.83 14.08c-.25.7-1.45 1.33-2 1.41-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.73-.17 1.43Z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#25D366]">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                        +62 852-6367-9022
                      </p>
                    </div>
                  </div>
                  <span className="text-base text-[var(--text-dim)] transition-transform duration-200 group-hover/wa:translate-x-1 group-hover/wa:text-[#25D366]">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                {t("Direct response within 24h", "Respon dalam 24 jam")}
              </span>
            </div>
          </SpotlightCard>
            </motion.div>
          </ParallaxFrame>

          {/* Social cards with staggered slide-in */}
          <div className="flex flex-col gap-3">
            {socials.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, x: 20, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: false, amount: 0.18 }}
                whileHover={shouldReduceMotion ? undefined : { x: 6, scale: 1.01 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 backdrop-blur-md transition-colors duration-300 hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--social-accent)]"
                      style={{ "--social-accent": social.accent } as React.CSSProperties}
                    >
                      {social.icon}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[var(--text)]">
                          {social.name}
                        </p>
                        <span className="font-mono text-[10px] text-[var(--text-dim)]">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {t(social.handleEn, social.handleId)}
                      </p>
                    </div>
                  </div>

                  <span className="text-lg text-[var(--text-dim)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent-light)]">
                    ↗
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Availability CTA */}
        <SpotlightCard className="mt-5 p-7 md:p-10">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                  {t("Open to opportunities", "Terbuka untuk peluang")}
                </p>
              </div>

              <h3 className="mt-4 max-w-xl font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold leading-tight text-[var(--text)] md:text-3xl">
                {t("Let's build something", "Mari membangun sesuatu")}{" "}
                <span className="text-[var(--accent-light)]">
                  {t("meaningful.", "yang bermakna.")}
                </span>
              </h3>

              <p className="mt-2.5 text-sm text-[var(--text-muted)]">
                {t(
                  "Always interested in impactful ideas, collaborations, and technology.",
                  "Selalu tertarik pada ide menarik, kolaborasi, dan teknologi.",
                )}
              </p>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              onClick={() => unlockAchievement("connector")}
              className="group mt-6 inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--text)] px-6 py-3.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-white md:mt-0"
            >
              {t("Get in touch", "Hubungi saya")}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </SpotlightCard>

        {/* Bottom divider */}
        <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--text-dim)]">
          <p>{t("06 — Contact", "06 — Kontak")}</p>
          <a
            href="#analytics"
            className="text-[var(--accent-light)] transition-colors hover:underline"
          >
            {t("Continue to Analytics Lab ↓", "Lanjut ke Lab Analitik ↓")}
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ModalShell from "@/components/ui/ModalShell";
import { BlurReveal, ParallaxFrame } from "@/components/ui/MotionPrimitives";

const highlights = [
  { en: "Information Systems", id: "Sistem Informasi" },
  { en: "Database Management", id: "Manajemen Basis Data" },
  { en: "System Analysis & Design", id: "Analisis & Desain Sistem" },
  { en: "Web Development", id: "Pengembangan Web" },
  { en: "Data Analytics", id: "Analitik Data" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Education() {
  const { t, unlockAchievement } = usePortfolio();
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const gpaRatio = 3.63 / 4.0;
  const dashOffset = circumference * (1 - gpaRatio);

  return (
    <section
      id="education"
      className="relative overflow-hidden px-6 py-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <BlurReveal origin="right" className="mb-8 grid gap-5 md:mb-12 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
                {t("03 // Education", "03 // Pendidikan")}
              </p>
            </div>

            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)] md:text-6xl">
              {t("Academic foundation", "Fondasi akademis")}
              <br />
              <span className="text-[var(--text-dim)]">
                {t("that shaped how I think.", "yang membentuk cara berpikir.")}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--text-muted)] lg:justify-self-end lg:text-right">
            {t(
              "Education gave me the foundation to understand systems, technology, and the problems they are built to solve.",
              "Pendidikan memberi saya fondasi untuk memahami sistem, teknologi, dan masalah yang ingin diselesaikannya.",
            )}
          </p>
        </BlurReveal>

        {/* Education Bento Card with scroll parallax */}
        <ParallaxFrame offset={16}>
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 24, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, ease }}
          >
            <SpotlightCard className="p-6 sm:p-10">
              <article className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
                {/* Period & GPA Ring */}
                <div className="flex flex-row items-center justify-between gap-4 lg:flex-col lg:items-start lg:justify-start">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-dim)]">
                      {t("Timeline", "Periode")}
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-[var(--text)]">
                      2022 — 2026
                    </p>
                    <div className="mt-3 hidden h-px w-12 bg-[var(--accent)] lg:block" />
                  </div>

                  {/* Animated GPA Ring */}
                  <motion.div
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }
                    }
                    className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 lg:mt-6"
                  >
                    <div className="relative flex h-20 w-20 items-center justify-center">
                      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                        <circle
                          cx="40"
                          cy="40"
                          r={radius}
                          fill="none"
                          stroke="var(--border-strong)"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="40"
                          cy="40"
                          r={radius}
                          fill="none"
                          stroke="var(--accent-light)"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          initial={{
                            strokeDashoffset: shouldReduceMotion
                              ? dashOffset
                              : circumference,
                          }}
                          whileInView={{ strokeDashoffset: dashOffset }}
                          viewport={{ once: false, amount: 0.35 }}
                          transition={{ duration: 1.25, ease }}
                        />
                      </svg>
                      <span className="absolute font-mono text-sm font-bold text-[var(--text)]">
                        3.63
                      </span>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-light)]">
                        {t("GPA / IPK", "IPK")}
                      </p>
                      <p className="mt-0.5 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[var(--text)]">
                        3.63 / 4.00
                      </p>
                      <p className="font-mono text-[10px] text-[var(--text-dim)]">
                        S.Kom
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Main Content */}
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-dim)]">
                    {t("Bachelor's Degree", "Sarjana (S1)")}
                  </p>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
                    {t(
                      "Bachelor of Information Systems",
                      "Sarjana Sistem Informasi",
                    )}
                  </h3>

                  <p className="mt-2 text-base font-medium text-[var(--accent-light)]">
                    Universitas Metamedia
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)] md:text-base">
                    {t(
                      "Studied information systems with a focus on system analysis, databases, software development, and digital solutions.",
                      "Mempelajari sistem informasi dengan fokus pada analisis sistem, basis data, pengembangan perangkat lunak, dan solusi digital.",
                    )}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        unlockAchievement("connector");
                        setIsTranscriptOpen(true);
                      }}
                      className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent)]/50 bg-[var(--accent-soft)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-light)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                    >
                      <span aria-hidden="true">↗</span>
                      {t("View academic transcript", "Lihat transkrip akademik")}
                    </motion.button>
                  </div>

                  {/* Academic highlights */}
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          staggerChildren: shouldReduceMotion ? 0 : 0.05,
                        },
                      },
                    }}
                    className="mt-7 flex flex-wrap gap-2"
                  >
                    {highlights.map((item) => (
                      <motion.span
                        key={item.en}
                        variants={{
                          hidden: shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.35, ease },
                          },
                        }}
                        whileHover={{ y: -2 }}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 text-xs text-[var(--text-muted)]"
                      >
                        {t(item.en, item.id)}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </article>
            </SpotlightCard>
          </motion.div>
        </ParallaxFrame>

        {/* Bottom statement */}
        <BlurReveal delay={0.1} className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p className="max-w-xl text-sm leading-6 text-[var(--text-muted)]">
            {t(
              "The degree is only the foundation. Continuous learning and practical projects are where the real growth happens.",
              "Gelar hanyalah fondasi. Pembelajaran berkelanjutan dan proyek praktik adalah tempat pertumbuhan nyata terjadi.",
            )}
          </p>

          <span className="font-mono text-xs text-[var(--text-dim)]">
            {t("03 — Education", "03 — Pendidikan")}
          </span>
        </BlurReveal>
      </div>

      {/* Transcript Modal */}
      <ModalShell
        isOpen={isTranscriptOpen}
        onClose={() => setIsTranscriptOpen(false)}
        ariaLabelledBy="transcript-preview-title"
        maxWidthClass="max-w-4xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
          <h2
            id="transcript-preview-title"
            className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[var(--text)]"
          >
            {t("Academic Transcript", "Transkrip Akademik")}
          </h2>
          <button
            type="button"
            aria-label={t(
              "Close academic transcript preview",
              "Tutup pratinjau transkrip akademik",
            )}
            onClick={() => setIsTranscriptOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-xl text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
          >
            ×
          </button>
        </div>

        <iframe
          src="/documents/transcript-sample.pdf"
          title="Academic transcript preview"
          className="h-[65vh] min-h-[420px] w-full bg-white"
        />
      </ModalShell>
    </section>
  );
}

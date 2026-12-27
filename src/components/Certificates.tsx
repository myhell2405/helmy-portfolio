"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ModalShell from "@/components/ui/ModalShell";
import { BlurReveal, ParallaxFrame } from "@/components/ui/MotionPrimitives";

const certificates = [
  {
    src: "/images/certificates/Certificate1.jpg",
    label: "KDMI Certificate",
    tagEn: "National Debate",
    tagId: "Debat Nasional",
    isPortrait: false,
  },
  {
    src: "/images/certificates/Certificate2.jpg",
    label: "P2MW Certificate",
    tagEn: "Entrepreneurship",
    tagId: "Kewirausahaan",
    isPortrait: true,
  },
  {
    src: "/images/certificates/Certificate3.png",
    label: "TOEFL Certificate",
    tagEn: "English Proficiency",
    tagId: "Kemampuan Bahasa Inggris",
    isPortrait: true,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Certificates() {
  const { t, unlockAchievement } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [selectedCertificate, setSelectedCertificate] =
    useState<(typeof certificates)[number] | null>(null);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden px-6 py-12 md:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        <BlurReveal className="mb-8 grid gap-5 md:mb-12 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
                {t("04 // Certificates", "04 // Sertifikat")}
              </p>
            </div>

            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)] md:text-6xl">
              {t("Learning, backed by", "Pembelajaran, didukung oleh")}
              <br />
              <span className="text-[var(--text-dim)]">
                {t("recognized progress.", "pencapaian yang diakui.")}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--text-muted)] lg:justify-self-end lg:text-right">
            {t(
              "Verified credentials across national debate competition, entrepreneurship funding, and English proficiency.",
              "Kredensial terverifikasi dari kompetisi debat nasional, pendanaan kewirausahaan, dan kemahiran bahasa Inggris.",
            )}
          </p>
        </BlurReveal>

        <ParallaxFrame offset={14}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.src}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24, filter: "blur(8px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -7, scale: 1.015 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.09,
                  ease,
                }}
              >
                <SpotlightCard className="p-3">
                  <button
                    type="button"
                    aria-label={`View ${certificate.label}`}
                    onClick={() => {
                      unlockAchievement("analyst");
                      setSelectedCertificate(certificate);
                    }}
                    className="group block w-full text-left focus-visible:outline-none"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]">
                      <Image
                        src={certificate.src}
                        alt={certificate.label}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                      {/* Shimmer sweep on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />
                      <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                        ↗
                      </span>
                    </span>

                    <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
                      <span className="text-sm font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent-light)]">
                        {certificate.label}
                      </span>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        {t(certificate.tagEn, certificate.tagId)}
                      </span>
                    </div>
                  </button>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </ParallaxFrame>

        <BlurReveal delay={0.1} className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-dim)]">
            {t(
              "Select any certificate to inspect full size",
              "Pilih sertifikat untuk melihat ukuran penuh",
            )}
          </p>
          <span className="font-mono text-xs text-[var(--text-dim)]">
            {t("04 — Certificates", "04 — Sertifikat")}
          </span>
        </BlurReveal>
      </div>

      {/* Lightbox Modal */}
      <ModalShell
        isOpen={selectedCertificate !== null}
        onClose={() => setSelectedCertificate(null)}
        ariaLabel="Certificate preview"
        maxWidthClass="max-w-5xl"
      >
        {selectedCertificate && (
          <div className="relative flex flex-col items-center p-4 sm:p-6">
            <div className="mb-4 flex w-full items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-light)]">
                  {t(selectedCertificate.tagEn, selectedCertificate.tagId)}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[var(--text)]">
                  {selectedCertificate.label}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t(
                  "Close certificate preview",
                  "Tutup pratinjau sertifikat",
                )}
                onClick={() => setSelectedCertificate(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] text-xl text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
              >
                ×
              </button>
            </div>

            <Image
              src={selectedCertificate.src}
              alt={selectedCertificate.label}
              width={selectedCertificate.isPortrait ? 1127 : 1600}
              height={selectedCertificate.isPortrait ? 1600 : 1131}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>
        )}
      </ModalShell>
    </section>
  );
}

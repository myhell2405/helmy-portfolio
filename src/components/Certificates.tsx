"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const certificates = [
  {
    src: "/images/certificates/Certificate1.jpg",
    label: "KDMI Certificate",
    isSample: false,
    isPortrait: false,
  },
  {
    src: "/images/certificates/Certificate2.jpg",
    label: "P2MW Certificate",
    isSample: false,
    isPortrait: true,
  },
  {
    src: "/images/certificates/Certificate3.png",
    label: "TOEFL Certificate",
    isSample: false,
    isPortrait: true,
  },
];

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<(typeof certificates)[number] | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedCertificate]);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden px-6 py-10 md:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[#7C3AED]/8 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 grid gap-5 md:mb-14 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#7C3AED]" />
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#A1A1A1]">
                Certificates
              </p>
            </div>

            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#F5F5F5] md:text-6xl lg:text-7xl">
              Learning, backed by
              <br />
              <span className="text-[#737373]">recognized progress.</span>
            </h2>
          </div>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <button
              key={certificate.src}
              type="button"
              aria-label={`View ${certificate.label}`}
              onClick={() => setSelectedCertificate(certificate)}
              className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A78BFA]"
            >
              <span
                className={`relative block overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#111111] ${
                  certificate.isPortrait ? "aspect-[7/10]" : "aspect-[7/5]"
                }`}
              >
                <Image
                  src={certificate.src}
                  alt={certificate.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </span>
              <span className="mt-3 block text-sm text-[#A1A1A1]">
                {certificate.label}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-center text-xs uppercase tracking-[0.16em] text-[#737373]">
          Select a certificate to view it full size
        </p>
      </div>

      {selectedCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl items-center justify-center rounded-2xl border border-white/15 bg-[#0D0D0D] p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedCertificate.src}
              alt={selectedCertificate.label}
              width={selectedCertificate.isPortrait ? 1127 : 1600}
              height={selectedCertificate.isPortrait ? 1600 : 1131}
              className="max-h-[82vh] w-auto max-w-full rounded-lg object-contain"
            />
            {selectedCertificate.isSample && (
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/75 px-4 py-2 text-center text-xs text-white">
                Sample image — replace with your real certificate before publishing.
              </p>
            )}
            <button
              type="button"
              aria-label="Close certificate preview"
              onClick={() => setSelectedCertificate(null)}
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-xl text-white transition-colors hover:border-[#A78BFA] hover:bg-[#7C3AED]"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

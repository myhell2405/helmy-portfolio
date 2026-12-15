"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";

const skillGroups = [
  {
    number: "01",
    code: "BA",
    categoryEn: "Business Analysis",
    categoryId: "Analisis Bisnis",
    descriptionEn:
      "Translating business needs into actionable technical requirements, user stories, and streamlined workflows.",
    descriptionId:
      "Menerjemahkan kebutuhan bisnis menjadi spesifikasi teknis, user stories, dan alur kerja yang terstruktur.",
    accent: "#38BDF8",
    skills: [
      "Requirement Elicitation",
      "SRS Documentation",
      "BPMN / Flowchart",
      "User Stories & Backlog",
      "Agile Scrum",
      "Stakeholder Management",
    ],
  },
  {
    number: "02",
    code: "SA",
    categoryEn: "System Analysis",
    categoryId: "Analisis Sistem",
    descriptionEn:
      "Designing resilient software architectures, relational databases, and clear functional specifications.",
    descriptionId:
      "Merancang arsitektur perangkat lunak yang tangguh, basis data relasional, dan spesifikasi fungsional yang jelas.",
    accent: "#A78BFA",
    skills: [
      "UML Modeling (Use Case, Activity, Sequence)",
      "Database Design (ERD & Normalization)",
      "System Architecture",
      "Functional Specifications",
      "Software Testing & QA",
    ],
  },
  {
    number: "03",
    code: "DEV",
    categoryEn: "Software Development",
    categoryId: "Pengembangan Perangkat Lunak",
    descriptionEn:
      "Building structured, scalable, and responsive applications across modern web and desktop platforms.",
    descriptionId:
      "Membangun aplikasi terstruktur, skalabel, dan responsif pada platform web dan desktop modern.",
    accent: "#34D399",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "PHP & Laravel",
      "Electron",
      "Tailwind CSS",
      "RESTful APIs",
      "Cloudflare Workers & D1",
      "Git / GitHub",
    ],
  },
  {
    number: "04",
    code: "DATA",
    categoryEn: "Data Analytics",
    categoryId: "Analitik Data",
    descriptionEn:
      "Transforming complex datasets into actionable insights, automated calculations, and interactive visualizations.",
    descriptionId:
      "Mengubah dataset kompleks menjadi insight bermanfaat, kalkulasi otomatis, dan visualisasi interaktif.",
    accent: "#FBBF24",
    skills: [
      "Python",
      "SQL",
      "Pandas & NumPy",
      "Matplotlib & Seaborn",
      "Jupyter Notebook",
      "Looker Studio",
      "Excel & Spreadsheets",
      "Exploratory Data Analysis (EDA)",
    ],
  },
];

export default function Skills() {
  const { t } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [focusedGroup, setFocusedGroup] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 md:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--accent)]" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
              {t("03 // Skills & Capabilities", "03 // Keahlian & Kapabilitas")}
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)] md:text-6xl">
              {t("Tools I use to turn", "Perangkat untuk mengubah")}
              <br />
              <span className="text-[var(--text-dim)]">
                {t("ideas into solutions.", "ide menjadi solusi.")}
              </span>
            </h2>

            <p className="max-w-md text-sm leading-6 text-[var(--text-muted)] lg:justify-self-end lg:text-right">
              {t(
                "A structured toolkit spanning business analysis, systems architecture, full-stack engineering, and data analytics.",
                "Rangkaian keahlian lintas analisis bisnis, arsitektur sistem, rekayasa perangkat lunak, dan analitik data.",
              )}
            </p>
          </div>
        </div>

        {/* 2x2 Bento Matrix */}
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const isDimmed = focusedGroup !== null && focusedGroup !== group.number;
            return (
              <motion.div
                key={group.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setFocusedGroup(group.number)}
                onMouseLeave={() => setFocusedGroup(null)}
                className={`transition-opacity duration-300 ${
                  isDimmed ? "opacity-65" : "opacity-100"
                }`}
              >
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-[var(--text-dim)]">
                      {group.number} {"//"} {group.code}
                    </span>
                    <span
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[10px] font-semibold"
                      style={{ color: group.accent }}
                    >
                      {group.skills.length} {t("skills", "keahlian")}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[var(--text)] md:text-3xl">
                    {t(group.categoryEn, group.categoryId)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-[var(--text-muted)]">
                    {t(group.descriptionEn, group.descriptionId)}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--accent)]/60 hover:text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p className="max-w-2xl font-[family-name:var(--font-space-grotesk)] text-xl font-medium leading-tight text-[var(--text-muted)] md:text-2xl">
            {t("Always learning.", "Selalu belajar.")}{" "}
            <span className="text-[var(--text)]">
              {t("Always building.", "Selalu berkarya.")}
            </span>
          </p>

          <span className="font-mono text-xs text-[var(--text-dim)]">
            {t("03 — Skills", "03 — Keahlian")}
          </span>
        </div>
      </div>
    </section>
  );
}

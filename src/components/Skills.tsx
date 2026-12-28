"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import { BlurReveal } from "@/components/ui/MotionPrimitives";

interface SkillItem {
  name: string;
  color: string;
  icon: ReactNode;
}

const iconClass = "h-4 w-4 shrink-0";

function BadgeIcon({ path }: { path: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
      aria-hidden="true"
    >
      {path}
    </svg>
  );
}

const skillGroups: {
  number: string;
  code: string;
  categoryEn: string;
  categoryId: string;
  descriptionEn: string;
  descriptionId: string;
  accent: string;
  skills: SkillItem[];
}[] = [
  {
    number: "01",
    code: "BA",
    categoryEn: "Business Analysis",
    categoryId: "Analisis Bisnis",
    descriptionEn:
      "Translating business needs into actionable technical requirements, user stories, and streamlined workflows.",
    descriptionId:
      "Menerjemahkan kebutuhan bisnis menjadi spesifikasi teknis, user stories, dan alur kerja yang terstruktur.",
    accent: "#0EA5E9",
    skills: [
      {
        name: "Requirement Elicitation",
        color: "#0EA5E9",
        icon: <BadgeIcon path={<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></>} />,
      },
      {
        name: "SRS Documentation",
        color: "#38BDF8",
        icon: <BadgeIcon path={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>} />,
      },
      {
        name: "BPMN / Flowchart",
        color: "#06B6D4",
        icon: <BadgeIcon path={<><rect x="3" y="4" width="6" height="5" rx="1" /><rect x="15" y="15" width="6" height="5" rx="1" /><path d="M9 6.5h4a2 2 0 0 1 2 2V15" /></>} />,
      },
      {
        name: "User Stories & Backlog",
        color: "#22D3EE",
        icon: <BadgeIcon path={<><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="3.5" cy="6" r="1" /><circle cx="3.5" cy="12" r="1" /><circle cx="3.5" cy="18" r="1" /></>} />,
      },
      {
        name: "Agile Scrum",
        color: "#60A5FA",
        icon: <BadgeIcon path={<><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></>} />,
      },
      {
        name: "Stakeholder Management",
        color: "#0284C7",
        icon: <BadgeIcon path={<><circle cx="9" cy="8" r="3" /><path d="M3 19a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14a5 5 0 0 1 5 5" /></>} />,
      },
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
    accent: "#7C3AED",
    skills: [
      {
        name: "UML Modeling",
        color: "#A78BFA",
        icon: <BadgeIcon path={<><rect x="3" y="3" width="7" height="5" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="8.5" y="16" width="7" height="5" rx="1" /><path d="M6.5 8v4h11V8M12 12v4" /></>} />,
      },
      {
        name: "Database Design (ERD)",
        color: "#8B5CF6",
        icon: <BadgeIcon path={<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>} />,
      },
      {
        name: "System Architecture",
        color: "#C084FC",
        icon: <BadgeIcon path={<><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>} />,
      },
      {
        name: "Functional Specs",
        color: "#9333EA",
        icon: <BadgeIcon path={<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m9 10 2 2 4-4M8 16h8" /></>} />,
      },
      {
        name: "Software Testing & QA",
        color: "#E879F9",
        icon: <BadgeIcon path={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>} />,
      },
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
    accent: "#10B981",
    skills: [
      {
        name: "Next.js",
        color: "#F8FAFC",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 7.75 16.32L10.3 6.6H8.8v10.8h1.4V8.8l8.1 10.22A10 10 0 0 0 12 2Zm2.5 5.4v6.1l1.4 1.75V7.4h-1.4Z" />
          </svg>
        ),
      },
      {
        name: "React",
        color: "#61DAFB",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={iconClass} aria-hidden="true">
            <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: "TypeScript",
        color: "#3178C6",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" opacity="0.22" />
            <text x="12" y="16" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="monospace" fill="currentColor">TS</text>
          </svg>
        ),
      },
      {
        name: "PHP & Laravel",
        color: "#FF2D20",
        icon: <BadgeIcon path={<><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m12 12 8-4.5M12 12v9M12 12 4 7.5" /></>} />,
      },
      {
        name: "Electron",
        color: "#47848F",
        icon: <BadgeIcon path={<><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(45 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-45 12 12)" /></>} />,
      },
      {
        name: "Tailwind CSS",
        color: "#38BDF8",
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
          </svg>
        ),
      },
      {
        name: "RESTful APIs",
        color: "#10B981",
        icon: <BadgeIcon path={<><path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 7l-3 10" /></>} />,
      },
      {
        name: "Cloudflare Workers",
        color: "#F38020",
        icon: <BadgeIcon path={<><path d="M17.5 19H6.5a4 4 0 0 1-.8-7.92A6 6 0 0 1 17.3 9a4.5 4.5 0 0 1 .2 10Z" /></>} />,
      },
      {
        name: "Git / GitHub",
        color: "#F05032",
        icon: <BadgeIcon path={<><circle cx="6" cy="6" r="2.2" /><circle cx="18" cy="6" r="2.2" /><circle cx="12" cy="18" r="2.2" /><path d="M6 8.2v2a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4v-2M12 14.2v1.6" /></>} />,
      },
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
    accent: "#6366F1",
    skills: [
      {
        name: "Python",
        color: "#3776AB",
        icon: <BadgeIcon path={<><path d="M12 3c-3 0-3 1.4-3 3v2h6V7c0-1.6-1-4-3-4Z" /><path d="M9 8H6a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h2v-2a3 3 0 0 1 3-3h4V8" /><path d="M12 21c3 0 3-1.4 3-3v-2H9v1c0 1.6 1 4 3 4Z" /><circle cx="10.2" cy="5.6" r="0.6" fill="currentColor" /><circle cx="13.8" cy="18.4" r="0.6" fill="currentColor" /></>} />,
      },
      {
        name: "SQL",
        color: "#336791",
        icon: <BadgeIcon path={<><ellipse cx="12" cy="6" rx="7" ry="2.5" /><path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" /></>} />,
      },
      {
        name: "Pandas & NumPy",
        color: "#E70488",
        icon: <BadgeIcon path={<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></>} />,
      },
      {
        name: "Matplotlib & Seaborn",
        color: "#3B82F6",
        icon: <BadgeIcon path={<><path d="M3 20h18M6 17v-6M11 17V7M16 17v-9M20 17v-4" /></>} />,
      },
      {
        name: "Jupyter Notebook",
        color: "#F37626",
        icon: <BadgeIcon path={<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /><circle cx="12" cy="10" r="2.5" /></>} />,
      },
      {
        name: "Looker Studio",
        color: "#4285F4",
        icon: <BadgeIcon path={<><circle cx="12" cy="12" r="9" /><path d="M12 12 17 7M12 12V3M12 12l6 6" /></>} />,
      },
      {
        name: "Excel / Spreadsheets",
        color: "#217346",
        icon: <BadgeIcon path={<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m8 9 4 6M12 9l-4 6M15 9h3M15 12h3M15 15h3" /></>} />,
      },
      {
        name: "EDA & Insights",
        color: "#818CF8",
        icon: <BadgeIcon path={<><path d="m3 17 5-5 4 4 8-9" /><path d="M15 7h5v5" /></>} />,
      },
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  const { t } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const [glitchingGroup, setGlitchingGroup] = useState<string | null>(null);

  const handleToggleGroup = (number: string) => {
    if (expandedGroup === number) {
      setExpandedGroup(null);
      return;
    }

    setExpandedGroup(number);
    if (!shouldReduceMotion) {
      setGlitchingGroup(number);
      window.setTimeout(() => {
        setGlitchingGroup((current) => (current === number ? null : current));
      }, 360);
    }
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header with directional ScrollReveal */}
        <BlurReveal origin="left" className="mb-10 md:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--accent)]" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
              {t("02 // Skills & Capabilities", "02 // Keahlian & Kapabilitas")}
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
        </BlurReveal>

        {/* 4 Centered Compact Focus Cards — click arrow to glitch-expand wide and reveal skills */}
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
          {skillGroups.map((group, index) => {
            const isExpanded = expandedGroup === group.number;
            const isGlitching = glitchingGroup === group.number;
            const slideFrom = index % 2 === 0 ? -36 : 36;

            return (
              <motion.article
                key={group.number}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, x: slideFrom, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  layout: { type: "spring", stiffness: 260, damping: 28 },
                  duration: shouldReduceMotion ? 0 : 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease,
                }}
                className={`relative overflow-hidden rounded-3xl border bg-[var(--surface)] backdrop-blur-xl transition-colors duration-300 ${
                  isExpanded
                    ? "w-full border-[var(--accent-light)]/55 shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
                    : "w-full max-w-xl border-[var(--border)] hover:border-[var(--border-strong)]"
                } ${isGlitching ? "animate-glitch-expand" : ""}`}
              >
                {/* Brief glitch flash scanline overlay when expanding */}
                {isGlitching && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_3px,rgba(139,92,246,0.12)_3px,rgba(139,92,246,0.12)_4px)]"
                  />
                )}

                {/* Subtle top accent border line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left transition-transform duration-500"
                  style={{
                    backgroundColor: group.accent,
                    transform: isExpanded ? "scaleX(1)" : "scaleX(0)",
                  }}
                />

                {/* Compact Header Row with Arrow Button */}
                <button
                  type="button"
                  onClick={() => handleToggleGroup(group.number)}
                  aria-expanded={isExpanded}
                  className="group/bar flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono text-xs font-bold tracking-[0.2em]"
                        style={{ color: group.accent }}
                      >
                        {group.number}
                      </span>
                      <span className="h-px w-5 bg-[var(--border-strong)]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                        {group.code} · {group.skills.length}{" "}
                        {t("skills", "keahlian")}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[var(--text)] transition-colors duration-200 group-hover/bar:text-[var(--accent-light)] sm:text-2xl">
                      {t(group.categoryEn, group.categoryId)}
                    </h3>
                  </div>

                  {/* Signature arrow button that triggers glitch expand */}
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-base transition-all duration-300 ${
                      isExpanded
                        ? "rotate-90 border-[var(--accent-light)] bg-[var(--accent)] text-white"
                        : "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] group-hover/bar:translate-x-0.5 group-hover/bar:border-[var(--accent)] group-hover/bar:bg-[var(--accent)] group-hover/bar:text-white"
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>

                {/* Expandable Skills Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="content"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.38, ease }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[var(--border)] px-6 pb-6 pt-5 sm:px-7">
                        <p className="max-w-3xl text-sm leading-6 text-[var(--text-muted)]">
                          {t(group.descriptionEn, group.descriptionId)}
                        </p>

                        <motion.div
                          initial="hidden"
                          animate="visible"
                          variants={{
                            hidden: {},
                            visible: {
                              transition: {
                                staggerChildren: shouldReduceMotion ? 0 : 0.035,
                                delayChildren: shouldReduceMotion ? 0 : 0.06,
                              },
                            },
                          }}
                          className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                        >
                          {group.skills.map((skill) => (
                            <motion.div
                              key={skill.name}
                              variants={{
                                hidden: shouldReduceMotion
                                  ? { opacity: 1, scale: 1 }
                                  : { opacity: 0, y: 10, scale: 0.94 },
                                visible: {
                                  opacity: 1,
                                  y: 0,
                                  scale: 1,
                                  transition: { duration: 0.28, ease },
                                },
                              }}
                              whileHover={
                                shouldReduceMotion
                                  ? undefined
                                  : { y: -2, scale: 1.02 }
                              }
                              className="group/skill flex cursor-default items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/85 px-3 py-2.5 transition-all duration-200 hover:border-[var(--skill-color)]/65 hover:shadow-[0_6px_18px_rgba(0,0,0,0.22)]"
                              style={
                                {
                                  "--skill-color": skill.color,
                                } as React.CSSProperties
                              }
                            >
                              <span
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover/skill:scale-110 group-hover/skill:-rotate-6"
                                style={{
                                  color: skill.color,
                                  backgroundColor: `${skill.color}1A`,
                                  borderColor: `${skill.color}40`,
                                }}
                              >
                                {skill.icon}
                              </span>
                              <span className="truncate text-xs font-medium text-[var(--text)]">
                                {skill.name}
                              </span>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom statement */}
        <BlurReveal delay={0.1} className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p className="max-w-2xl font-[family-name:var(--font-space-grotesk)] text-xl font-medium leading-tight text-[var(--text-muted)] md:text-2xl">
            {t("Always learning.", "Selalu belajar.")}{" "}
            <span className="text-[var(--text)]">
              {t("Always building.", "Selalu berkarya.")}
            </span>
          </p>

          <span className="font-mono text-xs text-[var(--text-dim)]">
            {t("02 — Skills", "02 — Keahlian")}
          </span>
        </BlurReveal>
      </div>
    </section>
  );
}

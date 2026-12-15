"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  usePortfolio,
  type ProjectFilter,
} from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { BlurReveal, ParallaxFrame } from "@/components/ui/MotionPrimitives";

type ChartMode = "trajectory" | "radar" | "distribution";
type DisciplineKey = "ba" | "sa" | "dev" | "data";
type RadarPresetId = "balanced" | DisciplineKey;

interface TrajectoryPoint {
  year: string;
  milestoneEn: string;
  milestoneId: string;
  ba: number;
  sa: number;
  dev: number;
  data: number;
}

const TRAJECTORY_DATA: TrajectoryPoint[] = [
  {
    year: "2022",
    milestoneEn: "Information Systems Foundation & Logic",
    milestoneId: "Fondasi Sistem Informasi & Logika",
    ba: 28,
    sa: 32,
    dev: 35,
    data: 24,
  },
  {
    year: "2023",
    milestoneEn: "Relational Databases, SQL & Core Modeling",
    milestoneId: "Basis Data Relasional, SQL & Pemodelan Inti",
    ba: 48,
    sa: 56,
    dev: 54,
    data: 46,
  },
  {
    year: "2024",
    milestoneEn: "Enterprise Laravel Systems & UML / SRS",
    milestoneId: "Sistem Enterprise Laravel & UML / SRS",
    ba: 72,
    sa: 78,
    dev: 75,
    data: 64,
  },
  {
    year: "2025",
    milestoneEn: "Next.js Edge Architecture & Python EDA",
    milestoneId: "Arsitektur Edge Next.js & Python EDA",
    ba: 84,
    sa: 88,
    dev: 89,
    data: 85,
  },
  {
    year: "2026",
    milestoneEn: "S.Kom Graduation · Full-Cycle Delivery",
    milestoneId: "Lulus S.Kom · Eksekusi Sistem Menyeluruh",
    ba: 92,
    sa: 94,
    dev: 93,
    data: 91,
  },
];

const DISCIPLINES: {
  key: DisciplineKey;
  filterId: ProjectFilter;
  label: string;
  short: string;
  color: string;
  projectCount: number;
}[] = [
  {
    key: "ba",
    filterId: "business-analyst",
    label: "Business Analysis",
    short: "BA",
    color: "#38BDF8",
    projectCount: 1,
  },
  {
    key: "sa",
    filterId: "system-analyst",
    label: "System Analysis",
    short: "SA",
    color: "#A78BFA",
    projectCount: 4,
  },
  {
    key: "dev",
    filterId: "software-developer",
    label: "Software Dev",
    short: "DEV",
    color: "#34D399",
    projectCount: 5,
  },
  {
    key: "data",
    filterId: "data-analyst",
    label: "Data Analytics",
    short: "DATA",
    color: "#FBBF24",
    projectCount: 3,
  },
];

const RADAR_AXES: { id: string; labelEn: string; labelId: string }[] = [
  { id: "srs", labelEn: "SRS & BPMN", labelId: "SRS & BPMN" },
  { id: "uml", labelEn: "UML & ERD", labelId: "UML & ERD" },
  { id: "ui", labelEn: "Next.js / UI", labelId: "Next.js / UI" },
  { id: "backend", labelEn: "Laravel / Edge", labelId: "Laravel / Edge" },
  { id: "sql", labelEn: "SQL & DB", labelId: "SQL & DB" },
  { id: "eda", labelEn: "Python & EDA", labelId: "Python & EDA" },
];

const RADAR_PRESETS: {
  id: RadarPresetId;
  labelEn: string;
  labelId: string;
  color: string;
  values: number[];
  summaryEn: string;
  summaryId: string;
}[] = [
  {
    id: "balanced",
    labelEn: "Full Profile",
    labelId: "Profil Penuh",
    color: "#A78BFA",
    values: [90, 94, 91, 88, 92, 89],
    summaryEn:
      "Cross-functional bridge connecting stakeholder strategy, system architecture, production code, and data insight.",
    summaryId:
      "Jembatan lintas disiplin dari strategi bisnis, arsitektur sistem, kode produksi, hingga insight data.",
  },
  {
    id: "ba",
    labelEn: "Business Analyst",
    labelId: "Business Analyst",
    color: "#38BDF8",
    values: [96, 90, 74, 72, 84, 82],
    summaryEn:
      "Focused on requirement elicitation, SRS documentation, user stories, acceptance criteria, and process mapping.",
    summaryId:
      "Fokus pada elisitasi kebutuhan, dokumen SRS, user stories, kriteria penerimaan, dan pemetaan proses.",
  },
  {
    id: "sa",
    labelEn: "System Analyst",
    labelId: "System Analyst",
    color: "#A78BFA",
    values: [92, 97, 80, 88, 95, 78],
    summaryEn:
      "Focused on UML modeling, normalized ERD schemas, RBAC security design, and resilient architecture.",
    summaryId:
      "Fokus pada pemodelan UML, skema ERD ternormalisasi, desain keamanan RBAC, dan arsitektur tangguh.",
  },
  {
    id: "dev",
    labelEn: "Software Dev",
    labelId: "Software Dev",
    color: "#34D399",
    values: [76, 86, 96, 94, 88, 76],
    summaryEn:
      "Focused on Next.js 16, React 19, TypeScript, Laravel, Electron desktop apps, and Cloudflare edge stacks.",
    summaryId:
      "Fokus pada Next.js 16, React 19, TypeScript, Laravel, aplikasi desktop Electron, dan edge Cloudflare.",
  },
  {
    id: "data",
    labelEn: "Data Analyst",
    labelId: "Data Analyst",
    color: "#FBBF24",
    values: [82, 84, 74, 72, 95, 96],
    summaryEn:
      "Focused on Python, Pandas, SQL querying, data quality auditing, EDA, and executive Looker Studio dashboards.",
    summaryId:
      "Fokus pada Python, Pandas, kueri SQL, audit kualitas data, EDA, dan dashboard Looker Studio.",
  },
];

const STACK_METRICS: {
  name: string;
  category: string;
  projects: number;
  percent: number;
  color: string;
  filterId: ProjectFilter;
}[] = [
  {
    name: "System Architecture & ERD / UML",
    category: "System Analyst",
    projects: 4,
    percent: 94,
    color: "#A78BFA",
    filterId: "system-analyst",
  },
  {
    name: "Python, Pandas & Data Visualization",
    category: "Data Analyst",
    projects: 3,
    percent: 91,
    color: "#FBBF24",
    filterId: "data-analyst",
  },
  {
    name: "Next.js 16, React 19 & TypeScript",
    category: "Software Developer",
    projects: 2,
    percent: 93,
    color: "#38BDF8",
    filterId: "software-developer",
  },
  {
    name: "PHP, Laravel & Relational SQL",
    category: "Software Developer",
    projects: 3,
    percent: 90,
    color: "#34D399",
    filterId: "software-developer",
  },
  {
    name: "SRS, BPMN & Agile Backlog",
    category: "Business Analyst",
    projects: 2,
    percent: 92,
    color: "#F472B6",
    filterId: "business-analyst",
  },
];

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    path += ` C ${midX.toFixed(1)} ${p0.y.toFixed(1)}, ${midX.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return path;
}

function buildAreaPath(
  points: { x: number; y: number }[],
  baselineY: number,
): string {
  if (points.length === 0) return "";
  const line = buildSmoothPath(points);
  const last = points[points.length - 1];
  const first = points[0];
  return `${line} L ${last.x.toFixed(1)} ${baselineY} L ${first.x.toFixed(1)} ${baselineY} Z`;
}

export default function AnalyticsLab() {
  const { t, setActiveProjectFilter, unlockAchievement } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  const [mode, setMode] = useState<ChartMode>("trajectory");
  const [hoveredIndex, setHoveredIndex] = useState<number>(
    TRAJECTORY_DATA.length - 1,
  );
  const [visibleSeries, setVisibleSeries] = useState<
    Record<DisciplineKey, boolean>
  >({
    ba: true,
    sa: true,
    dev: true,
    data: true,
  });
  const [pulseEnabled, setPulseEnabled] = useState(true);
  const [replaySeed, setReplaySeed] = useState(0);
  const [radarPreset, setRadarPreset] = useState<RadarPresetId>("balanced");

  // Trajectory chart geometry
  const svgW = 760;
  const svgH = 320;
  const padL = 46;
  const padR = 26;
  const padT = 28;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const baselineY = padT + plotH;

  const seriesPaths = useMemo(() => {
    return DISCIPLINES.map((disc) => {
      const coords = TRAJECTORY_DATA.map((pt, idx) => {
        const x =
          padL + (idx / (TRAJECTORY_DATA.length - 1)) * plotW;
        const val = pt[disc.key];
        const y = padT + plotH - (val / 100) * plotH;
        return { x, y, value: val };
      });
      return {
        ...disc,
        coords,
        linePath: buildSmoothPath(coords),
        areaPath: buildAreaPath(coords, baselineY),
      };
    });
  }, [baselineY, padL, padT, plotH, plotW]);

  const activePoint = TRAJECTORY_DATA[hoveredIndex] ?? TRAJECTORY_DATA[4];
  const activeX =
    padL + (hoveredIndex / (TRAJECTORY_DATA.length - 1)) * plotW;

  // Radar geometry
  const radarCx = 210;
  const radarCy = 185;
  const radarMaxR = 128;

  const activeRadarPreset =
    RADAR_PRESETS.find((p) => p.id === radarPreset) ?? RADAR_PRESETS[0];

  const radarPolygonPoints = useMemo(() => {
    return activeRadarPreset.values
      .map((val, idx) => {
        const angle =
          (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
        const r = (val / 100) * radarMaxR;
        const x = radarCx + Math.cos(angle) * r;
        const y = radarCy + Math.sin(angle) * r;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [activeRadarPreset]);

  const handleModeSwitch = (nextMode: ChartMode) => {
    setMode(nextMode);
    unlockAchievement("telemetry_master");
  };

  const toggleSeries = (key: DisciplineKey) => {
    setVisibleSeries((prev) => {
      const activeCount = Object.values(prev).filter(Boolean).length;
      if (prev[key] && activeCount <= 1) return prev;
      return { ...prev, [key]: !prev[key] };
    });
  };

  const jumpToFilteredProjects = (filterId: ProjectFilter) => {
    setActiveProjectFilter(filterId);
    unlockAchievement("analyst");
    document
      .querySelector("#projects")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="analytics"
      className="relative overflow-hidden px-6 pb-24 pt-12 md:py-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[620px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <BlurReveal className="mb-8 grid gap-5 md:mb-12 lg:grid-cols-[1.15fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
                {t("07 // Interactive Analytics Lab", "07 // Lab Analitik Interaktif")}
              </p>
            </div>

            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)] md:text-6xl">
              {t("Live capability", "Telemetri kapabilitas")}
              <br />
              <span className="bg-gradient-to-r from-[var(--text-dim)] via-[var(--accent-light)] to-fuchsia-400 bg-clip-text text-transparent">
                {t("& impact telemetry.", "& grafik dampak.")}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--text-muted)] lg:justify-self-end lg:text-right">
            {t(
              "Explore multi-year skill growth, morphing role competency radars, and real project stack distributions with interactive scrubbing.",
              "Jelajahi pertumbuhan keahlian multi-tahun, radar kompetensi peran yang dinamis, dan distribusi proyek nyata secara interaktif.",
            )}
          </p>
        </BlurReveal>

        {/* Mode Switcher + Summary KPI Strip */}
        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5">
            {(
              [
                {
                  id: "trajectory",
                  labelEn: "Growth Stream",
                  labelId: "Aliran Pertumbuhan",
                  icon: "∿",
                },
                {
                  id: "radar",
                  labelEn: "Competency Radar",
                  labelId: "Radar Kompetensi",
                  icon: "◈",
                },
                {
                  id: "distribution",
                  labelEn: "Stack Impact",
                  labelId: "Dampak Stack",
                  icon: "▤",
                },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleModeSwitch(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="analytics-mode-pill"
                      className="absolute inset-0 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 text-[var(--accent-light)]">
                    {tab.icon}
                  </span>
                  <span className="relative z-10">
                    {t(tab.labelEn, tab.labelId)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grounded Portfolio KPI Chips */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { value: "9", labelEn: "Projects", labelId: "Proyek", accent: "#A78BFA" },
              { value: "4", labelEn: "Disciplines", labelId: "Disiplin", accent: "#38BDF8" },
              { value: "3.63", labelEn: "GPA / 4.00", labelId: "IPK / 4.00", accent: "#34D399" },
              { value: "2022–26", labelEn: "Trajectory", labelId: "Rentang", accent: "#FBBF24" },
            ].map((kpi) => (
              <div
                key={kpi.labelEn}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5"
              >
                <p
                  className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold leading-none"
                  style={{ color: kpi.accent }}
                >
                  {kpi.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                  {t(kpi.labelEn, kpi.labelId)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Interactive Chart Stage with scroll parallax */}
        <ParallaxFrame offset={12}>
          <SpotlightCard className="p-5 sm:p-8">
          <AnimatePresence mode="wait">
            {mode === "trajectory" && (
              <motion.div
                key={`trajectory-${replaySeed}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {/* Controls Row */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {DISCIPLINES.map((disc) => {
                      const enabled = visibleSeries[disc.key];
                      return (
                        <button
                          key={disc.key}
                          type="button"
                          onClick={() => toggleSeries(disc.key)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                            enabled
                              ? "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]"
                              : "border-[var(--border)] bg-transparent text-[var(--text-dim)] opacity-50"
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: disc.color }}
                          />
                          {disc.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPulseEnabled((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        pulseEnabled
                          ? "border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent-light)]"
                          : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          pulseEnabled ? "bg-emerald-400" : "bg-[var(--text-dim)]"
                        }`}
                      />
                      {t("Signal Pulse", "Pulsa Sinyal")}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setReplaySeed((s) => s + 1);
                        unlockAchievement("telemetry_master");
                      }}
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                    >
                      ↻ {t("Replay", "Ulangi")}
                    </button>
                  </div>
                </div>

                {/* SVG Multi-Series Animated Spline Chart + Scrubber */}
                <div className="grid gap-6 lg:grid-cols-[1.55fr_0.75fr] lg:items-center">
                  <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 sm:p-4">
                    <svg
                      viewBox={`0 0 ${svgW} ${svgH}`}
                      className="h-auto w-full overflow-visible select-none"
                      role="img"
                      aria-label={t(
                        "Animated multi-year discipline trajectory chart",
                        "Grafik animasi perkembangan keahlian multi-tahun",
                      )}
                    >
                      <defs>
                        {seriesPaths.map((s) => (
                          <linearGradient
                            key={`grad-${s.key}`}
                            id={`area-grad-${s.key}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="0%" stopColor={s.color} stopOpacity="0.24" />
                            <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                          </linearGradient>
                        ))}
                      </defs>

                      {/* Horizontal grid lines */}
                      {[25, 50, 75, 100].map((tick) => {
                        const y = padT + plotH - (tick / 100) * plotH;
                        return (
                          <g key={tick}>
                            <line
                              x1={padL}
                              y1={y}
                              x2={svgW - padR}
                              y2={y}
                              stroke="var(--border)"
                              strokeDasharray="4 6"
                            />
                            <text
                              x={padL - 10}
                              y={y + 3}
                              textAnchor="end"
                              fill="var(--text-dim)"
                              className="font-mono text-[10px]"
                            >
                              {tick}
                            </text>
                          </g>
                        );
                      })}

                      {/* Active crosshair vertical laser */}
                      <line
                        x1={activeX}
                        y1={padT}
                        x2={activeX}
                        y2={baselineY}
                        stroke="var(--accent-light)"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                        strokeDasharray="3 4"
                      />

                      {/* Animated Area & Curves */}
                      {seriesPaths.map((s, seriesIdx) => {
                        if (!visibleSeries[s.key]) return null;
                        const activeCoord = s.coords[hoveredIndex];
                        return (
                          <g key={s.key}>
                            <motion.path
                              d={s.areaPath}
                              fill={`url(#area-grad-${s.key})`}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.7,
                                delay: shouldReduceMotion ? 0 : seriesIdx * 0.08,
                              }}
                            />

                            <motion.path
                              d={s.linePath}
                              fill="none"
                              stroke={s.color}
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 1.05,
                                delay: shouldReduceMotion ? 0 : seriesIdx * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />

                            {/* Traveling telemetry signal pulse along spline */}
                            {pulseEnabled && !shouldReduceMotion && (
                              <circle r="3.5" fill={s.color}>
                                <animateMotion
                                  dur={`${4.2 + seriesIdx * 0.7}s`}
                                  repeatCount="indefinite"
                                  path={s.linePath}
                                />
                              </circle>
                            )}

                            {/* Data point nodes */}
                            {s.coords.map((pt, ptIdx) => {
                              const isSelected = ptIdx === hoveredIndex;
                              return (
                                <circle
                                  key={`${s.key}-${ptIdx}`}
                                  cx={pt.x}
                                  cy={pt.y}
                                  r={isSelected ? 5.5 : 3}
                                  fill={isSelected ? s.color : "var(--bg)"}
                                  stroke={s.color}
                                  strokeWidth="2"
                                />
                              );
                            })}

                            {/* Subtle glow ring on hovered node */}
                            {activeCoord && (
                              <circle
                                cx={activeCoord.x}
                                cy={activeCoord.y}
                                r="10"
                                fill={s.color}
                                fillOpacity="0.18"
                              />
                            )}
                          </g>
                        );
                      })}

                      {/* X-axis labels & invisible interactive scrub columns */}
                      {TRAJECTORY_DATA.map((pt, idx) => {
                        const x =
                          padL + (idx / (TRAJECTORY_DATA.length - 1)) * plotW;
                        const colW = plotW / (TRAJECTORY_DATA.length - 1);
                        const isSelected = idx === hoveredIndex;
                        return (
                          <g key={pt.year}>
                            <text
                              x={x}
                              y={baselineY + 24}
                              textAnchor="middle"
                              fill={
                                isSelected ? "var(--text)" : "var(--text-dim)"
                              }
                              className="font-mono text-[11px] font-semibold"
                            >
                              {pt.year}
                            </text>
                            <rect
                              x={x - colW / 2}
                              y={padT}
                              width={colW}
                              height={plotH + 28}
                              fill="transparent"
                              className="cursor-pointer"
                              onMouseEnter={() => setHoveredIndex(idx)}
                              onClick={() => setHoveredIndex(idx)}
                            />
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Interactive Scrub Inspector */}
                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-light)]">
                          {t("Year Snapshot", "Cuplikan Tahun")} · {activePoint.year}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--text-dim)]">
                          {hoveredIndex + 1}/{TRAJECTORY_DATA.length}
                        </span>
                      </div>

                      <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold leading-snug text-[var(--text)]">
                        {t(activePoint.milestoneEn, activePoint.milestoneId)}
                      </p>

                      {/* Scrub quick-year selector buttons */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {TRAJECTORY_DATA.map((pt, idx) => (
                          <button
                            key={pt.year}
                            type="button"
                            onClick={() => setHoveredIndex(idx)}
                            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              idx === hoveredIndex
                                ? "bg-[var(--accent)] font-semibold text-white"
                                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                            }`}
                          >
                            {pt.year}
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 space-y-3">
                        {DISCIPLINES.map((disc) => {
                          const val = activePoint[disc.key];
                          return (
                            <div key={disc.key}>
                              <div className="mb-1 flex items-center justify-between font-mono text-xs">
                                <span className="text-[var(--text-muted)]">
                                  {disc.label}
                                </span>
                                <span
                                  className="font-bold"
                                  style={{ color: disc.color }}
                                >
                                  {val}%
                                </span>
                              </div>
                              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                                <motion.div
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: disc.color }}
                                  animate={{ width: `${val}%` }}
                                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <p className="border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-dim)]">
                      {t(
                        "Hover or tap any year on the chart to inspect capability growth.",
                        "Arahkan kursor atau ketuk tahun pada grafik untuk melihat detail.",
                      )}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {mode === "radar" && (
              <motion.div
                key="radar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
              >
                {/* Morphing Radar SVG */}
                <div className="flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                  <svg
                    viewBox="0 0 420 370"
                    className="h-auto w-full max-w-[430px] select-none"
                    role="img"
                    aria-label={t(
                      "Interactive role competency radar chart",
                      "Grafik radar kompetensi peran interaktif",
                    )}
                  >
                    {/* Concentric polygon rings */}
                    {[25, 50, 75, 100].map((level) => {
                      const ringPts = RADAR_AXES.map((_, idx) => {
                        const angle =
                          (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
                        const r = (level / 100) * radarMaxR;
                        return `${(radarCx + Math.cos(angle) * r).toFixed(1)},${(radarCy + Math.sin(angle) * r).toFixed(1)}`;
                      }).join(" ");
                      return (
                        <polygon
                          key={level}
                          points={ringPts}
                          fill="none"
                          stroke="var(--border-strong)"
                          strokeDasharray={level === 100 ? undefined : "3 5"}
                        />
                      );
                    })}

                    {/* Axis spokes + Labels */}
                    {RADAR_AXES.map((axis, idx) => {
                      const angle =
                        (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
                      const x2 = radarCx + Math.cos(angle) * radarMaxR;
                      const y2 = radarCy + Math.sin(angle) * radarMaxR;
                      const lx = radarCx + Math.cos(angle) * (radarMaxR + 28);
                      const ly = radarCy + Math.sin(angle) * (radarMaxR + 22);
                      return (
                        <g key={axis.id}>
                          <line
                            x1={radarCx}
                            y1={radarCy}
                            x2={x2}
                            y2={y2}
                            stroke="var(--border)"
                          />
                          <text
                            x={lx}
                            y={ly}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="var(--text-muted)"
                            className="font-mono text-[10px] font-semibold"
                          >
                            {t(axis.labelEn, axis.labelId)}
                          </text>
                        </g>
                      );
                    })}

                    {/* Morphing competency polygon */}
                    <motion.polygon
                      animate={{ points: radarPolygonPoints }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 22,
                      }}
                      fill={activeRadarPreset.color}
                      fillOpacity="0.22"
                      stroke={activeRadarPreset.color}
                      strokeWidth="2.5"
                    />

                    {/* Vertex dots */}
                    {activeRadarPreset.values.map((val, idx) => {
                      const angle =
                        (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
                      const r = (val / 100) * radarMaxR;
                      const cx = radarCx + Math.cos(angle) * r;
                      const cy = radarCy + Math.sin(angle) * r;
                      return (
                        <motion.circle
                          key={RADAR_AXES[idx].id}
                          animate={{ cx, cy }}
                          transition={{
                            type: "spring",
                            stiffness: 180,
                            damping: 22,
                          }}
                          r="4.5"
                          fill={activeRadarPreset.color}
                          stroke="var(--bg)"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Preset Selector + Axis Breakdown */}
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
                      {t("Select Role Focus", "Pilih Fokus Peran")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {RADAR_PRESETS.map((preset) => {
                        const active = preset.id === radarPreset;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setRadarPreset(preset.id);
                              unlockAchievement("telemetry_master");
                            }}
                            className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                              active
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                                : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-[var(--text)]"
                            }`}
                          >
                            {t(preset.labelEn, preset.labelId)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-sm leading-6 text-[var(--text-muted)]">
                    {t(activeRadarPreset.summaryEn, activeRadarPreset.summaryId)}
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {RADAR_AXES.map((axis, idx) => (
                      <div
                        key={axis.id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                          {t(axis.labelEn, axis.labelId)}
                        </p>
                        <p
                          className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold"
                          style={{ color: activeRadarPreset.color }}
                        >
                          {activeRadarPreset.values[idx]}%
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {mode === "distribution" && (
              <motion.div
                key="distribution"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"
              >
                {/* Animated Horizontal Bars */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
                      {t(
                        "Core Stack & Project Coverage",
                        "Cakupan Stack & Proyek Utama",
                      )}
                    </p>
                    <span className="font-mono text-[11px] text-[var(--accent-light)]">
                      {t("Click row to filter projects", "Klik baris untuk filter proyek")}
                    </span>
                  </div>

                  {STACK_METRICS.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => jumpToFilteredProjects(item.filterId)}
                      className="group block w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-left transition-colors hover:border-[var(--accent)]/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent-light)]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[var(--text-dim)]">
                            {item.category} · {item.projects}{" "}
                            {t("projects", "proyek")}
                          </p>
                        </div>
                        <span
                          className="font-mono text-sm font-bold"
                          style={{ color: item.color }}
                        >
                          {item.percent}%
                        </span>
                      </div>

                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <motion.div
                          initial={{ width: shouldReduceMotion ? `${item.percent}%` : "0%" }}
                          animate={{ width: `${item.percent}%` }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.75,
                            delay: shouldReduceMotion ? 0 : idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                      </div>
                    </button>
                  ))}
                </div>

                {/* Role Domain Bubble / Card Breakdown */}
                <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-light)]">
                      {t("Portfolio Domain Matrix", "Matriks Domain Portofolio")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                      {t(
                        "9 portfolio projects distributed across 4 integrated roles. Select any card to jump directly to filtered case studies.",
                        "9 proyek portofolio tersebar di 4 peran terpadu. Pilih kartu mana saja untuk langsung memfilter studi kasus.",
                      )}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {DISCIPLINES.map((disc) => (
                        <button
                          key={disc.key}
                          type="button"
                          onClick={() => jumpToFilteredProjects(disc.filterId)}
                          className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/60"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className="font-mono text-xs font-bold"
                              style={{ color: disc.color }}
                            >
                              {disc.short}
                            </span>
                            <span className="font-mono text-xs text-[var(--text-dim)] transition-transform group-hover:translate-x-0.5">
                              ↗
                            </span>
                          </div>
                          <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[var(--text)]">
                            {disc.projectCount}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                            {disc.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToFilteredProjects("all")}
                    className="mt-6 w-full rounded-full bg-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold text-white transition-transform hover:scale-[1.02]"
                  >
                    {t("Explore All 9 Projects", "Jelajahi Semua 9 Proyek")} ↑
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          </SpotlightCard>
        </ParallaxFrame>

        {/* Bottom Site Footer */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--text-dim)] sm:flex-row sm:items-center sm:justify-between">
          <p>{t("07 — Analytics Lab", "07 — Lab Analitik")}</p>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <p>Helmy Akrim © 2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}

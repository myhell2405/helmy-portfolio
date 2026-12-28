"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  usePortfolio,
  type ProjectFilter,
} from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ModalShell from "@/components/ui/ModalShell";
import { BlurReveal } from "@/components/ui/MotionPrimitives";

type ProjectField = Exclude<ProjectFilter, "all">;

interface ProjectItem {
  number: string;
  fields: ProjectField[];
  typeEn: string;
  typeId: string;
  title: string;
  client: string;
  descriptionEn: string;
  descriptionId: string;
  technologies: string[];
  featured: boolean;
  githubUrl: string;
  liveUrl?: string;
  previewImage?: string;
  screens: string[];
}

const filterCategories: { id: ProjectFilter; labelEn: string; labelId: string }[] = [
  { id: "all", labelEn: "All Projects", labelId: "Semua Proyek" },
  { id: "business-analyst", labelEn: "Business Analyst", labelId: "Business Analyst" },
  { id: "system-analyst", labelEn: "System Analyst", labelId: "System Analyst" },
  { id: "software-developer", labelEn: "Software Developer", labelId: "Software Developer" },
  { id: "data-analyst", labelEn: "Data Analyst", labelId: "Data Analyst" },
];

const projects: ProjectItem[] = [
  {
    number: "01",
    fields: ["business-analyst", "system-analyst"],
    typeEn: "Business Analysis / System Requirements",
    typeId: "Analisis Bisnis / Spesifikasi Kebutuhan Sistem",
    title: "SIM Ayam Geprek Razen — SRS & Agile Specification",
    client: "Ayam Geprek Razen (HelTech)",
    descriptionEn:
      "Software Requirements Specification (SRS) v1.0 and Agile Sprint 1 planning for a culinary Point of Sale (POS) and inventory management system, covering UML modeling, user stories, acceptance criteria, and ERD.",
    descriptionId:
      "Dokumen Software Requirements Specification (SRS) v1.0 dan perencanaan Agile Sprint 1 untuk sistem Point of Sale (POS) dan inventaris kuliner, mencakup pemodelan UML, user stories, kriteria penerimaan, dan ERD.",
    technologies: [
      "Business Analysis",
      "SRS Document",
      "Agile Scrum",
      "UML Modeling",
      "User Stories",
      "ERD",
    ],
    featured: true,
    githubUrl: "https://github.com/myhell2405/Razen",
    previewImage: "/images/projects/razen/razen-preview.png",
    screens: ["/images/projects/razen/razen-preview.png"],
  },
  {
    number: "02",
    fields: ["system-analyst", "software-developer"],
    typeEn: "Academic / Information System",
    typeId: "Akademis / Sistem Informasi",
    title: "Academic Information System (SIAKAD)",
    client: "SDN 01 Durian Gadang",
    descriptionEn:
      "A web-based school information system for managing students, teachers, classes, subjects, grades, extracurricular activities, and academic reports.",
    descriptionId:
      "Sistem informasi sekolah berbasis web untuk mengelola data siswa, guru, kelas, mata pelajaran, nilai, ekstrakurikuler, dan laporan akademik.",
    technologies: ["Laravel", "PHP", "Blade", "SQLite", "Tailwind CSS"],
    featured: true,
    githubUrl: "https://github.com/myhell2405/siakad",
    previewImage: "/images/projects/siakad/siakad-1.png",
    screens: [
      "/images/projects/siakad/siakad-1.png",
      "/images/projects/siakad/siakad-2.png",
    ],
  },
  {
    number: "03",
    fields: ["system-analyst", "software-developer"],
    typeEn: "Enterprise System / Farm Management",
    typeId: "Sistem Enterprise / Manajemen Peternakan",
    title: "SIM Kemitraan Peternakan Ayam",
    client: "Internal Farm Management",
    descriptionEn:
      "An enterprise web-based management system for poultry partnership operations, featuring role-based access control (Owner, Manajer, Operator), farm contracts, harvest weight tiers, and sapronak logistics.",
    descriptionId:
      "Sistem manajemen kemitraan peternakan ayam berbasis web dengan kontrol akses berbasis peran (Owner, Manajer, Operator), kontrak kandang, rentang bobot panen, dan logistik sapronak.",
    technologies: [
      "Laravel",
      "PHP",
      "Blade",
      "MySQL",
      "Tailwind CSS",
      "RBAC",
    ],
    featured: true,
    githubUrl: "https://github.com/myhell2405/japfa",
    previewImage: "/images/projects/japfa/japfa-1.png",
    screens: [
      "/images/projects/japfa/japfa-1.png",
      "/images/projects/japfa/japfa-2.png",
    ],
  },
  {
    number: "04",
    fields: ["software-developer"],
    typeEn: "Modern Web Application",
    typeId: "Aplikasi Web Modern",
    title: "HelsTJ — Job Tracker",
    client: "Personal Project",
    descriptionEn:
      "A modern web-based job application tracking platform with company directories, public recommendation queue, and full admin dashboard on Cloudflare edge architecture.",
    descriptionId:
      "Platform pelacakan lamaran kerja berbasis web modern dengan direktori perusahaan, antrean rekomendasi publik, dan dashboard admin penuh di arsitektur edge Cloudflare.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Cloudflare Workers",
      "Cloudflare D1",
    ],
    featured: false,
    githubUrl: "https://github.com/myhell2405/HelsTJ",
    previewImage: "/images/projects/helstj/helstj-1.png",
    screens: [
      "/images/projects/helstj/helstj-1.png",
      "/images/projects/helstj/helstj-2.png",
    ],
  },
  {
    number: "05",
    fields: ["system-analyst", "software-developer"],
    typeEn: "Offline Desktop Application",
    typeId: "Aplikasi Desktop Offline",
    title: "Kwitansi ARKAS BOS",
    client: "School BOS Budget Management",
    descriptionEn:
      "An offline-first Windows desktop tool for creating, storing, and printing school BOS budget receipts. Voucher data stays on the user's computer without requiring MySQL or an internet connection.",
    descriptionId:
      "Aplikasi desktop Windows offline-first untuk membuat, menyimpan, dan mencetak kwitansi dana BOS sekolah. Data tersimpan lokal tanpa memerlukan MySQL atau koneksi internet.",
    technologies: ["Electron", "HTML", "CSS", "JavaScript", "JSON"],
    featured: true,
    githubUrl: "https://github.com/myhell2405/Kwitansi-ARKAS-BOS",
    previewImage:
      "/images/projects/kwitansi-arkas-bos/kwitansi-arkas-bos-preview.png",
    screens: [
      "/images/projects/kwitansi-arkas-bos/kwitansi-arkas-bos-preview.png",
    ],
  },
  {
    number: "06",
    fields: ["data-analyst"],
    typeEn: "Data Science / Finance",
    typeId: "Sains Data / Keuangan",
    title: "Finova — Financial Analytics",
    client: "Personal Project",
    descriptionEn:
      "An analytics project using synthetic customer, transaction, product, and revenue data. Includes data-quality checks, SQL & Python analysis, and dashboard visualization in Looker Studio.",
    descriptionId:
      "Proyek analitik menggunakan data pelanggan, transaksi, produk, dan pendapatan. Mencakup pemeriksaan kualitas data, analisis SQL & Python, dan visualisasi dashboard di Looker Studio.",
    technologies: ["Python", "SQL", "Jupyter Notebook", "Pandas", "MySQL"],
    featured: false,
    githubUrl: "https://github.com/myhell2405/finova",
    previewImage: "/images/projects/finova/finova-preview.png",
    screens: ["/images/projects/finova/finova-preview.png"],
  },
  {
    number: "07",
    fields: ["data-analyst"],
    typeEn: "Education Data Analysis",
    typeId: "Analisis Data Pendidikan",
    title: "Gaya Belajar — Student Learning Styles",
    client: "Academic Research (MTsN 1 Kota Padang)",
    descriptionEn:
      "Analysis of student questionnaire responses that groups learning styles into Visual, Auditory, and Kinesthetic categories. Summarizes each student's dominant style and exports distribution charts.",
    descriptionId:
      "Analisis kuesioner siswa yang mengelompokkan gaya belajar ke kategori Visual, Auditori, dan Kinestetik. Merangkum gaya belajar dominan tiap siswa dan mengekspor grafik distribusi.",
    technologies: ["Python", "Jupyter Notebook", "Pandas", "Matplotlib"],
    featured: false,
    githubUrl: "https://github.com/myhell2405/gaya_belajar",
    previewImage: "/images/projects/gaya-belajar/gaya-belajar-preview.png",
    screens: ["/images/projects/gaya-belajar/gaya-belajar-preview.png"],
  },
  {
    number: "08",
    fields: ["data-analyst"],
    typeEn: "Sales Data Analysis",
    typeId: "Analisis Data Penjualan",
    title: "Penjualan Analisis — Retail Sales EDA",
    client: "Personal Project",
    descriptionEn:
      "Exploratory data analysis of retail transactions, calculating product revenue totals, category contribution shares, and daily sales trends with Matplotlib and Seaborn.",
    descriptionId:
      "Analisis data eksploratif transaksi ritel untuk menghitung total pendapatan produk, kontribusi kategori, dan tren penjualan harian dengan Matplotlib dan Seaborn.",
    technologies: [
      "Python",
      "Jupyter Notebook",
      "Pandas",
      "Matplotlib",
      "Seaborn",
    ],
    featured: false,
    githubUrl: "https://github.com/myhell2405/Penjualan_analisis",
    previewImage:
      "/images/projects/penjualan-analisis/penjualan-analisis-preview.png",
    screens: [
      "/images/projects/penjualan-analisis/penjualan-analisis-preview.png",
    ],
  },
  {
    number: "09",
    fields: ["software-developer"],
    typeEn: "Web Development / Portfolio",
    typeId: "Pengembangan Web / Portofolio",
    title: "Helmy Portfolio",
    client: "Personal Project",
    descriptionEn:
      "A responsive personal portfolio built with Next.js, TypeScript, and Motion, featuring an interactive Cyber-Core arcade, command palette, project case studies, and dual-language localization.",
    descriptionId:
      "Portofolio pribadi responsif dengan Next.js, TypeScript, dan Motion, dilengkapi arcade interaktif Cyber-Core, command palette, studi kasus proyek, dan lokalisasi dua bahasa.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    featured: false,
    githubUrl: "https://github.com/myhell2405/helmy-portfolio",
    liveUrl: "https://helmy-portfolio-kappa.vercel.app",
    previewImage:
      "/images/projects/helmy-portfolio/helmy-portfolio-preview.png",
    screens: [
      "/images/projects/helmy-portfolio/helmy-portfolio-preview.png",
    ],
  },
];

function GithubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
    </svg>
  );
}

export default function Projects() {
  const {
    t,
    activeProjectFilter,
    setActiveProjectFilter,
    unlockAchievement,
  } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [screenIndex, setScreenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeProjectFilter === "all"
      ? projects
      : projects.filter((p) => p.fields.includes(activeProjectFilter));

  // Keyboard arrow navigation inside project modal
  useEffect(() => {
    if (!selectedProject || selectedProject.screens.length <= 1) return;
    const total = selectedProject.screens.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setScreenIndex((prev) => (prev + 1) % total);
      } else if (e.key === "ArrowLeft") {
        setScreenIndex((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  const openProjectModal = (project: ProjectItem) => {
    setScreenIndex(0);
    setSelectedProject(project);
    unlockAchievement("analyst");
  };

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [centeredIndex, setCenteredIndex] = useState(0);

  // Start centered on the middle card so both left and right sides are filled on load
  useEffect(() => {
    const el = carouselRef.current;
    if (!el || filteredProjects.length === 0) return;

    const initialIndex =
      filteredProjects.length >= 3
        ? Math.floor((filteredProjects.length - 1) / 2)
        : 0;

    const frame = window.requestAnimationFrame(() => {
      const card = cardRefs.current[initialIndex];
      if (!card) return;
      const targetLeft =
        card.offsetLeft - (el.clientWidth - card.clientWidth) / 2;
      el.scrollTo({ left: targetLeft, behavior: "auto" });
      setCenteredIndex(initialIndex);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeProjectFilter, filteredProjects.length]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    let rafId = 0;

    const updateCentered = () => {
      const containerRect = el.getBoundingClientRect();
      const containerCenter = containerRect.left + containerRect.width / 2;

      let closestIdx = 0;
      let minDist = Infinity;

      cardRefs.current.forEach((card, idx) => {
        if (!card || idx >= filteredProjects.length) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - containerCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setCenteredIndex(closestIdx);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateCentered();
        rafId = 0;
      });
    };

    updateCentered();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCentered);

    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCentered);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filteredProjects.length, activeProjectFilter]);

  const scrollToCard = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(targetIndex, filteredProjects.length - 1));
    const card = cardRefs.current[clamped];
    const el = carouselRef.current;
    if (!card || !el) return;

    const targetLeft =
      card.offsetLeft - (el.clientWidth - card.clientWidth) / 2;
    el.scrollTo({
      left: targetLeft,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
    setCenteredIndex(clamped);
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    scrollToCard(centeredIndex + (direction === "next" ? 1 : -1));
  };

  return (
    <section
      id="projects"
      className="relative overflow-clip px-6 py-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <BlurReveal className="mb-8 grid gap-5 md:mb-12 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
                {t("05 // Portfolio Projects", "05 // Proyek Portofolio")}
              </p>
            </div>

            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)] md:text-6xl">
              {t("Things I've built", "Hal-hal yang saya bangun")}
              <br />
              <span className="text-[var(--text-dim)]">
                {t("and learned from.", "dan pelajari.")}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--text-muted)] lg:justify-self-end lg:text-right">
            {t(
              "Showcase of projects spanning business analysis, systems architecture, software engineering, and data analytics.",
              "Koleksi proyek yang mencakup analisis bisnis, arsitektur sistem, rekayasa perangkat lunak, dan analitik data.",
            )}
          </p>
        </BlurReveal>

        {/* Role Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 md:mb-10">
          {filterCategories.map((cat) => {
            const count =
              cat.id === "all"
                ? projects.length
                : projects.filter((p) => p.fields.includes(cat.id as ProjectField))
                    .length;
            const isActive = activeProjectFilter === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveProjectFilter(cat.id);
                  if (cat.id !== "all") unlockAchievement("analyst");
                }}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[var(--accent)] text-[var(--text)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent-soft)]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t(cat.labelEn, cat.labelId)}</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-[var(--accent)] text-white"
                      : "bg-[var(--surface-2)] text-[var(--text-dim)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Projects Carousel with Side Navigation Arrows */}
        <div className="relative">
          {filteredProjects.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                aria-label={t("Previous projects", "Proyek sebelumnya")}
                className="absolute left-1 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 text-[var(--text)] shadow-[0_12px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-200 hover:scale-110 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white md:left-3 md:h-12 md:w-12"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label={t("Next projects", "Proyek berikutnya")}
                className="absolute right-1 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 text-[var(--text)] shadow-[0_12px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-200 hover:scale-110 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white md:right-3 md:h-12 md:w-12"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          {/* Horizontal Projects Carousel (center card pops forward smoothly) */}
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[8vw] py-8 scroll-smooth sm:px-[calc(50%-187px)] lg:px-[calc(50%-200px)]"
          >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isCentered = index === centeredIndex;
              return (
                <motion.article
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  layout={!shouldReduceMotion}
                  key={project.number}
                  onClick={() => {
                    if (!isCentered) scrollToCard(index);
                  }}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, x: 30, scale: 0.94, filter: "blur(6px)" }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, filter: "blur(4px)" }
                  }
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative w-[84vw] shrink-0 snap-center first:ml-auto last:mr-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[375px] lg:w-[400px] ${
                    isCentered
                      ? "z-20 -translate-y-2 scale-[1.06] opacity-100"
                      : "z-10 translate-y-2 scale-[0.9] cursor-pointer opacity-60 hover:opacity-85"
                  }`}
                >
                  <SpotlightCard
                    className={`flex h-full flex-col overflow-hidden p-4 transition-all duration-500 ${
                      isCentered
                        ? "border-[var(--accent-light)]/55 shadow-[0_26px_65px_rgba(76,29,149,0.28)]"
                        : "shadow-none"
                    }`}
                  >
                  {/* Top full-width rounded preview image with zoom + shimmer + floating arrow */}
                  {project.previewImage && (
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      aria-label={`Preview ${project.title}`}
                      className="group/img relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] text-left"
                    >
                      <Image
                        src={project.previewImage}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.08]"
                      />
                      {/* Dark hover veil */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-40 transition-opacity duration-300 group-hover/img:opacity-90" />
                      {/* Shimmer sweep */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover/img:translate-x-full"
                      />
                      {/* Top-left number & Featured badge */}
                      <div className="absolute left-3 top-3 flex items-center gap-2">
                        <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-white backdrop-blur-md">
                          {project.number}
                        </span>
                        {project.featured && (
                          <span className="rounded-full border border-[var(--accent-light)]/40 bg-[var(--accent)]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                            {t("Featured", "Unggulan")}
                          </span>
                        )}
                      </div>
                      {/* Rotating corner arrow button (Bianca signature) */}
                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-sm text-white backdrop-blur-md transition-all duration-300 group-hover/img:rotate-45 group-hover/img:border-[var(--accent-light)] group-hover/img:bg-[var(--accent)]">
                        ↗
                      </span>
                    </button>
                  )}

                  {/* Card body */}
                  <div className="flex flex-1 flex-col px-1.5 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                      {t(project.typeEn, project.typeId)}
                    </p>

                    <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold leading-snug tracking-[-0.02em] text-[var(--text)] transition-colors duration-300 group-hover/spotlight:text-[var(--accent-light)]">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[var(--accent-light)]">
                      {project.client}
                    </p>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-[var(--text-muted)]">
                      {t(project.descriptionEn, project.descriptionId)}
                    </p>

                    {/* Tech chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          {technology}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-dim)]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Footer actions pinned to bottom */}
                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project)}
                        className="group/btn inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.03]"
                      >
                        {t("Case Study", "Studi Kasus")}
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover/btn:translate-x-1"
                        >
                          →
                        </span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.title} live site`}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1.5 text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                          >
                            {t("Live", "Situs")}
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1.5 text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                        >
                          <GithubIcon />
                          GitHub
                        </a>
                      </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
          </div>
        </div>

        {/* Horizontal swipe hint */}
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
          ← {t("Swipe or use arrows to browse projects", "Geser atau gunakan panah untuk melihat proyek")} →
        </p>

        {/* Footer Note */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[var(--border)] pt-8 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="max-w-xl text-sm leading-6 text-[var(--text-muted)]">
              {t(
                "Explore the source code and documentation for each project on GitHub.",
                "Jelajahi kode sumber dan dokumentasi untuk setiap proyek di GitHub.",
              )}
            </p>
            <span className="block font-mono text-xs text-[var(--text-dim)]">
              {t("05 — Projects", "05 — Proyek")}
            </span>
          </div>

          <a
            href="https://github.com/myhell2405"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
          >
            <GithubIcon />
            {t("View GitHub Profile", "Lihat Profil GitHub")}
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <ModalShell
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        ariaLabelledBy="case-study-title"
        maxWidthClass="max-w-5xl"
      >
        {selectedProject && (
          <div className="overflow-y-auto p-6 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-light)]">
                  {t("Case study preview", "Pratinjau studi kasus")} ·{" "}
                  {selectedProject.number}
                </p>

                <h3
                  id="case-study-title"
                  className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[var(--text)] md:text-4xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[var(--text-muted)]">
                  {selectedProject.client}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                  >
                    {t("Live site", "Situs live")} ↗
                  </a>
                )}

                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                >
                  <GithubIcon />
                  GitHub
                </a>

                <button
                  type="button"
                  aria-label={t("Close case study", "Tutup studi kasus")}
                  onClick={() => setSelectedProject(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] text-xl text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                >
                  ×
                </button>
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-[var(--text-muted)] md:text-base">
              {t(selectedProject.descriptionEn, selectedProject.descriptionId)}
            </p>

            {/* Tech badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Interactive Screenshot Viewer */}
            {selectedProject.screens.length > 0 && (
              <div className="mt-6">
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]">
                  <Image
                    src={
                      selectedProject.screens[
                        Math.min(screenIndex, selectedProject.screens.length - 1)
                      ]
                    }
                    alt={`${selectedProject.title} screenshot ${screenIndex + 1}`}
                    width={1440}
                    height={960}
                    className="h-auto max-h-[55vh] w-full object-contain"
                  />
                </div>

                {selectedProject.screens.length > 1 && (
                  <div className="mt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setScreenIndex(
                          (prev) =>
                            (prev - 1 + selectedProject.screens.length) %
                            selectedProject.screens.length,
                        )
                      }
                      className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                    >
                      ← {t("Prev", "Sebelumnya")}
                    </button>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {screenIndex + 1} / {selectedProject.screens.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setScreenIndex(
                          (prev) => (prev + 1) % selectedProject.screens.length,
                        )
                      }
                      className="rounded-full border border-[var(--border-strong)] px-4 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                    >
                      {t("Next", "Berikutnya")} →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </ModalShell>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import TypingText from "@/components/TypingText";

const roles = [
  "Business Analyst",
  "System Analyst",
  "Software Developer",
  "Data Analyst",
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { t, setIsCvOpen, unlockAchievement } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const lastCommitDate = process.env.NEXT_PUBLIC_LAST_COMMIT_DATE;
  const formattedCommitDate = lastCommitDate
    ? new Intl.DateTimeFormat(t("en-US", "id-ID"), {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Jakarta",
      }).format(new Date(lastCommitDate))
    : null;

  // 3D tilt motion values for desktop portrait
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 20 });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 11);
    rawRotateY.set(px * 11);
  };

  const handleCardLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28 md:pb-24 md:pt-32"
    >
      {/* Subtle ambient grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_72%)]" />
      </div>

      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: heroOpacity }}
        className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-16"
      >
        {/* Left Content with scroll parallax */}
        <motion.div style={shouldReduceMotion ? undefined : { y: leftY }}>
          {/* Status + Eyebrow */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 18, filter: "blur(6px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="mb-7 flex flex-col items-start gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t("Available for impact", "Siap berkontribusi")}
            </span>

            {formattedCommitDate && (
              <p className="pl-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                {t("Last updated", "Terakhir diperbarui")} · {formattedCommitDate}
              </p>
            )}

            <div className="mt-1 flex items-center gap-3">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease }}
                className="h-px w-8 origin-left bg-[var(--accent)]"
              />

              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
                {t("Hello, I'm", "Halo, saya")}
              </p>
            </div>
          </motion.div>

          {/* Kinetic Display Name */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1, delayChildren: 0.18 },
              },
            }}
            className="font-[family-name:var(--font-space-grotesk)] text-[clamp(3.3rem,10.5vw,8.25rem)] font-bold leading-[0.86] tracking-[-0.06em] text-[var(--text)]"
          >
            <motion.span
              variants={{
                hidden: shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 36, filter: "blur(10px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.75, ease },
                },
              }}
              className="block"
            >
              HELMY
            </motion.span>
            <motion.span
              variants={{
                hidden: shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 36, filter: "blur(10px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.75, ease },
                },
              }}
              className="block"
            >
              AKRIM
              <span className="bg-gradient-to-tr from-[#4C1D95] via-[#6D28D9] to-[#0EA5E9] bg-clip-text text-transparent">
                .
              </span>
            </motion.span>
          </motion.h1>

          {/* Mobile Profile Card */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 28, scale: 0.96, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.75, delay: 0.35, ease }}
            className="relative mt-9 w-full sm:mt-11 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[var(--accent)]/14 blur-3xl"
            />
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-[330px] overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface)]">
              <Image
                src="/images/profile.jpg"
                alt="Helmy Akrim"
                fill
                priority
                sizes="(max-width: 640px) 85vw, 330px"
                className="object-cover object-[50%_32%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-black/50 px-4 py-2.5 text-xs text-white backdrop-blur-md">
                <span className="font-mono font-semibold tracking-wider">
                  HELMY AKRIM, S.Kom
                </span>
                <span className="font-mono text-[10px] text-[#A5B4FC]">
                  IS · 3.63
                </span>
              </div>
            </div>
          </motion.div>

          {/* Positioning + Live Typing Role Switcher */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 20, filter: "blur(6px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 0.45, ease }}
            className="mt-9 max-w-3xl md:mt-11"
          >
            <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold leading-tight text-[var(--text)] md:text-3xl">
              <span className="text-[var(--text-muted)]">
                {t("Specialized as", "Spesialisasi")}
              </span>
              <span className="bg-gradient-to-r from-[var(--accent-light)] via-[#6D28D9] to-[#0EA5E9] bg-clip-text text-transparent">
                <TypingText
                  texts={roles}
                  typingSpeed={75}
                  deletingSpeed={40}
                  pauseDuration={1500}
                />
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-muted)] md:text-lg">
              {t(
                "I analyze business processes, design scalable systems, build robust software, and uncover actionable insights from data.",
                "Saya menganalisis proses bisnis, merancang sistem terukur, membangun perangkat lunak handal, dan menggali insight bermanfaat dari data.",
              )}
            </p>
          </motion.div>

          {/* Role Chips */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.06, delayChildren: 0.55 },
              },
            }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {roles.map((role) => (
              <motion.span
                key={role}
                variants={{
                  hidden: shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, ease },
                  },
                }}
                whileHover={{ y: -2, scale: 1.03 }}
                className="cursor-default rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-md transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--text)]"
              >
                {role}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease }}
            className="mt-8 flex flex-wrap items-center gap-3 md:mt-10"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--text)] px-6 py-3.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-white"
            >
              {t("View Projects", "Lihat Proyek")}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </motion.a>

            <motion.a
              href="#analytics"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/50 bg-[var(--accent-soft)] px-5 py-3.5 text-sm font-semibold text-[var(--accent-light)] backdrop-blur-md transition-colors hover:bg-[var(--accent)] hover:text-white"
            >
              <span>◈</span>
              {t("Live Analytics", "Analitik Interaktif")}
            </motion.a>

            <motion.button
              type="button"
              onClick={() => {
                unlockAchievement("connector");
                setIsCvOpen(true);
              }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
            >
              {t("Preview CV", "Lihat CV")}
              <span aria-hidden="true">↗</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Desktop 3D Tilt Profile Card with opposing scroll parallax */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, x: 36, scale: 0.94, filter: "blur(8px)" }
          }
          animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.3, ease }}
          style={{
            perspective: 1000,
            ...(shouldReduceMotion ? {} : { y: portraitY }),
          }}
          className="relative mx-auto hidden w-full max-w-[410px] lg:mx-0 lg:block"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.2rem] bg-[var(--accent)]/16 blur-3xl"
          />

          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            <Image
              src="/images/profile.jpg"
              alt="Helmy Akrim"
              fill
              priority
              sizes="410px"
              className="object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-[1.03]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />

            {/* HUD Corner Reticles */}
            <div className="pointer-events-none absolute inset-4 rounded-[1.4rem] border border-white/10" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              SYS.ONLINE
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-white backdrop-blur-md">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider">
                  HELMY AKRIM, S.Kom
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-white/65">
                  BA · SA · DEV · DATA
                </p>
              </div>
              <span className="rounded-lg border border-[#8B5CF6]/45 bg-[#4C1D95]/55 px-2.5 py-1 font-mono text-[10px] font-bold text-[#E2E8F0]">
                01 {"//"} ID
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="absolute bottom-8 right-8 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)] transition-colors hover:text-[var(--text)] lg:flex"
      >
        {t("Scroll to explore", "Gulir untuk menjelajah")}
        <motion.span
          animate={
            shouldReduceMotion
              ? undefined
              : { scaleY: [1, 1.35, 1], opacity: [0.45, 1, 0.45] }
          }
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-px origin-top bg-[var(--accent-light)]"
        />
      </motion.a>
    </section>
  );
}

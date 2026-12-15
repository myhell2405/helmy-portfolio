"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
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
    rawRotateX.set(-py * 10);
    rawRotateY.set(px * 10);
  };

  const handleCardLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28 md:pb-24 md:pt-32"
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[150px]" />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["-20%", "15%", "-10%", "-20%"],
                  y: ["8%", "-6%", "6%", "8%"],
                  opacity: [0.15, 0.45, 0.25, 0.15],
                }
          }
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-15%] top-[14%] h-36 w-[70%] -rotate-6 rounded-full bg-[var(--accent)]/12 blur-[75px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["18%", "-14%", "8%", "18%"],
                  y: ["0%", "10%", "-5%", "0%"],
                  opacity: [0.1, 0.3, 0.18, 0.1],
                }
          }
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute right-[-18%] top-[42%] h-40 w-[72%] rotate-6 rounded-full bg-sky-500/10 blur-[95px]"
        />

        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-16">
        {/* Left Content */}
        <div>
          {/* Status + Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t("Available for impact", "Siap berkontribusi")}
            </span>

            <span className="h-px w-8 bg-[var(--accent)]" />

            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
              {t("Hello, I'm", "Halo, saya")}
            </p>
          </motion.div>

          {/* Kinetic Display Name */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.08, delayChildren: 0.15 },
              },
            }}
            className="font-[family-name:var(--font-space-grotesk)] text-[clamp(3.3rem,10.5vw,8.25rem)] font-bold leading-[0.86] tracking-[-0.06em] text-[var(--text)]"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 36 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
              }}
              className="block"
            >
              HELMY
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 36 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
              }}
              className="block"
            >
              AKRIM
              <span className="bg-gradient-to-tr from-[var(--accent)] to-sky-400 bg-clip-text text-transparent">
                .
              </span>
            </motion.span>
          </motion.h1>

          {/* Mobile Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.35, ease }}
            className="relative mt-9 w-full sm:mt-11 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[var(--accent)]/12 blur-3xl"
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
                <span className="font-mono font-semibold tracking-wider">HELMY AKRIM, S.Kom</span>
                <span className="font-mono text-[10px] text-[#C4B5FD]">IS · 3.63</span>
              </div>
            </div>
          </motion.div>

          {/* Positioning + Live Typing Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease }}
            className="mt-9 max-w-3xl md:mt-11"
          >
            <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold leading-tight text-[var(--text)] md:text-3xl">
              <span className="text-[var(--text-muted)]">
                {t("Specialized as", "Spesialisasi")}
              </span>
              <span className="bg-gradient-to-r from-[var(--accent-light)] to-sky-400 bg-clip-text text-transparent">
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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--text)]"
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease }}
            className="mt-8 flex flex-wrap items-center gap-3 md:mt-10"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--text)] px-6 py-3.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-white"
            >
              {t("View Projects", "Lihat Proyek")}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </motion.a>

            <motion.a
              href="#arena"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/50 bg-[var(--accent-soft)] px-5 py-3.5 text-sm font-semibold text-[var(--accent-light)] transition-colors hover:bg-[var(--accent)] hover:text-white"
            >
              <span>⚡</span>
              {t("Play Cyber Arena", "Main Cyber Arena")}
            </motion.a>

            <motion.button
              type="button"
              onClick={() => {
                unlockAchievement("connector");
                setIsCvOpen(true);
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
            >
              {t("Preview CV", "Lihat CV")}
              <span aria-hidden="true">↗</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Desktop 3D Tilt Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: 36, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease }}
          style={{ perspective: 1000 }}
          className="relative mx-auto hidden w-full max-w-[410px] lg:mx-0 lg:block"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.2rem] bg-[var(--accent)]/14 blur-3xl"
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
              <span className="rounded-lg border border-[#A78BFA]/40 bg-[#7C3AED]/25 px-2.5 py-1 font-mono text-[10px] font-bold text-[#DDD6FE]">
                01 // ID
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#arena"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="absolute bottom-8 right-8 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)] transition-colors hover:text-[var(--text)] lg:flex"
      >
        {t("Enter Arena", "Masuk Arena")}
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

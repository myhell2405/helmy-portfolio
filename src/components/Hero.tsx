"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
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
  const [photoState, setPhotoState] = useState<"pinned" | "falling" | "gone">("pinned");

  const handleUnpinPhoto = () => {
    if (photoState !== "pinned") return;
    if (shouldReduceMotion) {
      setPhotoState("gone");
      return;
    }
    setPhotoState("falling");
    window.setTimeout(() => {
      setPhotoState("gone");
    }, 680);
  };

  const handlePickupPhoto = () => {
    setPhotoState("pinned");
  };

  const isCentered = photoState === "gone";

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
        className={`relative mx-auto grid w-full max-w-7xl items-center gap-12 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCentered ? "lg:grid-cols-1" : "lg:grid-cols-[1fr_420px] lg:gap-16"
        }`}
      >
        {/* Left Content with scroll parallax (smoothly centers when photo is dropped) */}
        <motion.div
          layout={!shouldReduceMotion}
          transition={{ layout: { type: "spring", stiffness: 180, damping: 26 } }}
          style={shouldReduceMotion ? undefined : { y: leftY }}
          className={isCentered ? "mx-auto flex max-w-3xl flex-col items-center text-center" : ""}
        >
          {/* Status + Eyebrow */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 18, filter: "blur(6px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className={`mb-7 flex flex-col gap-3 ${isCentered ? "items-center" : "items-start"}`}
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
            className="whitespace-nowrap bg-gradient-to-r from-[#f8fafc] via-[#f2edff] to-[#c4b5fd] bg-clip-text font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,6.2vw,6rem)] font-bold leading-[0.95] tracking-[-0.065em] text-transparent"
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
              className="inline-block"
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
              className="inline-block"
            >
              {" "}AKRIM
              <span className="bg-gradient-to-tr from-[#4C1D95] via-[#6D28D9] to-[#0EA5E9] bg-clip-text text-transparent">
                .
              </span>
            </motion.span>
          </motion.h1>

          {/* Mobile Pinned Photocard (click pushpin to drop!) */}
          <AnimatePresence>
            {photoState !== "gone" && (
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 28, scale: 0.96, filter: "blur(8px)" }
                }
                animate={
                  photoState === "falling"
                    ? {
                        y: 520,
                        x: 24,
                        rotate: 26,
                        opacity: 0,
                        scale: 0.88,
                      }
                    : { opacity: 1, y: 0, x: 0, rotate: 0, scale: 1, filter: "blur(0px)" }
                }
                exit={{ opacity: 0, scale: 0.9 }}
                transition={
                  photoState === "falling"
                    ? { duration: 0.65, ease: [0.55, 0.055, 0.675, 0.19] }
                    : { duration: 0.65, ease }
                }
                className="relative mt-11 w-full sm:mt-13 lg:hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[2rem] bg-[var(--accent)]/14 blur-3xl"
                />
                <div className="group relative mx-auto w-full max-w-[325px] origin-top rotate-[2deg] rounded-2xl border border-white/15 bg-gradient-to-b from-[#171926]/92 via-[#0f111a]/88 to-[#07080e]/94 p-3 pb-4 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-transform duration-500 ease-out hover:rotate-0">
                  {/* Clickable Pushpin / Nail */}
                  <motion.button
                    type="button"
                    onClick={handleUnpinPhoto}
                    whileHover={{ scale: 1.18, rotate: -10 }}
                    whileTap={{ scale: 0.85 }}
                    aria-label={t("Unpin and drop photo", "Lepas paku foto")}
                    title={t("Click to unpin photo", "Klik paku untuk menjatuhkan foto")}
                    className="absolute -top-3 left-1/2 z-30 -translate-x-1/2 cursor-pointer focus-visible:outline-none"
                  >
                    <span className="pointer-events-none absolute left-1/2 top-4 h-3.5 w-6 -translate-x-1/2 rounded-full bg-black/55 blur-[3px]" />
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-[radial-gradient(circle_at_35%_30%,#e2e8f0_0%,#94a3b8_38%,#334155_80%,#0f172a_100%)] shadow-[0_4px_10px_rgba(0,0,0,0.65)] transition-shadow hover:shadow-[0_0_14px_rgba(139,92,246,0.75)]">
                      <span className="h-2 w-2 rounded-full bg-white/55 blur-[0.5px]" />
                    </span>
                  </motion.button>

                  {/* Photo frame with soft edge-blend gradients on all 4 sides */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#05060b]">
                    <Image
                      src="/images/profile.jpg"
                      alt="Helmy Akrim"
                      fill
                      priority
                      sizes="(max-width: 640px) 85vw, 325px"
                      className="object-cover object-[50%_32%] transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080e]/90 via-transparent to-[#07080e]/45" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080e]/55 via-transparent to-[#07080e]/55" />
                    <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_16px_rgba(7,8,14,0.65)]" />
                  </div>

                  {/* Photocard bottom caption strip */}
                  <div className="mt-3 flex items-center justify-between px-1.5 text-white">
                    <span className="font-mono text-xs font-semibold tracking-wider">
                      HELMY AKRIM, S.Kom
                    </span>
                    <span className="rounded-md border border-[#8B5CF6]/40 bg-[#4C1D95]/45 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#E2E8F0]">
                      IS · 3.63
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
            <div className={`flex flex-wrap items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold leading-tight text-[var(--text)] md:text-3xl ${isCentered ? "justify-center" : ""}`}>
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

            <p className={`mt-4 max-w-2xl text-base leading-7 text-[var(--text-muted)] md:text-lg ${isCentered ? "mx-auto" : ""}`}>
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
            className={`mt-6 flex flex-wrap gap-2 ${isCentered ? "justify-center" : ""}`}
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
            className={`mt-8 flex flex-wrap items-center gap-3 md:mt-10 ${isCentered ? "justify-center" : ""}`}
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

            <AnimatePresence>
              {photoState === "gone" && (
                <motion.button
                  key="pickup-photo"
                  type="button"
                  onClick={handlePickupPhoto}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.85, x: -10 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-emerald-300 backdrop-blur-md transition-colors hover:bg-emerald-500/25 hover:text-white"
                >
                  <span aria-hidden="true">📌</span>
                  {t("Pick up Photo", "Pungut Foto")}
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Desktop Pinned 3D Tilt Photocard (click pushpin to drop & center hero!) */}
        <AnimatePresence>
          {photoState !== "gone" && (
            <motion.div
              key="desktop-photocard"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: 36, y: -40, scale: 0.92, filter: "blur(8px)" }
              }
              animate={
                photoState === "falling"
                  ? {
                      y: 680,
                      x: 60,
                      rotate: 30,
                      opacity: 0,
                      scale: 0.86,
                    }
                  : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" }
              }
              exit={{ opacity: 0, scale: 0.9 }}
              transition={
                photoState === "falling"
                  ? { duration: 0.66, ease: [0.55, 0.055, 0.675, 0.19] }
                  : { duration: 0.65, ease }
              }
              style={{
                perspective: 1100,
                ...(shouldReduceMotion || photoState === "falling" ? {} : { y: portraitY }),
              }}
              className="relative mx-auto hidden w-full max-w-[405px] lg:mx-0 lg:block"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-[2.6rem] bg-[var(--accent)]/16 blur-3xl"
              />

              <motion.div
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ rotateX, rotateY }}
                className="animate-float-slow group relative origin-top rotate-[2.2deg] rounded-[1.35rem] border border-white/15 bg-gradient-to-b from-[#171926]/92 via-[#0f111a]/88 to-[#07080e]/94 p-3.5 pb-5 shadow-[0_34px_85px_rgba(0,0,0,0.58)] backdrop-blur-xl transition-transform duration-500 ease-out hover:rotate-0"
              >
                {/* Clickable Metallic Pushpin / Nail */}
                <motion.button
                  type="button"
                  onClick={handleUnpinPhoto}
                  whileHover={{ scale: 1.2, rotate: -12 }}
                  whileTap={{ scale: 0.82 }}
                  aria-label={t("Unpin and drop photo", "Lepas paku foto")}
                  title={t("Click to unpin photo", "Klik paku untuk menjatuhkan foto")}
                  className="absolute -top-3.5 left-1/2 z-30 -translate-x-1/2 cursor-pointer focus-visible:outline-none"
                >
                  <span className="pointer-events-none absolute left-1/2 top-5 h-4 w-7 -translate-x-1/2 rounded-full bg-black/60 blur-[3px]" />
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/35 bg-[radial-gradient(circle_at_34%_28%,#f1f5f9_0%,#94a3b8_36%,#334155_78%,#0f172a_100%)] shadow-[0_5px_12px_rgba(0,0,0,0.7)] transition-shadow hover:shadow-[0_0_16px_rgba(139,92,246,0.8)]">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/60 blur-[0.6px]" />
                  </span>
                </motion.button>

                {/* Subtle top pinhole indent shadow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-2.5 z-20 h-2 w-2 -translate-x-1/2 rounded-full bg-black/45 blur-[1px]"
                />

                {/* Photo frame with feathered blend gradients on all 4 sides */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#05060b]">
                  <Image
                    src="/images/profile.jpg"
                    alt="Helmy Akrim"
                    fill
                    priority
                    sizes="405px"
                    className="object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080e]/92 via-transparent to-[#07080e]/48" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080e]/58 via-transparent to-[#07080e]/58" />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_58px_18px_rgba(7,8,14,0.68)]" />

                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    SYS.ONLINE
                  </div>
                </div>

                {/* Photocard bottom caption strip */}
                <div className="mt-4 flex items-center justify-between px-1.5 text-white">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider">
                      HELMY AKRIM, S.Kom
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-white/60">
                      BA · SA · DEV · DATA
                    </p>
                  </div>
                  <span className="rounded-lg border border-[#8B5CF6]/45 bg-[#4C1D95]/50 px-2.5 py-1 font-mono text-[10px] font-bold text-[#E2E8F0]">
                    01 {"//"} ID
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Kinetic Role Marquee (inspired by Bedimcode Bianca portfolio) */}
      <div
        aria-hidden="true"
        className="marquee-wrapper pointer-events-auto absolute inset-x-0 bottom-0 overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/80 py-3 backdrop-blur-md"
      >
        <div className="animate-marquee items-center gap-10 pr-10 font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--text-muted)]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-10">
              {roles.map((role) => (
                <span key={`${dup}-${role}`} className="flex shrink-0 items-center gap-10">
                  <span className="transition-colors hover:text-[var(--text)]">
                    {role}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-light)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="absolute bottom-14 right-8 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)] transition-colors hover:text-[var(--text)] lg:flex"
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

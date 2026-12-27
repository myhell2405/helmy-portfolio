"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ACHIEVEMENTS, usePortfolio, type AchievementId } from "@/context/PortfolioContext";

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />
    </svg>
  );
}

export default function LanguageThemeControls() {
  const {
    language,
    toggleLanguage,
    theme,
    toggleTheme,
    t,
    setIsCommandOpen,
    unlockAchievement,
    unlockedAchievements,
    totalXp,
    maxXp,
  } = usePortfolio();

  const [isQuestsOpen, setIsQuestsOpen] = useState(false);

  const nextLanguage = language === "en" ? "id" : "en";
  const nextTheme = theme === "dark" ? "light" : "dark";
  const achievementKeys = Object.keys(ACHIEVEMENTS) as AchievementId[];

  return (
    <div className="fixed right-4 top-4 z-[60] flex flex-col items-end gap-2 sm:right-6 sm:top-5">
      <div className="flex items-center gap-2">
        {/* Command Palette Trigger */}
        <motion.button
          type="button"
          aria-label={t("Open Command Palette", "Buka Palet Perintah")}
          onClick={() => {
            unlockAchievement("commander");
            setIsCommandOpen(true);
          }}
          whileTap={{ scale: 0.92 }}
          className="flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--nav-bg)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-muted)] shadow-lg backdrop-blur-xl transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
        >
          <span className="text-[var(--accent-light)]">⌘</span>
          <span className="hidden sm:inline">K</span>
        </motion.button>

        {/* Quest / XP Progress Pill */}
        <motion.button
          type="button"
          aria-label={t("View Explorer Quests", "Lihat Misi Penjelajah")}
          aria-expanded={isQuestsOpen}
          onClick={() => setIsQuestsOpen((prev) => !prev)}
          whileTap={{ scale: 0.92 }}
          className="flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--nav-bg)] px-2.5 font-mono text-[11px] font-semibold text-[var(--text)] shadow-lg backdrop-blur-xl transition-colors hover:border-[var(--accent)]"
        >
          <span className="text-amber-400">★</span>
          <span>
            {unlockedAchievements.length}/{achievementKeys.length}
          </span>
        </motion.button>

        {/* Language Toggle */}
        <motion.button
          type="button"
          aria-label={`Switch language to ${nextLanguage.toUpperCase()}`}
          onClick={toggleLanguage}
          whileTap={{ scale: 0.9 }}
          className="flex h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--nav-bg)] px-2.5 font-mono text-[11px] font-bold tracking-[0.12em] text-[var(--accent-light)] shadow-lg backdrop-blur-xl transition-colors hover:border-[var(--accent)]"
        >
          {language.toUpperCase()}
        </motion.button>

        {/* Theme Toggle */}
        <motion.button
          type="button"
          aria-label={`Switch to ${nextTheme} theme`}
          onClick={toggleTheme}
          whileTap={{ scale: 0.9, rotate: theme === "dark" ? 18 : -18 }}
          className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--nav-bg)] shadow-lg backdrop-blur-xl transition-colors hover:border-[var(--accent)] ${
            theme === "dark" ? "text-slate-200" : "text-[var(--accent-light)]"
          }`}
        >
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.22 }}
          >
            {theme === "dark" ? <MoonIcon /> : <SunIcon />}
          </motion.span>
        </motion.button>
      </div>

      {/* Quests Popover */}
      <AnimatePresence>
        {isQuestsOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-72 rounded-2xl border border-[var(--border-strong)] bg-[var(--modal-bg)] p-4 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-light)]">
                {t("Explorer Quests", "Misi Penjelajah")}
              </p>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {totalXp}/{maxXp} XP
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)] transition-all duration-300"
                style={{ width: `${Math.round((totalXp / maxXp) * 100)}%` }}
              />
            </div>

            <div className="mt-3 space-y-2">
              {achievementKeys.map((id) => {
                const meta = ACHIEVEMENTS[id];
                const unlocked = unlockedAchievements.includes(id);
                return (
                  <div
                    key={id}
                    className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 text-xs ${
                      unlocked
                        ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--text)]"
                        : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-dim)]"
                    }`}
                  >
                    <span className="mt-0.5 text-sm">
                      {unlocked ? meta.icon : "○"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-semibold">
                          {t(meta.titleEn, meta.titleId)}
                        </p>
                        <span className="font-mono text-[10px] text-[var(--accent-light)]">
                          +{meta.xp}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug opacity-80">
                        {t(meta.descEn, meta.descId)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

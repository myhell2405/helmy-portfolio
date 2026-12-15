"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function AchievementToast() {
  const { activeToast, dismissToast, t } = usePortfolio();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-24 left-4 right-4 z-[70] flex justify-center sm:bottom-6 sm:left-6 sm:right-auto sm:justify-start"
    >
      <AnimatePresence>
        {activeToast && (
          <motion.div
            key={activeToast.key}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={dismissToast}
            className="pointer-events-auto flex max-w-sm cursor-pointer items-center gap-3 rounded-2xl border border-[var(--accent)]/50 bg-[var(--modal-bg)] px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-lg text-[var(--accent-light)]">
              {activeToast.achievement.icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                  {t("Achievement Unlocked", "Pencapaian Terbuka")}
                </span>
                <span className="font-mono text-[10px] text-[var(--accent-light)]">
                  +{activeToast.achievement.xp} XP
                </span>
              </div>
              <p className="truncate text-sm font-semibold text-[var(--text)]">
                {t(
                  activeToast.achievement.titleEn,
                  activeToast.achievement.titleId,
                )}
              </p>
              <p className="truncate text-xs text-[var(--text-muted)]">
                {t(
                  activeToast.achievement.descEn,
                  activeToast.achievement.descId,
                )}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

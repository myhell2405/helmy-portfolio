"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 150 : 750;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          aria-live="polite"
          onClick={() => setIsLoading(false)}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[var(--bg)] px-6"
        >
          <div className="flex w-full max-w-xs flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-[family-name:var(--font-space-grotesk)] text-5xl font-bold tracking-[-0.08em] text-[var(--text)]"
            >
              HA<span className="text-[var(--accent-light)]">.</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                delay: shouldReduceMotion ? 0 : 0.12,
              }}
              className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.34em] text-[var(--text-dim)]"
            >
              HEL.OS // PORTFOLIO
            </motion.p>

            <div className="mt-8 h-0.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="h-full w-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)]"
              />
            </div>

            <div className="mt-2.5 flex w-full items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-dim)]">
              <span>Next.js 16</span>
              <span className="text-[var(--accent-light)]">Booting...</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

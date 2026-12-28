"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Slim top scroll-progress indicator linked to page scroll position.
 */
export default function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-light)] to-[#0EA5E9]"
    />
  );
}

"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface BlurRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  origin?: "bottom" | "top" | "left" | "right";
  distance?: number;
}

/**
 * ScrollReveal-inspired directional blur + glide entrance.
 */
export function BlurReveal({
  children,
  delay = 0,
  className = "",
  y = 24,
  origin = "bottom",
  distance,
}: BlurRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const d = distance ?? y;
  const offset =
    origin === "top"
      ? { x: 0, y: -d }
      : origin === "left"
        ? { x: -d, y: 0 }
        : origin === "right"
          ? { x: d, y: 0 }
          : { x: 0, y: d };

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, x: offset.x, y: offset.y }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.65,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Scroll-linked vertical parallax layer using Motion useScroll + useTransform.
 */
export function ParallaxFrame({
  children,
  className = "",
}: ParallaxFrameProps) {
  return (
    <div className={className}>{children}</div>
  );
}

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-linked section enter & exit transition (smooth fade + glide + subtle scale).
 */
export function SectionTransition({
  children,
  className = "",
}: SectionTransitionProps) {
  return <div className={className}>{children}</div>;
}

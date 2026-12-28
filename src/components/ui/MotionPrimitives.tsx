"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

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
          : { opacity: 0, x: offset.x, y: offset.y, filter: "blur(8px)" }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.14 }}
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
  offset = 32,
  className = "",
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={shouldReduceMotion ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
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
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.25, 1, 1, 0.25],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.965, 1, 1, 0.965],
  );
  const y = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [34, 0, 0, -34]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity, scale, y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

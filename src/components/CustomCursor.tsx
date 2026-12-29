"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * Custom dual-layer interactive cursor inspired by Bedimcode's Bianca portfolio.
 * Automatically disables itself on touch devices or when reduced motion is preferred.
 */
export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 40, mass: 0.4 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 40, mass: 0.4 });

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const pointerQuery = window.matchMedia("(pointer: fine)");
    if (!pointerQuery.matches) return;

    const enableFrame = window.requestAnimationFrame(() => setEnabled(true));

    const isInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="hover"]',
        ),
      );
    };

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible((prev) => (prev ? prev : true));
      const hovering = isInteractive(event.target);
      setIsHovering((prev) => (prev === hovering ? prev : hovering));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.cancelAnimationFrame(enableFrame);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <>
      {/* Trailing outer ring (removed mix-blend-screen to avoid full-page repaint on mouse move) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border border-[var(--accent-light)]/75"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 54 : 34,
          height: isHovering ? 54 : 34,
          opacity: visible ? (isHovering ? 0.9 : 0.55) : 0,
          scale: isPressed ? 0.8 : 1,
          backgroundColor: isHovering
            ? "rgba(139, 92, 246, 0.14)"
            : "rgba(139, 92, 246, 0)",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />

      {/* Crisp inner dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10000] rounded-full bg-[var(--accent-light)]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 8 : 6,
          height: isHovering ? 8 : 6,
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.65 : isHovering ? 1.35 : 1,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
    </>
  );
}

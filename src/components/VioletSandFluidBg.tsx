"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";

interface SandGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  tone: number; // 0: violet, 1: lavender, 2: bright lilac
}

interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export default function VioletSandFluidBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = usePortfolio();
  const themeRef = useRef(theme);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastRippleTime: 0,
    };

    let scrollEnergy = 0;
    let lastScrollY = window.scrollY;

    const createGrains = (w: number, h: number): SandGrain[] => {
      const count = w < 768 ? 78 : 155;
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: 0.9 + Math.random() * 1.9,
        alpha: 0.2 + Math.random() * 0.58,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.65,
        tone: Math.floor(Math.random() * 3),
      }));
    };

    let grains = createGrains(width, height);
    const ripples: WaterRipple[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grains = createGrains(width, height);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.vx = Math.max(-24, Math.min(24, dx));
      pointer.vy = Math.max(-24, Math.min(24, dy));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const now = performance.now();
      const speed = Math.hypot(dx, dy);
      if (speed > 8 && now - pointer.lastRippleTime > 120) {
        pointer.lastRippleTime = now;
        if (ripples.length < 10) {
          ripples.push({
            x: e.clientX,
            y: e.clientY,
            radius: 6,
            maxRadius: 110 + Math.min(60, speed * 1.6),
            alpha: 0.32,
          });
        }
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const curr = window.scrollY;
      const delta = curr - lastScrollY;
      lastScrollY = curr;
      scrollEnergy = Math.max(-18, Math.min(18, scrollEnergy + delta * 0.08));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const drawStaticReduced = () => {
      const isLight = themeRef.current === "light";
      ctx.clearRect(0, 0, width, height);

      if (isLight) {
        const bgWash = ctx.createLinearGradient(0, 0, 0, height);
        bgWash.addColorStop(0, "rgba(186, 230, 253, 0.35)");
        bgWash.addColorStop(0.55, "rgba(125, 211, 252, 0.22)");
        bgWash.addColorStop(1, "rgba(56, 189, 248, 0.18)");
        ctx.fillStyle = bgWash;
        ctx.fillRect(0, 0, width, height);
      }

      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        20,
        width * 0.5,
        height * 0.35,
        Math.max(width, height) * 0.75,
      );
      grad.addColorStop(
        0,
        isLight ? "rgba(56, 189, 248, 0.22)" : "rgba(76, 29, 149, 0.16)",
      );
      grad.addColorStop(
        1,
        isLight ? "rgba(186, 230, 253, 0)" : "rgba(76, 29, 149, 0)",
      );
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const g of grains) {
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(14, 165, 233, ${g.alpha * 0.42})`
          : `rgba(139, 92, 246, ${g.alpha * 0.45})`;
        ctx.fill();
      }
    };

    if (shouldReduceMotion) {
      drawStaticReduced();
      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("scroll", onScroll);
      };
    }

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;
      const isLight = themeRef.current === "light";

      ctx.clearRect(0, 0, width, height);

      if (isLight) {
        const bgWash = ctx.createLinearGradient(0, 0, 0, height);
        bgWash.addColorStop(0, "rgba(186, 230, 253, 0.38)");
        bgWash.addColorStop(0.55, "rgba(125, 211, 252, 0.24)");
        bgWash.addColorStop(1, "rgba(56, 189, 248, 0.2)");
        ctx.fillStyle = bgWash;
        ctx.fillRect(0, 0, width, height);
      }

      // Decay scroll and pointer momentum
      scrollEnergy *= 0.92;
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;

      // 1. Flowing Liquid Silk / Water Waves
      const waveConfigs = [
        {
          yBase: height * 0.28,
          amp: 34,
          freq: 0.0024,
          speed: 0.55,
          heightSpan: 170,
          alphaDark: 0.085,
          alphaLight: 0.17,
        },
        {
          yBase: height * 0.56,
          amp: 42,
          freq: 0.0019,
          speed: -0.42,
          heightSpan: 210,
          alphaDark: 0.075,
          alphaLight: 0.15,
        },
        {
          yBase: height * 0.82,
          amp: 30,
          freq: 0.0028,
          speed: 0.38,
          heightSpan: 160,
          alphaDark: 0.065,
          alphaLight: 0.13,
        },
      ];

      for (let wIdx = 0; wIdx < waveConfigs.length; wIdx++) {
        const w = waveConfigs[wIdx];
        const step = Math.max(36, width / 22);

        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + step; x += step) {
          const distCursor = pointer.active
            ? Math.exp(-Math.pow((x - pointer.x) / 220, 2)) * pointer.vy * 1.4
            : 0;
          const y =
            w.yBase +
            Math.sin(x * w.freq + t * w.speed + wIdx * 1.4) * w.amp +
            Math.cos(x * w.freq * 0.6 - t * 0.35) * (w.amp * 0.45) +
            distCursor -
            scrollEnergy * 1.6;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const waveGrad = ctx.createLinearGradient(
          0,
          w.yBase - w.amp - 20,
          0,
          w.yBase + w.heightSpan,
        );
        const alpha = isLight ? w.alphaLight : w.alphaDark;
        if (isLight) {
          waveGrad.addColorStop(0, `rgba(56, 189, 248, ${alpha * 1.25})`);
          waveGrad.addColorStop(0.55, `rgba(14, 165, 233, ${alpha * 0.65})`);
          waveGrad.addColorStop(1, "rgba(186, 230, 253, 0)");
        } else {
          waveGrad.addColorStop(0, `rgba(91, 33, 182, ${alpha * 1.25})`);
          waveGrad.addColorStop(0.55, `rgba(76, 29, 149, ${alpha * 0.55})`);
          waveGrad.addColorStop(1, "rgba(76, 29, 149, 0)");
        }
        ctx.fillStyle = waveGrad;
        ctx.fill();

        // Subtle luminous water crest line
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const distCursor = pointer.active
            ? Math.exp(-Math.pow((x - pointer.x) / 220, 2)) * pointer.vy * 1.4
            : 0;
          const y =
            w.yBase +
            Math.sin(x * w.freq + t * w.speed + wIdx * 1.4) * w.amp +
            Math.cos(x * w.freq * 0.6 - t * 0.35) * (w.amp * 0.45) +
            distCursor -
            scrollEnergy * 1.6;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isLight
          ? "rgba(14, 165, 233, 0.24)"
          : "rgba(139, 92, 246, 0.16)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // 2. Expanding Water Ripples on cursor movement
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += dt * 115;
        rp.alpha = Math.max(0, 0.28 * (1 - rp.radius / rp.maxRadius));

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? `rgba(2, 132, 199, ${rp.alpha * 1.15})`
          : `rgba(139, 92, 246, ${rp.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        if (rp.radius >= rp.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // 3. Kinetic Sand / Water Sparkle Grains drifting in fluid currents
      const darkPalette = ["91, 33, 182", "124, 58, 237", "148, 163, 184"];
      const lightPalette = ["14, 165, 233", "56, 189, 248", "2, 132, 199"];
      const palette = isLight ? lightPalette : darkPalette;

      for (const g of grains) {
        // Organic fluid-sand current field
        const flowAngle =
          Math.sin(g.x * 0.004 + t * 0.45 + g.phase) * 1.6 +
          Math.cos(g.y * 0.005 - t * 0.35) * 1.2;

        g.vx += Math.cos(flowAngle) * 0.028 * g.speed;
        g.vy += (Math.sin(flowAngle) * 0.022 - 0.008) * g.speed;

        // Scroll buoyancy drift
        g.y -= scrollEnergy * 0.35 * (0.5 + g.size * 0.25);

        // Cursor water-ripple sand parting & swirl
        if (pointer.active) {
          const dx = g.x - pointer.x;
          const dy = g.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const influence = 145;
          if (dist < influence && dist > 1) {
            const force = (1 - dist / influence) * 0.55;
            // Repel slightly + swirl tangentially like sand in water
            g.vx += (dx / dist) * force + (-dy / dist) * force * 0.38;
            g.vy += (dy / dist) * force + (dx / dist) * force * 0.38;
          }
        }

        // Viscous damping
        g.vx *= 0.955;
        g.vy *= 0.955;

        g.x += g.vx;
        g.y += g.vy;

        // Seamless wrap-around
        if (g.x < -8) g.x = width + 8;
        if (g.x > width + 8) g.x = -8;
        if (g.y < -8) g.y = height + 8;
        if (g.y > height + 8) g.y = -8;

        const shimmer = 0.72 + 0.28 * Math.sin(t * 2.2 + g.phase);
        const finalAlpha = g.alpha * shimmer * (isLight ? 0.62 : 0.85);

        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette[g.tone]}, ${finalAlpha.toFixed(3)})`;
        ctx.fill();
      }

      // Soft ambient pointer aura
      if (pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          170,
        );
        aura.addColorStop(
          0,
          isLight ? "rgba(56, 189, 248, 0.15)" : "rgba(91, 33, 182, 0.14)",
        );
        aura.addColorStop(
          1,
          isLight ? "rgba(56, 189, 248, 0)" : "rgba(76, 29, 149, 0)",
        );
        ctx.fillStyle = aura;
        ctx.fillRect(pointer.x - 170, pointer.y - 170, 340, 340);
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

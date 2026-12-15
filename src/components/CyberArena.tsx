"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import SpotlightCard from "@/components/ui/SpotlightCard";

type RoleLoadout = "BA" | "SA" | "DEV" | "DATA";

interface LoadoutInfo {
  id: RoleLoadout;
  nameEn: string;
  nameId: string;
  perkEn: string;
  perkId: string;
  color: string;
}

const LOADOUTS: LoadoutInfo[] = [
  {
    id: "BA",
    nameEn: "Business Analyst",
    nameId: "Business Analyst",
    perkEn: "Scope Magnet — wider orb pull & slower anomalies",
    perkId: "Scope Magnet — radius tarik orb lebih luas & anomali melambat",
    color: "#38BDF8",
  },
  {
    id: "SA",
    nameEn: "System Analyst",
    nameId: "System Analyst",
    perkEn: "Firewall Shield — max armor + auto-regen barrier",
    perkId: "Firewall Shield — armor maksimal + perisai regenerasi otomatis",
    color: "#A78BFA",
  },
  {
    id: "DEV",
    nameEn: "Software Developer",
    nameId: "Software Developer",
    perkEn: "Overclock Cannon — twin-stream rapid plasma bolts",
    perkId: "Overclock Cannon — tembakan plasma ganda berkecepatan tinggi",
    color: "#34D399",
  },
  {
    id: "DATA",
    nameEn: "Data Analyst",
    nameId: "Data Analyst",
    perkEn: "Insight Multiplier — +50% score & faster Nova charge",
    perkId: "Insight Multiplier — skor +50% & pengisian Nova lebih cepat",
    color: "#FBBF24",
  },
];

const SKILL_ORB_LABELS = ["SQL", "NEXT", "UML", "DATA", "API", "BPMN", "PY", "ERD"];
const ANOMALY_LABELS = ["BUG", "404", "LAG", "NULL", "ERR", "500"];

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

interface Entity {
  id: number;
  kind: "orb" | "anomaly";
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hp: number;
  maxHp: number;
  color: string;
  pulse: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface HudSnapshot {
  score: number;
  highScore: number;
  combo: number;
  wave: number;
  shield: number;
  nova: number;
  mode: "auto" | "manual" | "gameover";
  logs: string[];
}

export default function CyberArena() {
  const { t, theme, unlockAchievement } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [loadout, setLoadout] = useState<RoleLoadout>("DEV");
  const loadoutRef = useRef<RoleLoadout>("DEV");
  const themeRef = useRef(theme);

  const [hud, setHud] = useState<HudSnapshot>({
    score: 0,
    highScore: 0,
    combo: 1,
    wave: 1,
    shield: 100,
    nova: 40,
    mode: "auto",
    logs: [
      "[BOOT] Neural Core online — AI Autopilot active",
      "[SYS] Click arena or 'Take Control' to pilot manually",
    ],
  });

  // Mutable simulation state inside ref for zero-lag 60fps loop
  const simRef = useRef({
    width: 760,
    height: 430,
    playerX: 380,
    playerY: 360,
    targetX: 380,
    targetY: 360,
    trail: [] as { x: number; y: number }[],
    bullets: [] as Bullet[],
    entities: [] as Entity[],
    particles: [] as Particle[],
    texts: [] as FloatingText[],
    shockwaves: [] as Shockwave[],
    keys: new Set<string>(),
    pointerActive: false,
    score: 0,
    highScore: 0,
    combo: 1,
    comboTimer: 0,
    wave: 1,
    shield: 100,
    nova: 45,
    mode: "auto" as "auto" | "manual" | "gameover",
    fireCooldown: 0,
    spawnTimer: 0,
    shieldRegenTimer: 0,
    shake: 0,
    nextEntityId: 1,
    isVisible: true,
    logs: [
      "[BOOT] Neural Core online — AI Autopilot active",
      "[SYS] Click arena or 'Take Control' to pilot manually",
    ],
  });

  useEffect(() => {
    loadoutRef.current = loadout;
  }, [loadout]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Load saved high score into simulation ref (synced to HUD on next frame)
  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem("cyber-arena-highscore") || "0");
      if (Number.isFinite(saved) && saved > 0) {
        simRef.current.highScore = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const pushLog = useCallback((line: string) => {
    const s = simRef.current;
    s.logs = [line, ...s.logs].slice(0, 4);
  }, []);

  const triggerNova = useCallback(() => {
    const s = simRef.current;
    if (s.nova < 100 || s.mode === "gameover") return;
    s.nova = 0;
    s.shake = shouldReduceMotion ? 0 : 10;

    s.shockwaves.push({
      x: s.playerX,
      y: s.playerY,
      radius: 16,
      maxRadius: Math.max(s.width, s.height) * 0.75,
      alpha: 0.95,
      color: "#A78BFA",
    });

    let cleared = 0;
    s.entities = s.entities.filter((entity) => {
      if (entity.kind === "anomaly") {
        cleared += 1;
        for (let i = 0; i < (shouldReduceMotion ? 4 : 12); i++) {
          const angle = (Math.PI * 2 * i) / 12;
          const speed = 1.5 + Math.random() * 3.5;
          s.particles.push({
            x: entity.x,
            y: entity.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            maxLife: 1,
            color: "#A78BFA",
            size: 2.5,
          });
        }
        return false;
      }
      return true;
    });

    const bonus = cleared * 45 * s.combo;
    s.score += bonus;
    s.texts.push({
      x: s.playerX,
      y: s.playerY - 26,
      text: `NOVA SURGE +${bonus}`,
      color: "#C4B5FD",
      life: 1.2,
    });
    pushLog(`[NOVA] Purged ${cleared} anomalies (+${bonus} pts)`);
  }, [pushLog, shouldReduceMotion]);

  const startManualMode = useCallback(() => {
    const s = simRef.current;
    s.mode = "manual";
    s.score = 0;
    s.combo = 1;
    s.comboTimer = 0;
    s.wave = 1;
    s.shield = loadoutRef.current === "SA" ? 120 : 100;
    s.nova = 50;
    s.bullets = [];
    s.entities = [];
    s.texts = [];
    s.shockwaves = [];
    s.playerX = s.width / 2;
    s.playerY = s.height - 64;
    s.targetX = s.playerX;
    s.targetY = s.playerY;
    pushLog(`[LIVE] Manual pilot engaged — ${loadoutRef.current} module`);
    setHud((prev) => ({
      ...prev,
      score: 0,
      combo: 1,
      wave: 1,
      shield: s.shield,
      nova: s.nova,
      mode: "manual",
      logs: [...s.logs],
    }));
  }, [pushLog]);

  const resumeAutopilot = useCallback(() => {
    const s = simRef.current;
    s.mode = "auto";
    s.score = 0;
    s.combo = 1;
    s.wave = 1;
    s.shield = 100;
    s.nova = 45;
    s.entities = [];
    s.bullets = [];
    pushLog("[AUTO] AI Autopilot resumed");
    setHud((prev) => ({
      ...prev,
      mode: "auto",
      score: 0,
      combo: 1,
      wave: 1,
      shield: 100,
      logs: [...s.logs],
    }));
  }, [pushLog]);

  // Observe visibility to pause canvas when scrolled off-screen
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        simRef.current.isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Keyboard controls when in manual mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (simRef.current.mode !== "manual") return;
      const key = e.key.toLowerCase();
      if (
        ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", " "].includes(
          key,
        )
      ) {
        if (key === " ") {
          e.preventDefault();
          triggerNova();
          return;
        }
        if (key.startsWith("arrow")) e.preventDefault();
        simRef.current.keys.add(key);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      simRef.current.keys.delete(e.key.toLowerCase());
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [triggerNova]);

  // Main 60fps canvas animation + simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(340, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      simRef.current.width = w;
      simRef.current.height = h;
      simRef.current.playerX = Math.min(Math.max(simRef.current.playerX, 28), w - 28);
      simRef.current.playerY = Math.min(Math.max(simRef.current.playerY, 40), h - 32);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAcc = 0;
    let gridOffset = 0;

    const spawnParticles = (
      x: number,
      y: number,
      color: string,
      count: number,
    ) => {
      const s = simRef.current;
      const actualCount = shouldReduceMotion ? Math.min(count, 3) : count;
      for (let i = 0; i < actualCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.9 + Math.random() * 3.2;
        s.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.7 + Math.random() * 0.4,
          maxLife: 1.1,
          color,
          size: 1.8 + Math.random() * 2.2,
        });
      }
    };

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const s = simRef.current;
      if (!s.isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const activeLoadout = loadoutRef.current;
      const isLight = themeRef.current === "light";

      // Update wave progression
      s.wave = 1 + Math.floor(s.score / 250);

      // Scroll background grid
      gridOffset = (gridOffset + dt * (36 + s.wave * 4)) % 48;

      if (s.mode !== "gameover") {
        // AI Autopilot target logic when mode === "auto"
        if (s.mode === "auto") {
          const orbs = s.entities.filter((e) => e.kind === "orb");
          const nearestThreat = s.entities
            .filter((e) => e.kind === "anomaly")
            .sort(
              (a, b) =>
                Math.hypot(a.x - s.playerX, a.y - s.playerY) -
                Math.hypot(b.x - s.playerX, b.y - s.playerY),
            )[0];

          if (
            nearestThreat &&
            Math.hypot(nearestThreat.x - s.playerX, nearestThreat.y - s.playerY) < 115
          ) {
            // Evade laterally
            const evadeDir = nearestThreat.x > s.playerX ? -1 : 1;
            s.targetX = Math.min(
              Math.max(s.playerX + evadeDir * 90, 42),
              s.width - 42,
            );
            s.targetY = s.height - 72;
          } else if (orbs.length > 0) {
            const targetOrb = orbs[0];
            s.targetX = targetOrb.x;
            s.targetY = Math.min(Math.max(targetOrb.y + 42, s.height * 0.45), s.height - 54);
          } else {
            s.targetX = s.width / 2 + Math.sin(now * 0.0014) * (s.width * 0.28);
            s.targetY = s.height - 70 + Math.cos(now * 0.002) * 14;
          }
        } else {
          // Manual keyboard movement
          const speed = 340 * dt;
          if (s.keys.has("arrowleft") || s.keys.has("a")) s.targetX -= speed;
          if (s.keys.has("arrowright") || s.keys.has("d")) s.targetX += speed;
          if (s.keys.has("arrowup") || s.keys.has("w")) s.targetY -= speed;
          if (s.keys.has("arrowdown") || s.keys.has("s")) s.targetY += speed;
          s.targetX = Math.min(Math.max(s.targetX, 28), s.width - 28);
          s.targetY = Math.min(Math.max(s.targetY, 44), s.height - 28);
        }

        // Smooth ship interpolation
        const lerp = 1 - Math.pow(0.0008, dt);
        s.playerX += (s.targetX - s.playerX) * lerp;
        s.playerY += (s.targetY - s.playerY) * lerp;

        s.trail.push({ x: s.playerX, y: s.playerY + 12 });
        if (s.trail.length > 14) s.trail.shift();

        // Auto-fire plasma bolts
        const fireRate = activeLoadout === "DEV" ? 0.14 : 0.21;
        s.fireCooldown -= dt;
        if (s.fireCooldown <= 0) {
          s.fireCooldown = fireRate;
          if (activeLoadout === "DEV") {
            s.bullets.push(
              { x: s.playerX - 8, y: s.playerY - 14, vx: -12, vy: -480, color: "#34D399" },
              { x: s.playerX + 8, y: s.playerY - 14, vx: 12, vy: -480, color: "#34D399" },
            );
          } else {
            s.bullets.push({
              x: s.playerX,
              y: s.playerY - 16,
              vx: 0,
              vy: -460,
              color: isLight ? "#6D28D9" : "#A78BFA",
            });
          }
        }

        // SA shield auto-regeneration
        if (activeLoadout === "SA" && s.shield < 120) {
          s.shieldRegenTimer += dt;
          if (s.shieldRegenTimer > 1.8) {
            s.shield = Math.min(120, s.shield + 4);
            s.shieldRegenTimer = 0;
          }
        }

        // Spawn Skill Orbs & Anomalies
        const spawnInterval = Math.max(0.42, 0.95 - s.wave * 0.055);
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          s.spawnTimer = spawnInterval;
          const isOrb = Math.random() < 0.36;
          const x = 34 + Math.random() * (s.width - 68);
          const speedScale =
            activeLoadout === "BA" ? 0.82 : 1;
          if (isOrb) {
            const label =
              SKILL_ORB_LABELS[Math.floor(Math.random() * SKILL_ORB_LABELS.length)];
            s.entities.push({
              id: s.nextEntityId++,
              kind: "orb",
              label,
              x,
              y: -24,
              vx: (Math.random() - 0.5) * 35,
              vy: (78 + Math.random() * 42) * speedScale,
              radius: 17,
              hp: 1,
              maxHp: 1,
              color: "#38BDF8",
              pulse: Math.random() * Math.PI * 2,
            });
          } else {
            const label =
              ANOMALY_LABELS[Math.floor(Math.random() * ANOMALY_LABELS.length)];
            const hp = s.wave >= 4 && Math.random() < 0.35 ? 2 : 1;
            s.entities.push({
              id: s.nextEntityId++,
              kind: "anomaly",
              label,
              x,
              y: -26,
              vx: (Math.random() - 0.5) * 55,
              vy: (92 + s.wave * 11 + Math.random() * 44) * speedScale,
              radius: hp > 1 ? 21 : 17,
              hp,
              maxHp: hp,
              color: hp > 1 ? "#F43F5E" : "#FB7185",
              pulse: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      // Combo decay
      if (s.combo > 1) {
        s.comboTimer -= dt;
        if (s.comboTimer <= 0) {
          s.combo = 1;
        }
      }

      // Update bullets
      for (let i = s.bullets.length - 1; i >= 0; i--) {
        const b = s.bullets[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < -20 || b.x < -20 || b.x > s.width + 20) {
          s.bullets.splice(i, 1);
        }
      }

      // Update entities & collisions
      const magnetRadius = activeLoadout === "BA" ? 135 : 64;
      for (let i = s.entities.length - 1; i >= 0; i--) {
        const ent = s.entities[i];
        ent.pulse += dt * 4;
        ent.x += ent.vx * dt;
        ent.y += ent.vy * dt;

        // Bounce off side walls
        if (ent.x < ent.radius + 8 || ent.x > s.width - ent.radius - 8) {
          ent.vx *= -1;
          ent.x = Math.min(Math.max(ent.x, ent.radius + 8), s.width - ent.radius - 8);
        }

        // Scope Magnet pulls orbs softly toward ship
        if (ent.kind === "orb" && s.mode !== "gameover") {
          const dist = Math.hypot(s.playerX - ent.x, s.playerY - ent.y);
          if (dist < magnetRadius && dist > 1) {
            const pull = (1 - dist / magnetRadius) * 260;
            ent.x += ((s.playerX - ent.x) / dist) * pull * dt;
            ent.y += ((s.playerY - ent.y) / dist) * pull * dt;
          }
        }

        // Bullet collision with anomalies
        if (ent.kind === "anomaly") {
          let destroyed = false;
          for (let j = s.bullets.length - 1; j >= 0; j--) {
            const b = s.bullets[j];
            if (Math.hypot(b.x - ent.x, b.y - ent.y) < ent.radius + 6) {
              s.bullets.splice(j, 1);
              ent.hp -= 1;
              spawnParticles(b.x, b.y, "#F43F5E", 5);
              if (ent.hp <= 0) {
                destroyed = true;
                const mult = activeLoadout === "DATA" ? 1.5 : 1;
                const pts = Math.round(25 * s.combo * mult);
                s.score += pts;
                s.nova = Math.min(100, s.nova + (activeLoadout === "DATA" ? 12 : 8));
                s.comboTimer = activeLoadout === "DATA" ? 4.2 : 3.0;
                s.combo = Math.min(5, s.combo + 1);
                spawnParticles(ent.x, ent.y, "#A78BFA", 12);
                s.texts.push({
                  x: ent.x,
                  y: ent.y,
                  text: `+${pts}`,
                  color: "#A78BFA",
                  life: 0.85,
                });
                if (s.mode === "manual" && s.score >= 300) {
                  unlockAchievement("arcade_ace");
                }
                break;
              }
            }
          }
          if (destroyed) {
            s.entities.splice(i, 1);
            continue;
          }
        }

        // Ship collision
        if (
          s.mode !== "gameover" &&
          Math.hypot(ent.x - s.playerX, ent.y - s.playerY) < ent.radius + 16
        ) {
          if (ent.kind === "orb") {
            const mult = activeLoadout === "DATA" ? 1.5 : 1;
            const pts = Math.round(45 * s.combo * mult);
            s.score += pts;
            s.nova = Math.min(100, s.nova + (activeLoadout === "DATA" ? 18 : 13));
            s.combo = Math.min(5, s.combo + 1);
            s.comboTimer = activeLoadout === "DATA" ? 4.5 : 3.2;
            spawnParticles(ent.x, ent.y, "#38BDF8", 12);
            s.texts.push({
              x: ent.x,
              y: ent.y - 8,
              text: `${ent.label} +${pts}`,
              color: "#38BDF8",
              life: 0.95,
            });
            pushLog(`[ORB] Synced ${ent.label} module (+${pts})`);
            if (s.mode === "manual" && s.score >= 300) {
              unlockAchievement("arcade_ace");
            }
          } else {
            // Anomaly hit
            if (s.mode === "manual") {
              s.shield = Math.max(0, s.shield - 25);
              s.combo = 1;
              s.shake = shouldReduceMotion ? 0 : 8;
              spawnParticles(s.playerX, s.playerY, "#F43F5E", 14);
              s.texts.push({
                x: s.playerX,
                y: s.playerY - 22,
                text: `-${25} SHIELD`,
                color: "#FB7185",
                life: 0.9,
              });
              pushLog(`[WARN] ${ent.label} hit core! Shield ${s.shield}%`);
              if (s.shield <= 0) {
                s.mode = "gameover";
                if (s.score > s.highScore) {
                  s.highScore = s.score;
                  try {
                    window.localStorage.setItem(
                      "cyber-arena-highscore",
                      String(s.highScore),
                    );
                  } catch {
                    // Ignore
                  }
                }
                pushLog(`[END] Simulation halted — Final score: ${s.score}`);
              }
            } else {
              // In AI demo mode, pulse clears collision gracefully
              spawnParticles(ent.x, ent.y, "#A78BFA", 10);
            }
          }
          s.entities.splice(i, 1);
          continue;
        }

        // Remove offscreen bottom
        if (ent.y > s.height + 40) {
          s.entities.splice(i, 1);
        }
      }

      // Update high score continuously in manual mode
      if (s.mode === "manual" && s.score > s.highScore) {
        s.highScore = s.score;
        try {
          window.localStorage.setItem("cyber-arena-highscore", String(s.highScore));
        } catch {
          // Ignore
        }
      }

      // Update particles, floating texts, shockwaves
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= dt * 1.4;
        if (p.life <= 0) s.particles.splice(i, 1);
      }

      for (let i = s.texts.length - 1; i >= 0; i--) {
        const txt = s.texts[i];
        txt.y -= dt * 32;
        txt.life -= dt;
        if (txt.life <= 0) s.texts.splice(i, 1);
      }

      for (let i = s.shockwaves.length - 1; i >= 0; i--) {
        const sw = s.shockwaves[i];
        sw.radius += dt * 620;
        sw.alpha = Math.max(0, 1 - sw.radius / sw.maxRadius);
        if (sw.radius >= sw.maxRadius) s.shockwaves.splice(i, 1);
      }

      if (s.shake > 0) {
        s.shake = Math.max(0, s.shake - dt * 28);
      }

      // ============== RENDER ==============
      ctx.save();
      if (s.shake > 0.2) {
        ctx.translate(
          (Math.random() - 0.5) * s.shake,
          (Math.random() - 0.5) * s.shake,
        );
      }

      // Arena backdrop
      ctx.fillStyle = isLight ? "#F3EFFB" : "#07070D";
      ctx.fillRect(0, 0, s.width, s.height);

      // Subtle radial core glow
      const bgGlow = ctx.createRadialGradient(
        s.playerX,
        s.playerY,
        10,
        s.playerX,
        s.playerY,
        240,
      );
      bgGlow.addColorStop(
        0,
        isLight ? "rgba(124, 58, 237, 0.12)" : "rgba(124, 58, 237, 0.18)",
      );
      bgGlow.addColorStop(1, "rgba(124, 58, 237, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, s.width, s.height);

      // Animated scrolling grid
      ctx.strokeStyle = isLight
        ? "rgba(109, 40, 217, 0.08)"
        : "rgba(167, 139, 250, 0.075)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < s.width; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, s.height);
        ctx.stroke();
      }
      for (let gy = gridOffset - 48; gy < s.height; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(s.width, gy);
        ctx.stroke();
      }

      // Shockwaves
      for (const sw of s.shockwaves) {
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${sw.alpha})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Ship ribbon trail
      if (s.trail.length > 1) {
        for (let i = 1; i < s.trail.length; i++) {
          const prev = s.trail[i - 1];
          const curr = s.trail[i];
          const alpha = (i / s.trail.length) * 0.45;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = isLight
            ? `rgba(109, 40, 217, ${alpha})`
            : `rgba(167, 139, 250, ${alpha})`;
          ctx.lineWidth = (i / s.trail.length) * 5;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      // Bullets
      for (const b of s.bullets) {
        ctx.beginPath();
        ctx.roundRect(b.x - 2, b.y - 8, 4, 14, 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      // Entities (Orbs & Anomalies)
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "700 10px ui-monospace, SFMono-Regular, monospace";

      for (const ent of s.entities) {
        const pulseScale = 1 + Math.sin(ent.pulse) * 0.08;
        const r = ent.radius * pulseScale;

        if (ent.kind === "orb") {
          // Glowing hexagon/circle orb
          ctx.beginPath();
          ctx.arc(ent.x, ent.y, r + 4, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(ent.x, ent.y, r, 0, Math.PI * 2);
          ctx.fillStyle = isLight ? "#FFFFFF" : "#0F172A";
          ctx.fill();
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = "#38BDF8";
          ctx.stroke();

          ctx.fillStyle = isLight ? "#0284C7" : "#7DD3FC";
          ctx.fillText(ent.label, ent.x, ent.y);
        } else {
          // Diamond / spiky anomaly
          ctx.save();
          ctx.translate(ent.x, ent.y);
          ctx.rotate(ent.pulse * 0.25);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r, 0);
          ctx.lineTo(0, r);
          ctx.lineTo(-r, 0);
          ctx.closePath();
          ctx.fillStyle = isLight
            ? "rgba(244, 63, 94, 0.14)"
            : "rgba(244, 63, 94, 0.2)";
          ctx.fill();
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = ent.color;
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = isLight ? "#BE123C" : "#FDA4AF";
          ctx.fillText(ent.label, ent.x, ent.y);
        }
      }

      // Player craft
      if (s.mode !== "gameover") {
        // Scope magnet ring for BA
        if (activeLoadout === "BA") {
          ctx.beginPath();
          ctx.arc(s.playerX, s.playerY, 54, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
          ctx.setLineDash([4, 6]);
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Orbiting firewall nodes for SA
        if (activeLoadout === "SA") {
          const angle = now * 0.004;
          for (let k = 0; k < 2; k++) {
            const ox = s.playerX + Math.cos(angle + k * Math.PI) * 26;
            const oy = s.playerY + Math.sin(angle + k * Math.PI) * 26;
            ctx.beginPath();
            ctx.arc(ox, oy, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = "#C4B5FD";
            ctx.fill();
          }
        }

        ctx.save();
        ctx.translate(s.playerX, s.playerY);
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.lineTo(14, 12);
        ctx.lineTo(0, 6);
        ctx.lineTo(-14, 12);
        ctx.closePath();
        ctx.fillStyle = isLight ? "#6D28D9" : "#8B5CF6";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#EDE9FE";
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      for (const p of s.particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating score texts
      ctx.font = "700 11px ui-monospace, SFMono-Regular, monospace";
      for (const txt of s.texts) {
        ctx.globalAlpha = Math.min(1, txt.life);
        ctx.fillStyle = txt.color;
        ctx.fillText(txt.text, txt.x, txt.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      // Sync React HUD at ~10fps to keep React overhead negligible
      hudSyncAcc += dt;
      if (hudSyncAcc >= 0.1) {
        hudSyncAcc = 0;
        setHud({
          score: s.score,
          highScore: s.highScore,
          combo: s.combo,
          wave: s.wave,
          shield: s.shield,
          nova: Math.floor(s.nova),
          mode: s.mode,
          logs: [...s.logs],
        });
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [pushLog, shouldReduceMotion, unlockAchievement]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = simRef.current;
    if (s.mode !== "manual") return;
    const rect = e.currentTarget.getBoundingClientRect();
    s.targetX = Math.min(Math.max(e.clientX - rect.left, 24), s.width - 24);
    s.targetY = Math.min(Math.max(e.clientY - rect.top, 40), s.height - 24);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const s = simRef.current;
    if (s.mode === "auto") {
      startManualMode();
      const rect = e.currentTarget.getBoundingClientRect();
      simRef.current.targetX = e.clientX - rect.left;
      simRef.current.targetY = e.clientY - rect.top;
    } else if (s.mode === "manual" && s.nova >= 100) {
      triggerNova();
    }
  };

  const activeLoadoutObj =
    LOADOUTS.find((item) => item.id === loadout) ?? LOADOUTS[2];

  return (
    <section
      id="arena"
      ref={containerRef}
      className="relative overflow-hidden px-6 py-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 grid gap-5 md:mb-12 lg:grid-cols-[1.1fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent-light)]">
                {t("02 // Interactive System Arena", "02 // Arena Sistem Interaktif")}
              </p>
            </div>

            <h2 className="max-w-4xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)] md:text-6xl">
              {t("NEXUS.CORE", "NEXUS.CORE")}
              <span className="block text-[var(--text-dim)]">
                {t("Neural Defender.", "Pelindung Sistem.")}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[var(--text-muted)] lg:justify-self-end lg:text-right">
            {t(
              "Instead of a static activity graph, pilot Helmy's live 60fps system-defense arcade. Pick a role module, collect skill orbs, and purge runtime anomalies.",
              "Bukan sekadar grafik aktivitas statis—kendalikan arcade pertahanan sistem 60fps secara langsung. Pilih modul peran, kumpulkan orb keahlian, dan bersihkan anomali.",
            )}
          </p>
        </div>

        {/* Main Arena Bento */}
        <div className="grid gap-5 lg:grid-cols-[1.45fr_0.85fr]">
          {/* Canvas Card */}
          <SpotlightCard className="p-3 sm:p-4">
            {/* Top Bar inside canvas frame */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    hud.mode === "manual"
                      ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                      : hud.mode === "gameover"
                        ? "bg-rose-400"
                        : "bg-[var(--accent-light)] shadow-[0_0_10px_#a78bfa]"
                  }`}
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {hud.mode === "manual"
                    ? t("PILOT: MANUAL", "PILOT: MANUAL")
                    : hud.mode === "gameover"
                      ? t("CORE HALTED", "CORE TERHENTI")
                      : t("AI AUTOPILOT DEMO", "DEMO AUTOPILOT AI")}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {hud.mode === "auto" ? (
                  <button
                    type="button"
                    onClick={startManualMode}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-1.5 font-mono text-xs font-semibold text-white shadow-[0_0_20px_var(--accent-glow)] transition-transform hover:scale-[1.03] active:scale-95"
                  >
                    <span>▶</span>
                    {t("Take Control", "Ambil Kendali")}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={triggerNova}
                      disabled={hud.nova < 100 || hud.mode === "gameover"}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                        hud.nova >= 100 && hud.mode === "manual"
                          ? "bg-[var(--accent)] text-white shadow-[0_0_20px_var(--accent-glow)] hover:scale-[1.03]"
                          : "cursor-not-allowed border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-dim)]"
                      }`}
                    >
                      ⚡ {t("Nova", "Nova")} ({hud.nova}%)
                    </button>

                    <button
                      type="button"
                      onClick={resumeAutopilot}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                    >
                      {t("AI Demo", "Demo AI")}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Canvas Viewport */}
            <div className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-[var(--border)] sm:h-[420px]">
              <canvas
                ref={canvasRef}
                onPointerMove={handlePointerMove}
                onClick={handleCanvasClick}
                className="block h-full w-full touch-none cursor-crosshair"
              />

              {/* Subtle bottom control hint */}
              {hud.mode === "auto" && (
                <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
                  <span className="rounded-full border border-[var(--border-strong)] bg-[var(--nav-bg)] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] backdrop-blur-md">
                    {t(
                      "Click anywhere inside arena to play • Mouse / Touch / WASD",
                      "Klik di mana saja untuk bermain • Mouse / Sentuh / WASD",
                    )}
                  </span>
                </div>
              )}

              {/* Game Over Overlay */}
              {hud.mode === "gameover" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 p-6 text-center backdrop-blur-sm"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-rose-400">
                    {t("System Shield Depleted", "Perisai Sistem Habis")}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white">
                    {hud.score} PTS
                  </p>
                  <p className="mt-1 font-mono text-xs text-white/60">
                    {t("High Score", "Skor Tertinggi")}: {hud.highScore}
                  </p>
                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={startManualMode}
                      className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-105"
                    >
                      {t("Deploy Again", "Main Lagi")}
                    </button>
                    <button
                      type="button"
                      onClick={resumeAutopilot}
                      className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/50"
                    >
                      {t("Watch AI Demo", "Tonton Demo AI")}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </SpotlightCard>

          {/* Right HUD & Role Loadout Panel */}
          <div className="flex flex-col gap-4">
            {/* Telemetry Metrics */}
            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                  {t("Telemetry HUD", "Telemetri HUD")}
                </p>
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-light)]">
                  WAVE 0{hud.wave}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    {t("Score", "Skor")}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[var(--text)]">
                    {hud.score}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    {t("Best", "Terbaik")}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[var(--accent-light)]">
                    {hud.highScore}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    {t("Combo", "Kombo")}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-amber-400">
                    x{hud.combo}
                  </p>
                </div>
              </div>

              {/* Shield & Nova Bars */}
              <div className="mt-4 space-y-3">
                <div>
                  <div className="mb-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    <span>{t("Firewall Integrity", "Integritas Firewall")}</span>
                    <span>{hud.shield}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-150"
                      style={{ width: `${Math.min(100, (hud.shield / (loadout === "SA" ? 120 : 100)) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    <span>{t("Nova Surge Charge", "Energi Nova Surge")}</span>
                    <span>{hud.nova}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#38BDF8] transition-all duration-150"
                      style={{ width: `${hud.nova}%` }}
                    />
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Role Loadout Selector */}
            <SpotlightCard className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                {t("Select Role Class Buff", "Pilih Buff Kelas Peran")}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {LOADOUTS.map((item) => {
                  const active = loadout === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setLoadout(item.id);
                        pushLog(`[MOD] Switched class to ${item.id}`);
                      }}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                          : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold" style={{ color: item.color }}>
                          {item.id}
                        </span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-light)]" />
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] font-medium">
                        {t(item.nameEn, item.nameId)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent-light)]">
                  [{activeLoadoutObj.id}]
                </span>{" "}
                {t(activeLoadoutObj.perkEn, activeLoadoutObj.perkId)}
              </p>
            </SpotlightCard>

            {/* Live Event Stream */}
            <SpotlightCard className="p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                {t("Live Kernel Stream", "Stream Kernel Langsung")}
              </p>
              <div className="space-y-1 font-mono text-[11px]">
                {hud.logs.map((entry, idx) => (
                  <p
                    key={`${entry}-${idx}`}
                    className={`truncate ${
                      idx === 0 ? "text-[var(--accent-light)]" : "text-[var(--text-dim)]"
                    }`}
                  >
                    {entry}
                  </p>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}

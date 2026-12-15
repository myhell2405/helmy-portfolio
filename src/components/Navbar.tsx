"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";
import ModalShell from "@/components/ui/ModalShell";

type IconName =
  | "home"
  | "gamepad"
  | "sparkles"
  | "graduation"
  | "badge"
  | "folder"
  | "mail"
  | "file";

const cvHref = "/CV%20Helmy%20Akrim%20S.Kom.pdf";

function DockIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 21v-6h6v6" />
    ),
    gamepad: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="4" />
        <path d="M6 12h4M8 10v4M15.5 11h.01M18 13h.01" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3-1.4 5.6L5 10l5.6 1.4L12 17l1.4-5.6L19 10l-5.6-1.4z" />
        <path d="m19 16-.7 2.3L16 19l2.3.7L19 22l.7-2.3L22 19l-2.3-.7z" />
      </>
    ),
    graduation: (
      <>
        <path d="m2.5 9.5 9.5-5 9.5 5-9.5 5zM6 11.5V16c2.4 2.7 9.6 2.7 12 0v-4.5" />
        <path d="M21.5 10v5" />
      </>
    ),
    badge: (
      <>
        <circle cx="12" cy="10" r="6" />
        <path d="m8.5 15-1 6 4.5-2.5 4.5 2.5-1-6" />
      </>
    ),
    folder: (
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H10l2 2h6.5A2.5 2.5 0 0 1 21 8.5v9A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    file: (
      <>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4.5 w-4.5"
    >
      {paths[name]}
    </svg>
  );
}

export default function Navbar() {
  const { t, isCvOpen, setIsCvOpen, unlockAchievement } = usePortfolio();
  const [activeItem, setActiveItem] = useState("#home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const navItems: { label: string; href: string; icon: IconName }[] = [
    { label: t("Home", "Beranda"), href: "#home", icon: "home" },
    { label: t("Arena", "Arena"), href: "#arena", icon: "gamepad" },
    { label: t("Skills", "Keahlian"), href: "#skills", icon: "sparkles" },
    { label: t("Education", "Pendidikan"), href: "#education", icon: "graduation" },
    { label: t("Certificates", "Sertifikat"), href: "#certificates", icon: "badge" },
    { label: t("Projects", "Proyek"), href: "#projects", icon: "folder" },
    { label: t("Contact", "Kontak"), href: "#contact", icon: "mail" },
  ];

  useEffect(() => {
    const hrefs = [
      "#home",
      "#arena",
      "#skills",
      "#education",
      "#certificates",
      "#projects",
      "#contact",
    ];

    const updateActiveItem = () => {
      const scrollMarker = window.innerHeight * 0.42;

      const sections = hrefs
        .map((href) => ({
          href,
          element: document.querySelector<HTMLElement>(href),
        }))
        .filter(
          (section): section is { href: string; element: HTMLElement } =>
            section.element !== null,
        );

      const currentSection = sections.find(({ element }) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= scrollMarker && bottom >= scrollMarker;
      });

      if (currentSection) {
        setActiveItem((curr) =>
          curr === currentSection.href ? curr : currentSection.href,
        );
        return;
      }

      const closestSection = sections.reduce<(typeof sections)[number] | null>(
        (closest, section) => {
          if (!closest) return section;
          const dist = Math.abs(
            section.element.getBoundingClientRect().top - scrollMarker,
          );
          const bestDist = Math.abs(
            closest.element.getBoundingClientRect().top - scrollMarker,
          );
          return dist < bestDist ? section : closest;
        },
        null,
      );

      if (closestSection) {
        setActiveItem((curr) =>
          curr === closestSection.href ? curr : closestSection.href,
        );
      }
    };

    let rafId: number | undefined;
    const onScroll = () => {
      if (rafId !== undefined) return;
      rafId = window.requestAnimationFrame(() => {
        updateActiveItem();
        rafId = undefined;
      });
    };

    updateActiveItem();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const openCvModal = () => {
    unlockAchievement("connector");
    setIsCvOpen(true);
  };

  return (
    <>
      {/* Global top scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-light)] to-sky-400"
      />

      <motion.nav
        aria-label="Main navigation"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6 md:bottom-auto md:top-4 md:px-6 pointer-events-none"
      >
        {/* MOBILE FLOATING DOCK */}
        <div className="pointer-events-auto relative flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--nav-bg)] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl [scrollbar-width:none] md:hidden">
          {navItems.map((item) => {
            const isActive = activeItem === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveItem(item.href)}
                className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-mobile-item"
                    className="absolute inset-0 rounded-xl bg-[var(--accent)] shadow-[0_6px_18px_var(--accent-glow)]"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  <DockIcon name={item.icon} />
                </span>
              </a>
            );
          })}

          <button
            type="button"
            aria-label={t("Open CV", "Buka CV")}
            onClick={openCvModal}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-light)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <DockIcon name="file" />
          </button>
        </div>

        {/* DESKTOP FLOATING PILL */}
        <div className="pointer-events-auto hidden md:flex md:items-center md:gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--nav-bg)] px-2 py-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          {navItems.map((item) => {
            const isActive = activeItem === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveItem(item.href)}
                className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-active-pill"
                    className="absolute inset-0 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={openCvModal}
            className="ml-1 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_var(--accent-glow)] transition-transform hover:scale-[1.03] active:scale-95"
          >
            CV
          </button>
        </div>
      </motion.nav>

      {/* SHARED CV PREVIEW MODAL */}
      <ModalShell
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
        ariaLabelledBy="cv-preview-title"
        maxWidthClass="max-w-4xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
          <h2
            id="cv-preview-title"
            className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[var(--text)]"
          >
            CV Helmy Akrim S.Kom
          </h2>
          <button
            type="button"
            aria-label={t("Close CV preview", "Tutup pratinjau CV")}
            onClick={() => setIsCvOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-xl text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
          >
            ×
          </button>
        </div>

        <iframe
          src={cvHref}
          title="Curriculum Vitae preview"
          className="h-[65vh] min-h-[400px] w-full bg-white"
        />

        <div className="flex justify-end border-t border-[var(--border)] px-5 py-4 sm:px-6">
          <a
            href={cvHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
          >
            {t("Download CV", "Unduh CV")}
          </a>
        </div>
      </ModalShell>
    </>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePortfolio } from "@/context/PortfolioContext";

interface CommandAction {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  run: () => void;
}

export default function CommandPalette() {
  const {
    isCommandOpen,
    setIsCommandOpen,
    t,
    toggleLanguage,
    toggleTheme,
    theme,
    language,
    setIsCvOpen,
    setActiveProjectFilter,
    unlockAchievement,
  } = usePortfolio();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollToSection = useCallback(
    (id: string) => {
      setIsCommandOpen(false);
      const el = document.querySelector(id);
      el?.scrollIntoView({ behavior: "smooth" });
    },
    [setIsCommandOpen],
  );

  const actions = useMemo<CommandAction[]>(() => {
    const navGroup = t("Navigation", "Navigasi");
    const filterGroup = t("Filter Projects", "Filter Proyek");
    const systemGroup = t("System & Actions", "Sistem & Aksi");

    return [
      {
        id: "nav-home",
        label: t("Go to Home", "Ke Beranda"),
        group: navGroup,
        shortcut: "01",
        run: () => scrollToSection("#home"),
      },
      {
        id: "nav-skills",
        label: t("Go to Skills Matrix", "Ke Matriks Keahlian"),
        group: navGroup,
        shortcut: "02",
        run: () => scrollToSection("#skills"),
      },
      {
        id: "nav-education",
        label: t("Go to Education", "Ke Pendidikan"),
        group: navGroup,
        shortcut: "03",
        run: () => scrollToSection("#education"),
      },
      {
        id: "nav-certificates",
        label: t("Go to Certificates", "Ke Sertifikat"),
        group: navGroup,
        shortcut: "04",
        run: () => scrollToSection("#certificates"),
      },
      {
        id: "nav-projects",
        label: t("Go to Projects", "Ke Proyek"),
        group: navGroup,
        shortcut: "05",
        run: () => scrollToSection("#projects"),
      },
      {
        id: "nav-contact",
        label: t("Go to Contact", "Ke Kontak"),
        group: navGroup,
        shortcut: "06",
        run: () => scrollToSection("#contact"),
      },
      {
        id: "nav-analytics",
        label: t("Go to Interactive Analytics Lab", "Ke Lab Analitik Interaktif"),
        group: navGroup,
        shortcut: "07",
        run: () => scrollToSection("#analytics"),
      },
      {
        id: "filter-ba",
        label: t("Filter: Business Analyst Projects", "Filter: Proyek Business Analyst"),
        group: filterGroup,
        run: () => {
          setActiveProjectFilter("business-analyst");
          unlockAchievement("analyst");
          scrollToSection("#projects");
        },
      },
      {
        id: "filter-sa",
        label: t("Filter: System Analyst Projects", "Filter: Proyek System Analyst"),
        group: filterGroup,
        run: () => {
          setActiveProjectFilter("system-analyst");
          unlockAchievement("analyst");
          scrollToSection("#projects");
        },
      },
      {
        id: "filter-dev",
        label: t("Filter: Software Developer Projects", "Filter: Proyek Software Developer"),
        group: filterGroup,
        run: () => {
          setActiveProjectFilter("software-developer");
          unlockAchievement("analyst");
          scrollToSection("#projects");
        },
      },
      {
        id: "filter-data",
        label: t("Filter: Data Analyst Projects", "Filter: Proyek Data Analyst"),
        group: filterGroup,
        run: () => {
          setActiveProjectFilter("data-analyst");
          unlockAchievement("analyst");
          scrollToSection("#projects");
        },
      },
      {
        id: "act-cv",
        label: t("Preview Curriculum Vitae (CV)", "Pratinjau Curriculum Vitae (CV)"),
        group: systemGroup,
        shortcut: "PDF",
        run: () => {
          setIsCommandOpen(false);
          unlockAchievement("connector");
          setIsCvOpen(true);
        },
      },
      {
        id: "act-email",
        label: t("Copy Email (helmyakrim@gmail.com)", "Salin Email (helmyakrim@gmail.com)"),
        group: systemGroup,
        run: () => {
          navigator.clipboard?.writeText("helmyakrim@gmail.com");
          unlockAchievement("connector");
          setIsCommandOpen(false);
        },
      },
      {
        id: "act-theme",
        label:
          theme === "dark"
            ? t("Switch to Light Theme", "Ganti ke Tema Terang")
            : t("Switch to Dark Theme", "Ganti ke Tema Gelap"),
        group: systemGroup,
        run: () => {
          toggleTheme();
          setIsCommandOpen(false);
        },
      },
      {
        id: "act-lang",
        label:
          language === "en"
            ? "Ganti Bahasa ke Indonesia (ID)"
            : "Switch Language to English (EN)",
        group: systemGroup,
        run: () => {
          toggleLanguage();
          setIsCommandOpen(false);
        },
      },
    ];
  }, [
    language,
    scrollToSection,
    setActiveProjectFilter,
    setIsCommandOpen,
    setIsCvOpen,
    t,
    theme,
    toggleLanguage,
    toggleTheme,
    unlockAchievement,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  const safeSelectedIndex = Math.min(
    selectedIndex,
    Math.max(0, filtered.length - 1),
  );

  useEffect(() => {
    if (!isCommandOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCommandOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length,
        );
      } else if (e.key === "Enter" && filtered[safeSelectedIndex]) {
        e.preventDefault();
        filtered[safeSelectedIndex].run();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, isCommandOpen, safeSelectedIndex, setIsCommandOpen]);

  return (
    <AnimatePresence>
      {isCommandOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t("Command Palette", "Palet Perintah")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setIsCommandOpen(false)}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--modal-bg)] shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4">
              <span className="font-mono text-sm text-[var(--accent-light)]">⌘</span>
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder={t(
                  "Type a command or search sections...",
                  "Ketik perintah atau cari bagian...",
                )}
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-dim)] focus:outline-none"
              />
              <kbd className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-dim)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--text-dim)]">
                  {t("No matching commands.", "Tidak ada perintah yang cocok.")}
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === safeSelectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--text)]"
                          : "text-[var(--text-muted)] hover:bg-[var(--surface-2)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-light)]">
                          {item.group}
                        </span>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      {item.shortcut && (
                        <kbd className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-dim)]">
                          {item.shortcut}
                        </kbd>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

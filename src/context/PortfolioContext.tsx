"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "id";
export type Theme = "dark" | "light";
export type ProjectFilter =
  | "all"
  | "business-analyst"
  | "system-analyst"
  | "software-developer"
  | "data-analyst";

export type AchievementId =
  | "explorer"
  | "analyst"
  | "commander"
  | "telemetry_master"
  | "connector";

export interface AchievementMeta {
  id: AchievementId;
  titleEn: string;
  titleId: string;
  descEn: string;
  descId: string;
  xp: number;
  icon: string;
}

export const ACHIEVEMENTS: Record<AchievementId, AchievementMeta> = {
  explorer: {
    id: "explorer",
    titleEn: "System Explorer",
    titleId: "Penjelajah Sistem",
    descEn: "Navigated deep into Helmy's portfolio architecture.",
    descId: "Menjelajahi arsitektur portofolio Helmy.",
    xp: 50,
    icon: "◈",
  },
  analyst: {
    id: "analyst",
    titleEn: "Case Study Inspector",
    titleId: "Inspektor Studi Kasus",
    descEn: "Inspected a project blueprint or case study.",
    descId: "Memeriksa studi kasus atau filter proyek.",
    xp: 75,
    icon: "❖",
  },
  commander: {
    id: "commander",
    titleEn: "Command Operator",
    titleId: "Operator Komando",
    descEn: "Opened the ⌘K quick command palette.",
    descId: "Membuka palet perintah cepat ⌘K.",
    xp: 75,
    icon: "⌘",
  },
  telemetry_master: {
    id: "telemetry_master",
    titleEn: "Telemetry Explorer",
    titleId: "Penjelajah Telemetri",
    descEn: "Explored the interactive Analytics & Telemetry Lab!",
    descId: "Menjelajahi Lab Analitik & Telemetri interaktif!",
    xp: 150,
    icon: "◈",
  },
  connector: {
    id: "connector",
    titleEn: "Direct Link",
    titleId: "Koneksi Langsung",
    descEn: "Copied contact email or previewed CV.",
    descId: "Menyalin email kontak atau membuka CV.",
    xp: 50,
    icon: "✦",
  },
};

interface ToastNotification {
  key: number;
  achievement: AchievementMeta;
}

interface PortfolioContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (en: string, id: string) => string;
  isCommandOpen: boolean;
  setIsCommandOpen: (open: boolean) => void;
  isCvOpen: boolean;
  setIsCvOpen: (open: boolean) => void;
  activeProjectFilter: ProjectFilter;
  setActiveProjectFilter: (filter: ProjectFilter) => void;
  unlockedAchievements: AchievementId[];
  unlockAchievement: (id: AchievementId) => void;
  totalXp: number;
  maxXp: number;
  activeToast: ToastNotification | null;
  dismissToast: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const TOTAL_MAX_XP = Object.values(ACHIEVEMENTS).reduce(
  (sum, item) => sum + item.xp,
  0,
);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [activeProjectFilter, setActiveProjectFilter] =
    useState<ProjectFilter>("all");
  const [unlockedAchievements, setUnlockedAchievements] = useState<
    AchievementId[]
  >([]);
  const [activeToast, setActiveToast] = useState<ToastNotification | null>(
    null,
  );

  // Sync saved preferences after mount cleanly
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const savedLang = window.localStorage.getItem("portfolio-language");
      const savedTheme = window.localStorage.getItem("portfolio-theme");
      const savedBadges = window.localStorage.getItem("portfolio-achievements");

      if (savedLang === "en" || savedLang === "id") {
        setLanguageState(savedLang);
      }
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      } else {
        document.documentElement.dataset.theme = "dark";
      }
      if (savedBadges) {
        try {
          const parsed = JSON.parse(savedBadges) as AchievementId[];
          if (Array.isArray(parsed)) {
            setUnlockedAchievements(
              parsed.filter((id) => id in ACHIEVEMENTS),
            );
          }
        } catch {
          // Ignore malformed local storage
        }
      }
      setIsHydrated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    document.documentElement.lang = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [isHydrated, language]);

  useEffect(() => {
    if (!isHydrated) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [isHydrated, theme]);

  const unlockAchievement = useCallback((id: AchievementId) => {
    setUnlockedAchievements((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(
          "portfolio-achievements",
          JSON.stringify(next),
        );
      } catch {
        // Ignore storage quota errors
      }
      setActiveToast({
        key: Date.now(),
        achievement: ACHIEVEMENTS[id],
      });
      return next;
    });
  }, []);

  // Auto-dismiss achievement toast
  useEffect(() => {
    if (!activeToast) return;
    const timer = window.setTimeout(() => {
      setActiveToast(null);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [activeToast]);

  // Global keyboard shortcut for Command Palette (Cmd+K / Ctrl+K)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen((prev) => {
          const next = !prev;
          if (next) unlockAchievement("commander");
          return next;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [unlockAchievement]);

  // Scroll explorer achievement
  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && scrolled / docHeight > 0.55) {
        unlockAchievement("explorer");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [unlockAchievement]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === "en" ? "id" : "en"));
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const t = useCallback(
    (en: string, id: string) => (language === "id" ? id : en),
    [language],
  );

  const totalXp = useMemo(
    () =>
      unlockedAchievements.reduce(
        (sum, id) => sum + (ACHIEVEMENTS[id]?.xp ?? 0),
        0,
      ),
    [unlockedAchievements],
  );

  const dismissToast = useCallback(() => setActiveToast(null), []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      theme,
      setTheme,
      toggleTheme,
      t,
      isCommandOpen,
      setIsCommandOpen,
      isCvOpen,
      setIsCvOpen,
      activeProjectFilter,
      setActiveProjectFilter,
      unlockedAchievements,
      unlockAchievement,
      totalXp,
      maxXp: TOTAL_MAX_XP,
      activeToast,
      dismissToast,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      theme,
      setTheme,
      toggleTheme,
      t,
      isCommandOpen,
      isCvOpen,
      activeProjectFilter,
      unlockedAchievements,
      unlockAchievement,
      totalXp,
      activeToast,
      dismissToast,
    ],
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}

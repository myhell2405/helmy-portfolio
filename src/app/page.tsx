import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import AnalyticsLab from "@/components/AnalyticsLab";
import LoadingScreen from "@/components/LoadingScreen";
import LanguageThemeControls from "@/components/LanguageThemeControls";
import CommandPalette from "@/components/CommandPalette";
import AchievementToast from "@/components/AchievementToast";
import VioletSandFluidBg from "@/components/VioletSandFluidBg";

export default function Home() {
  return (
    <>
      <VioletSandFluidBg />
      <main className="relative z-10 min-h-screen text-[var(--text)]">
        <LoadingScreen />
        <LanguageThemeControls />
        <CommandPalette />
        <AchievementToast />
        <Navbar />
        <Hero />
        <Skills />
        <Education />
        <Certificates />
        <Projects />
        <Contact />
        <AnalyticsLab />
      </main>
    </>
  );
}

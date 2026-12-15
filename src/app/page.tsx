import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CyberArena from "@/components/CyberArena";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import LoadingScreen from "@/components/LoadingScreen";
import LanguageThemeControls from "@/components/LanguageThemeControls";
import CommandPalette from "@/components/CommandPalette";
import AchievementToast from "@/components/AchievementToast";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <LoadingScreen />
      <LanguageThemeControls />
      <CommandPalette />
      <AchievementToast />
      <Navbar />
      <Hero />
      <CyberArena />
      <Skills />
      <Education />
      <Certificates />
      <Projects />
      <Contact />
    </main>
  );
}

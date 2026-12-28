import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import AnalyticsLab from "@/components/AnalyticsLab";
import LoadingScreen from "@/components/LoadingScreen";
import LanguageControls from "@/components/LanguageControls";
import CommandPalette from "@/components/CommandPalette";
import AchievementToast from "@/components/AchievementToast";
import FullPageImageBackground from "@/components/FullPageImageBackground";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollUp from "@/components/ScrollUp";
import { SectionTransition } from "@/components/ui/MotionPrimitives";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen">
      <FullPageImageBackground />
      <ScrollProgress />
      <CustomCursor />
      <ScrollUp />
      <main className="relative z-10 min-h-screen text-[var(--text)]">
        <LoadingScreen />
        <LanguageControls />
        <CommandPalette />
        <AchievementToast />
        <Navbar />
        <Hero />
        <SectionTransition>
          <Skills />
        </SectionTransition>
        <SectionTransition>
          <Education />
        </SectionTransition>
        <SectionTransition>
          <Certificates />
        </SectionTransition>
        <SectionTransition>
          <Projects />
        </SectionTransition>
        <SectionTransition>
          <Contact />
        </SectionTransition>
        <SectionTransition>
          <AnalyticsLab />
        </SectionTransition>
      </main>
    </div>
  );
}

import { Background } from "@/components/site/background";
import { CursorSpotlight } from "@/components/site/cursor-spotlight";
import { Footer } from "@/components/site/footer";
import { Navigation } from "@/components/site/navigation";
import { ContactSection } from "@/features/contact/contact-section";
import { ExperienceSection } from "@/features/experience/experience-section";
import { HeroSection } from "@/features/hero/hero-section";
import { ProjectsSection } from "@/features/projects/projects-section";
import { SkillsSection } from "@/features/skills/skills-section";

/**
 * Server Component. Only Navigation, CursorSpotlight, Reveal and the copy
 * button carry "use client" — everything else renders on the server and ships
 * no JavaScript.
 */
export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface-3 focus:px-4 focus:py-2 focus:text-sm focus:text-text-1"
      >
        Skip to content
      </a>

      <Background />
      <CursorSpotlight />
      <Navigation />

      <main id="main">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

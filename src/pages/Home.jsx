import { Navbar } from "@/Components/NavBar";
import { HeroSection } from "@/Components/HeroSection";
import { ProjectsSection } from "@/Components/ProjectsSection";
import { AboutSection } from "@/Components/AboutSection";
import { ContactSection } from "@/Components/ContactSection";
import { Footer } from "@/Components/Footer";

export const Home = () => (
  <>
    <a
      href="#main"
      className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-canvas transition-transform focus:translate-y-0"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

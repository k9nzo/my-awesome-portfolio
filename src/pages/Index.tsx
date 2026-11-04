import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import PortfolioVisit from "@/components/PortfolioVisit";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Dot grid pattern */}
      <div
        className="portfolio-grid fixed inset-0 pointer-events-none opacity-[0.03]"
      />

      <Navbar />
      <PortfolioVisit />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

export default Index;

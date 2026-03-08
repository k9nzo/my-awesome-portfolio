import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Dot grid pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(220 20% 10%) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Large gradient blobs */}
      <div className="fixed top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/[0.05] blur-[100px] pointer-events-none" />
      <div className="fixed top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-[80px] pointer-events-none" />

      {/* Geometric accents */}
      <div className="fixed top-[15%] left-[8%] w-20 h-20 border border-border/30 rounded-full pointer-events-none" />
      <div className="fixed top-[60%] right-[12%] w-32 h-32 border border-primary/10 rounded-full pointer-events-none" />
      <div className="fixed bottom-[25%] left-[20%] w-2 h-2 bg-primary/20 rounded-full pointer-events-none" />
      <div className="fixed top-[35%] right-[25%] w-3 h-3 bg-primary/15 rounded-full pointer-events-none" />
      <div className="fixed bottom-[50%] right-[8%] w-16 h-16 border border-border/20 rotate-45 pointer-events-none" />

      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

export default Index;

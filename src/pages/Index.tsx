import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const Background3D = lazy(() => import("@/components/Background3D"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>
      {/* Dot grid pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(220 20% 10%) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Animated gradient blobs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        className="fixed top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none will-change-transform"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
        className="fixed bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/[0.05] blur-[100px] pointer-events-none will-change-transform"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="fixed top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-[80px] pointer-events-none will-change-transform"
      />

      {/* Geometric accents with subtle animation */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        className="fixed top-[15%] left-[8%] w-20 h-20 border border-border/20 rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="fixed top-[60%] right-[12%] w-32 h-32 border border-primary/10 rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="fixed bottom-[50%] right-[8%] w-16 h-16 border border-border/15 rotate-45 pointer-events-none"
      />

      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

export default Index;

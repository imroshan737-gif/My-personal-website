import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Background3D } from "@/components/Background3D";

export type ActiveSection = "home" | "about" | "projects" | "activities" | "contact";

const Index = () => {
  const [activeSection, setActiveSection] = useState<ActiveSection>("home");

  const renderSection = () => {
    const variants = {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
    };

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {activeSection === "home" && <HeroSection onNavigate={setActiveSection} />}
          {activeSection === "about" && <AboutSection />}
          {activeSection === "projects" && <ProjectsSection />}
          {activeSection === "activities" && <ActivitiesSection />}
          {activeSection === "contact" && <ContactSection />}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* 3D Background */}
      <Background3D />
      
      {/* Gradient overlays for depth */}
      <div className="fixed inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-background/25 via-transparent to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/10 via-transparent to-background/20" />
      </div>

      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="relative z-10 pt-20">
        {renderSection()}
      </main>
      {activeSection !== "home" && <Footer onNavigate={setActiveSection} />}
    </div>
  );
};

export default Index;

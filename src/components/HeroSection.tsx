import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActiveSection } from "@/pages/Index";
import { MotivationalQuote } from "@/components/MotivationalQuote";

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

export const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Main content */}
      <div className="relative z-10 section-container text-center">
        {/* Pre-headline badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-muted-foreground">
            Welcome to my portfolio
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="block text-foreground">Hi, I'm</span>
          <span className="block gradient-text text-glow mt-2">
            Roshan Gowda J
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed"
        >
          Aspiring <span className="text-primary font-medium">Software Engineer</span> passionate about 
          building innovative solutions, solving complex problems, and creating impactful technology 
          for the future.
        </motion.p>

        {/* Motivational Quote with 3D Icon */}
        <MotivationalQuote />

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          <Button
            onClick={() => onNavigate("projects")}
            className="px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow transition-all duration-300 hover:scale-105"
          >
            View My Work
          </Button>
          <Button
            onClick={() => onNavigate("contact")}
            variant="outline"
            className="px-8 py-6 text-lg font-semibold border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
          >
            Get In Touch
          </Button>
        </motion.div>

        {/* Explore prompt */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 text-sm text-muted-foreground"
        >
          Click the navigation above to explore
        </motion.p>
      </div>
    </section>
  );
};

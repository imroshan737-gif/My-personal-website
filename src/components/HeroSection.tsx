import { motion } from "framer-motion";
import { Sparkles, Code, Cpu, Rocket, Users, Award, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActiveSection } from "@/pages/Index";
import { MotivationalQuote } from "@/components/MotivationalQuote";

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

const highlights = [
  { icon: Code, label: "Full-Stack Development" },
  { icon: Cpu, label: "Machine Learning" },
  { icon: Rocket, label: "Innovation" },
  { icon: Users, label: "Leadership" },
];

const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "3+", label: "Years Coding" },
  { value: "NCC", label: "Cadet Corps" },
  { value: "IIC", label: "Innovation Council" },
];

export const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Main content */}
      <div className="relative z-10 section-container text-center">
        
        {/* Motivational Quote - First thing user sees */}
        <MotivationalQuote />

        {/* Pre-headline badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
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
          transition={{ duration: 0.8, delay: 1.0 }}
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
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Aspiring <span className="text-primary font-medium">Software Engineer</span> passionate about 
          building innovative solutions, solving complex problems, and creating impactful technology 
          for the future.
        </motion.p>

        {/* Skill Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1.5 + index * 0.1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/10 hover:border-primary/30 transition-colors"
            >
              <item.icon className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 max-w-2xl mx-auto mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.7 + index * 0.1 }}
              className="text-center p-4 rounded-xl glass border border-border/50"
            >
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={() => onNavigate("projects")}
            className="px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow transition-all duration-300 hover:scale-105"
          >
            View My Work
          </Button>
          <Button
            onClick={() => onNavigate("about")}
            variant="outline"
            className="px-8 py-6 text-lg font-semibold border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
          >
            Learn About Me
          </Button>
          <Button
            onClick={() => onNavigate("contact")}
            variant="ghost"
            className="px-8 py-6 text-lg font-semibold text-muted-foreground hover:text-primary transition-all duration-300"
          >
            Get In Touch
          </Button>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <button 
            onClick={() => onNavigate("projects")}
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <Rocket className="w-4 h-4" />
            Projects
          </button>
          <button 
            onClick={() => onNavigate("activities")}
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <Award className="w-4 h-4" />
            Activities
          </button>
          <button 
            onClick={() => onNavigate("about")}
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            About
          </button>
        </motion.div>

        {/* Explore prompt */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="mt-8 text-xs text-muted-foreground/60"
        >
          Click the navigation above to explore more
        </motion.p>
      </div>
    </section>
  );
};

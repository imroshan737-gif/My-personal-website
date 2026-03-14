import { motion } from "framer-motion";
import { Rocket, Award, BookOpen, MapPin, GraduationCap, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActiveSection } from "@/pages/Index";
import { MotivationalQuote } from "@/components/MotivationalQuote";
import heroCollage from "@/assets/hero-collage-new.png";

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

const stats = [
  { value: "3+", label: "Years Coding" },
  { value: "NCC", label: "Cadet Corps" },
  { value: "IIC", label: "Innovation Council" },
  { value: "Runner", label: "5K • Sub-30" }
];

export const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-8 sm:py-12">
      <div className="relative z-10 section-container">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:gap-12 items-stretch">
          
          {/* Left side */}
          <div className="text-left flex flex-col justify-center">
            <MotivationalQuote />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4"
            >
              <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full glass border border-border/50">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
                <span className="text-xs sm:text-sm text-muted-foreground">Bengaluru, India</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full glass border border-border/50">
                <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
                <span className="text-xs sm:text-sm text-muted-foreground">BMSIT&M '25</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-xs sm:text-base sm:text-lg text-foreground max-w-xl mb-4 sm:mb-8 leading-relaxed"
            >
              CSE Undergrad at BMSIT&M | Member @ Innovation Council (IIC) BMSIT | Exploring Innovation and Startups | NCC
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4"
            >
              <Button
                onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("projects"); }}
                className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow transition-all duration-300 hover:scale-105"
              >
                See What I'm Building
              </Button>

              <Button
                onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("about"); }}
                variant="outline"
                className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                Know More About Me
              </Button>
            </motion.div>
          </div>

          {/* Right side - Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex items-start justify-center overflow-hidden"
          >
            <img
              src={heroCollage}
              alt="Roshan Gowda - Journey Collage"
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl object-contain mix-blend-lighten"
              style={{ filter: "drop-shadow(0 0 20px rgba(220, 183, 3, 0.15))", background: "transparent" }}
            />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
              className="text-center p-4 rounded-xl glass border border-border/50"
            >
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Currently working on */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <div className="glass rounded-2xl border border-border/50 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">My Activities</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-base font-medium text-foreground">IIC Member</p>
                  <p className="text-sm text-muted-foreground">Hosting events & gaining exposure to the professional world</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-base font-medium text-foreground">NCC Training</p>
                  <p className="text-sm text-muted-foreground">Discipline, leadership & camp experiences</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Rocket className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-base font-medium text-foreground">Consistent Runner</p>
                  <p className="text-sm text-muted-foreground">Running daily to build discipline, endurance & mental clarity</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-6"
        >
          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("projects"); }}
            className="flex items-center gap-2.5 px-6 py-3 text-base font-medium text-foreground rounded-xl border border-border/60 glass hover:border-primary hover:shadow-[0_0_18px_rgba(255,183,3,0.2)] hover:text-primary transition-all duration-300"
          >
            <Rocket className="w-4.5 h-4.5" />
            Projects
          </button>
          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("activities"); }}
            className="flex items-center gap-2.5 px-6 py-3 text-base font-medium text-foreground rounded-xl border border-border/60 glass hover:border-primary hover:shadow-[0_0_18px_rgba(255,183,3,0.2)] hover:text-primary transition-all duration-300"
          >
            <Award className="w-4.5 h-4.5" />
            Activities
          </button>
          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("about"); }}
            className="flex items-center gap-2.5 px-6 py-3 text-base font-medium text-foreground rounded-xl border border-border/60 glass hover:border-primary hover:shadow-[0_0_18px_rgba(255,183,3,0.2)] hover:text-primary transition-all duration-300"
          >
            <BookOpen className="w-4.5 h-4.5" />
            About
          </button>
        </motion.div>
      </div>
    </section>
  );
};

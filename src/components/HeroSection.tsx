import { motion } from "framer-motion";
import { Rocket, Award, BookOpen } from "lucide-react";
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
      {/* Main content - Two column layout */}
      <div className="relative z-10 section-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* Left side - Quote and content, vertically centered to match collage */}
          <div className="text-left order-2 lg:order-1 flex flex-col justify-center">
            {/* Motivational Quote */}
            <MotivationalQuote />

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed text-center font-extrabold"
            >
              CSE Undergrad at <span className="text-primary font-medium">BMSIT&M</span> | Member @ Innovation Council (IIC) BMSIT | Exploring Innovation and Startups | NCC
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("projects"); }}
                className="px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow transition-all duration-300 hover:scale-105"
              >
                See what I'm building
              </Button>

              <Button
                onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("about"); }}
                variant="outline"
                className="px-8 py-6 text-lg font-semibold border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                Step Into My Story
              </Button>
            </motion.div>
          </div>

          {/* Right side - Collage Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
className="order-1 lg:order-2 flex items-start justify-center overflow-hidden"
          >
            <img
              src={heroCollage}
              alt="Roshan Gowda - Journey Collage"
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl mix-blend-lighten object-contain"
              style={{ filter: "drop-shadow(0 0 20px rgba(220, 183, 3, 0.15))" }}
            />
          </motion.div>
        </div>

        {/* Bottom section - Stats */}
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

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("projects"); }}
            className="flex items-center gap-2 hover:text-primary transition-colors text-base text-foreground"
          >
            <Rocket className="w-4 h-4" />
            Projects
          </button>

          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("activities"); }}
            className="flex items-center gap-2 hover:text-primary transition-colors text-base text-foreground"
          >
            <Award className="w-4 h-4" />
            Activities
          </button>

          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); onNavigate("about"); }}
            className="flex items-center gap-2 hover:text-primary transition-colors text-base text-foreground"
          >
            <BookOpen className="w-4 h-4" />
            About
          </button>
        </motion.div>
      </div>
    </section>
  );
};

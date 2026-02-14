import { motion } from "framer-motion";
import { Rocket, Award, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotivationalQuote } from "@/components/MotivationalQuote";

/* 
  Local fallback type to avoid build errors 
  if ActiveSection import path changes
*/
export type ActiveSection =
  | "home"
  | "about"
  | "projects"
  | "activities"
  | "contact";

/* 
  Use public folder path to avoid Vite alias errors
  Put hero-collage.png inside /public
*/
const heroCollage = "/hero-collage.png";

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

const stats = [
  { value: "3+", label: "Years Coding" },
  { value: "NCC", label: "Cadet Corps" },
  { value: "IIC", label: "Innovation Council" },
];

export const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-12 sm:py-20">
      
      {/* ===== Subtle cinematic background glow ===== */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 30% 40%, rgba(255,183,3,0.15), transparent 60%), radial-gradient(circle at 70% 60%, rgba(59,130,246,0.12), transparent 65%)",
          }}
        />

        {/* Subtle jet-like light sweep */}
        <motion.div
          initial={{ x: "-20%", opacity: 0 }}
          animate={{ x: "120%", opacity: [0, 0.15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 w-[40vw] h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-sm"
        />
      </div>

      {/* ===== Main content ===== */}
      <div className="relative z-10 section-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* ===== Left side ===== */}
          <div className="text-left order-2 lg:order-1">

            {/* Motivational Quote */}
            <MotivationalQuote />

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed text-center font-semibold tracking-wide"
            >
              Engineering student. NCC cadet. Building with purpose at{" "}
              <span className="text-primary font-semibold">BMSIT&amp;M</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                onClick={() => onNavigate("projects")}
                className="px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105"
              >
                See what I'm building
              </Button>

              <Button
                onClick={() => onNavigate("about")}
                variant="outline"
                className="px-8 py-6 text-lg font-semibold border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                Step Into My Story
              </Button>
            </motion.div>
          </div>

          {/* ===== Right side image ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <motion.img
              src={heroCollage}
              alt="Roshan Gowda - Journey Collage"
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl mix-blend-lighten"
              style={{ filter: "drop-shadow(0 0 25px rgba(255, 183, 3, 0.18))" }}

              /* Floating animation */
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}

              /* Premium hover interaction */
              whileHover={{ scale: 1.03, rotate: 0.3 }}
              whileTap={{ scale: 0.98 }}
            />
          </motion.div>
        </div>

        {/* ===== Stats ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto"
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

        {/* ===== Quick Links ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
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
      </div>
    </section>
  );
};

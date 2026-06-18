import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Award, BookOpen, MapPin, GraduationCap, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActiveSection } from "@/pages/Index";
import { MotivationalQuote } from "@/components/MotivationalQuote";
import { ImageGalleryModal } from "@/components/ImageGalleryModal";
import heroCollage from "@/assets/hero-collage-new.png";
import run1 from "@/assets/running/run-1.png.asset.json";
import run2 from "@/assets/running/run-2.png.asset.json";
import run3 from "@/assets/running/run-3.png.asset.json";

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

const runnerGallery = [run1.url, run2.url, run3.url];

const stats = [
  { value: "3+", label: "Years Coding" },
  { value: "NCC", label: "Cadet Corps" },
  { value: "IIC", label: "Innovation Council" },
  { value: "Runner", label: "5K • Sub-20", gallery: runnerGallery },
];


export const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  const [galleryImages, setGalleryImages] = useState<string[] | null>(null);

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-8 sm:py-12">
      <div className="relative z-10 section-container">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:gap-12 items-stretch">
          
          {/* Left side */}
          <div className="text-left order-1 flex flex-col justify-center">
            <MotivationalQuote />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border/50">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span className="text-sm text-muted-foreground">Bengaluru, India</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border/50">
                <GraduationCap className="w-3.5 h-3.5 text-primary" />
                <span className="text-sm text-muted-foreground">BMSIT&M '25</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-base sm:text-lg text-foreground max-w-xl mb-8 leading-relaxed"
            >
              CSE Undergrad at BMSIT&M | Member @ Innovation Council (IIC) BMSIT&M | Exploring Innovation and Startups | NCC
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
                className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow transition-all duration-300 hover:scale-105"
              >
                See What I am Building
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
            className="order-2 flex items-start justify-center overflow-hidden"
          >
            <img
              src={heroCollage}
              alt="Roshan Gowda - Journey Collage"
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl mix-blend-lighten object-contain"
            />
          </motion.div>
        </div>

        {/* My Activities box with stat boxes inside */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <div className="glass rounded-2xl border border-border/50 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">My Activities</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const clickable = !!stat.gallery;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
                    onClick={clickable ? () => setGalleryImages(stat.gallery!) : undefined}
                    className={`text-center p-4 rounded-xl glass border border-border/50 transition-all ${
                      clickable ? "cursor-pointer hover:border-primary hover:shadow-[0_0_18px_rgba(255,183,3,0.25)]" : ""
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}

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

      <AnimatePresence>
        {galleryImages && (
          <ImageGalleryModal
            images={galleryImages}
            onClose={() => setGalleryImages(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};


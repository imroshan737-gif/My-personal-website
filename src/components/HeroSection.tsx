import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, GraduationCap, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActiveSection } from "@/pages/Index";
import { MotivationalQuote } from "@/components/MotivationalQuote";
import { ImageGalleryModal } from "@/components/ImageGalleryModal";
import heroCollage from "@/assets/hero-collage-new.png";
import run1 from "@/assets/running/run-1.png";
import run2 from "@/assets/running/run-2.png";
import run3 from "@/assets/running/run-3.png";
import run4 from "@/assets/running/run-4.png";
import run5 from "@/assets/running/run-5.png";
import ncc1 from "@/assets/ncc-local/ncc-1.png";
import ncc2 from "@/assets/ncc-local/ncc-2.png";
import ncc3 from "@/assets/ncc-local/ncc-3.png";
import ncc4 from "@/assets/ncc-local/ncc-4.png";
import ncc5 from "@/assets/ncc-local/ncc-5.png";
import ncc6 from "@/assets/ncc-local/ncc-6.png";
import iic1 from "@/assets/iic-local/iic-1.png";
import iic2 from "@/assets/iic-local/iic-2.png";
import iic3 from "@/assets/iic-local/iic-3.png";
import iic4 from "@/assets/iic-local/iic-4.png";
import iic5 from "@/assets/iic-local/iic-5.mp4";

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
}

const runnerGallery = [run1, run2, run5, run3, run4];
const nccGallery = [ncc1, ncc2, ncc3, ncc4, ncc5, ncc6];
const iicGallery = [iic1, iic2, iic3, iic4, iic5];

const stats = [
  { value: "3+", label: "Years Coding" },
  { value: "NCC", label: "Cadet Corps", gallery: nccGallery },
  { value: "IIC", label: "Innovation Council", gallery: iicGallery },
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
              className="text-sm sm:text-lg text-foreground/90 max-w-xl mb-8 leading-relaxed"
            >
              CSE Undergrad at BMSIT&M | General Manager @ Innovation Council (IIC) BMSIT&M | Exploring Innovation and Startups | NCC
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
                className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-300"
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
                    className={`text-center p-4 rounded-xl bg-card/80 border transition-all ${
                      clickable
                        ? "cursor-pointer border-primary/35 hover:border-primary hover:shadow-[0_0_18px_rgba(255,183,3,0.25)]"
                        : "border-border/50"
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


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flag, Lightbulb, Zap, Plane, X, ChevronLeft, ChevronRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

import paradeCover from "@/assets/activities/parade-cover.jpeg";
import parade1 from "@/assets/activities/parade-1.jpeg";
import parade2 from "@/assets/activities/parade-2.jpeg";
import parade3 from "@/assets/activities/parade-3.jpeg";
import parade5 from "@/assets/activities/parade-5.jpeg";

import iicCover from "@/assets/activities/iic-cover.jpeg";
import iic1 from "@/assets/activities/iic-1.jpeg";
import iic2 from "@/assets/activities/iic-2.jpeg";

import overclockCover from "@/assets/activities/overclock-cover.jpeg";

import afsbCover from "@/assets/activities/afsb-cover.jpeg";
import afsb1 from "@/assets/activities/afsb-1.jpeg";
import afsb2 from "@/assets/activities/afsb-2.jpeg";
import afsb3 from "@/assets/activities/afsb-3.jpeg";

interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  date_text: string;
  icon: LucideIcon;
  coverImage: string;
  galleryImages: string[];
}

const activities: Activity[] = [
  {
    id: "1",
    title: "Republic Day Parade 2026",
    description: "Proudly represented the NCC contingent in the Republic Day Parade, showcasing discipline, patriotism, and the spirit of service to the nation.",
    category: "ncc",
    date_text: "2026",
    icon: Flag,
    coverImage: paradeCover,
    galleryImages: [parade1, parade2, parade3, paradeCover, parade5],
  },
  {
    id: "2",
    title: "IIC Regional Level Meet 2025",
    description: "Participated in the Institution's Innovation Council Regional Level Meet, representing BMSIT&M and engaging with innovators and mentors from across the region.",
    category: "innovation",
    date_text: "2025",
    icon: Lightbulb,
    coverImage: iicCover,
    galleryImages: [iic1, iic2, iicCover],
  },
  {
    id: "3",
    title: "OVERCLOCK Workshop & Vibeathon",
    description: "Part of the team behind OVERCLOCK — an innovation-driven workshop and vibeathon organized by the IIC, bringing together creative minds for hands-on building.",
    category: "event",
    date_text: "2025",
    icon: Zap,
    coverImage: overclockCover,
    galleryImages: [],
  },
  {
    id: "4",
    title: "Air Force Selection Board Interview",
    description: "Appeared for the Air Force Selection Board (AFSB) interview — a rigorous multi-day assessment testing leadership, teamwork, and officer-like qualities for the Indian Air Force.",
    category: "military",
    date_text: "2025",
    icon: Plane,
    coverImage: afsbCover,
    galleryImages: [afsbCover, afsb1, afsb2, afsb3],
  },
];

const categoryColors: Record<string, string> = {
  ncc: "from-yellow-500/20 to-orange-500/20 border-yellow-500/30",
  innovation: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
  event: "from-green-500/20 to-emerald-500/20 border-green-500/30",
  military: "from-sky-500/20 to-blue-500/20 border-sky-500/30",
};

const ImageGalleryModal = ({
  images,
  initialIndex,
  onClose,
}: {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      <div
        className="relative w-full max-w-4xl max-h-[85vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            onClick={goPrev}
            className="absolute left-2 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        )}

        <motion.img
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-full max-h-[80vh] rounded-xl object-contain"
        />

        {images.length > 1 && (
          <button
            onClick={goNext}
            className="absolute right-2 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-6 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                idx === currentIndex ? "bg-primary" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

const ActivityCard = ({ activity, index }: { activity: Activity; index: number }) => {
  const [showGallery, setShowGallery] = useState(false);
  const colorClass = categoryColors[activity.category] || categoryColors.ncc;
  const Icon = activity.icon;
  const hasGallery = activity.galleryImages.length > 0;

  const handleClick = () => {
    if (hasGallery) {
      setShowGallery(true);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        className={`glass rounded-2xl overflow-hidden hover-lift border ${colorClass.split(" ")[2]} ${
          hasGallery ? "cursor-pointer" : ""
        }`}
        onClick={handleClick}
      >
        {/* Cover Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={activity.coverImage}
            alt={activity.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/20 backdrop-blur-sm border border-primary/20">
              <Icon className="w-4 h-4 text-primary" />
            </div>
            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/20 backdrop-blur-sm text-primary border border-primary/20">
              {activity.date_text}
            </span>
          </div>
          {hasGallery && (
            <div className="absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full bg-white/10 backdrop-blur-sm text-white/80 border border-white/10">
              {activity.galleryImages.length} photos
            </div>
          )}
        </div>

        {/* Content */}
        <div className={`p-5 bg-gradient-to-br ${colorClass.split(" ").slice(0, 2).join(" ")}`}>
          <h3 className="text-lg font-semibold mb-2">{activity.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {activity.description}
          </p>
          {hasGallery && (
            <p className="text-primary text-xs mt-3 font-medium">Click to view photos →</p>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {showGallery && hasGallery && (
          <ImageGalleryModal
            images={activity.galleryImages}
            initialIndex={0}
            onClose={() => setShowGallery(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export const ActivitiesSection = () => {
  return (
    <section className="min-h-screen py-32 relative overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Achievements & <span className="gradient-text">Activities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Highlights from my journey — NCC, innovation, workshops, and more
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {activities.map((activity, index) => (
            <ActivityCard key={activity.id} activity={activity} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

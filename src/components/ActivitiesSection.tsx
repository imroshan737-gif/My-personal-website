import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flag, Lightbulb, Zap, Plane, X, ChevronLeft, ChevronRight, Brain, Shield, Megaphone, Mountain, HeartPulse, Flame, Shirt, TreePine } from "lucide-react";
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

import iiscA from "@/assets/activities/iisc-a.jpeg";
import iiscB from "@/assets/activities/iisc-b.jpeg";
import iiscCover from "@/assets/activities/iisc-cover.jpeg";
import iiscD from "@/assets/activities/iisc-d.jpeg";

import nccday22 from "@/assets/activities/nccday-22.png";
import nccdayCover from "@/assets/activities/nccday-cover.png";
import nccday24 from "@/assets/activities/nccday-24.png";

import anveshana1 from "@/assets/activities/anveshana-1.jpeg";
import anveshana2 from "@/assets/activities/anveshana-2.jpeg";
import anveshana3 from "@/assets/activities/anveshana-3.jpeg";
import anveshana4 from "@/assets/activities/anveshana-4.jpeg";

import trek1 from "@/assets/activities/trek-1.jpeg";
import trek2 from "@/assets/activities/trek-2.jpeg";
import trekCover from "@/assets/activities/trek-cover.jpeg";

import polio1 from "@/assets/activities/polio-1.jpeg";
import polio2 from "@/assets/activities/polio-2.jpeg";
import polioCover from "@/assets/activities/polio-cover.jpeg";

import candleMarchCover from "@/assets/activities/candle-march-cover.jpeg";
import candleMarch2 from "@/assets/activities/candle-march-2.jpeg";
import candleMarch3 from "@/assets/activities/candle-march-3.jpeg";

import winterDrive1 from "@/assets/activities/winter-drive-1.jpeg";
import winterDrive2 from "@/assets/activities/winter-drive-2.jpeg";
import winterDrive3 from "@/assets/activities/winter-drive-3.jpeg";
import winterDrive4 from "@/assets/activities/winter-drive-4.jpeg";

import walkLake1 from "@/assets/activities/walk-lake-1.jpeg";
import walkLake2 from "@/assets/activities/walk-lake-2.jpeg";

import sheroCover from "@/assets/activities/shero-cover.png";
import shero1 from "@/assets/activities/shero-1.png";
import shero3 from "@/assets/activities/shero-3.png";
import shero4 from "@/assets/activities/shero-4.png";
import shero5 from "@/assets/activities/shero-5.png";
import sheroStrava from "@/assets/activities/shero-strava.jpeg";

import anveshanaFinale1 from "@/assets/activities/anveshana-finale-1.jpg";
import anveshanaFinale2 from "@/assets/activities/anveshana-finale-2.jpg";
import anveshanaFinale3 from "@/assets/activities/anveshana-finale-3.jpg";
import anveshanaFinale4 from "@/assets/activities/anveshana-finale-4.jpg";
import anveshanaFinale5 from "@/assets/activities/anveshana-finale-5.jpg";

import plantation1 from "@/assets/activities-local/plantation-1.png";
import plantation2 from "@/assets/activities-local/plantation-2.png";
import plantation3 from "@/assets/activities-local/plantation-3.png";

import ibc1 from "@/assets/activities-local/ibc-1.png";
import ibc2 from "@/assets/activities-local/ibc-2.png";
import ibc3 from "@/assets/activities-local/ibc-3.png";
import preIbcOt1 from "@/assets/activities-local/pre-ibc-ot-1.png";

import independence1 from "@/assets/activities-local/independence-1.jpg";
import independence2 from "@/assets/activities-local/independence-2.jpg";
import independence3 from "@/assets/activities-local/independence-3.jpg";
import independence4 from "@/assets/activities-local/independence-4.jpg";
import independence5 from "@/assets/activities-local/independence-5.jpg";
import independence6 from "@/assets/activities-local/independence-6.jpg";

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
    id: "independence-day-2026",
    title: "INDEPENDENCE DAY PARADE 2026",
    description: "After two weeks of relentless practice — early morning drills, precise formations, and countless repetitions — the Independence Day parade turned out spectacular. Marching with the contingent on that day made every hour of preparation worth it.",
    category: "ncc",
    date_text: "2026",
    icon: Flag,
    coverImage: independence6,
    galleryImages: [independence1, independence2, independence3, independence4, independence5, independence6],
  },
  {
    id: "anveshana-finale",
    title: "ANVESHANA 3.0 Grand Finale",
    description: "The grand finale of ANVESHANA 3.0 — a national-level prototype competition where students from across the country came to showcase their innovations. The event was a massive success, bringing together brilliant minds and groundbreaking ideas.",
    category: "innovation",
    date_text: "2026",
    icon: Lightbulb,
    coverImage: anveshanaFinale1,
    galleryImages: [anveshanaFinale1, anveshanaFinale2, anveshanaFinale3, anveshanaFinale4, anveshanaFinale5],
  },
  {
    id: "ibc-training",
    title: "Pre IBC-RDC Training Camp",
    description: "A rigorous training camp conducted by the 7 KAR Battalion at Brindavan Group of Institutions, held from 29th June to 7th July, to prepare cadets for the upcoming IBC camp while strengthening discipline, teamwork, and endurance under demanding training conditions.",
    category: "ncc",
    date_text: "Jun–Jul 2025",
    icon: Shield,
    coverImage: ibc1,
    galleryImages: [ibc1, ibc2, ibc3],
  },
  {
    id: "plantation-drive",
    title: "Bengaluru's Largest Plantation Drive",
    description: "Took part in Bengaluru's largest plantation drive — a movement to contribute towards creating a greener and healthier city. As part of the 15 Lakh Native Saplings campaign, we visited the planting site and planted many kinds of native saplings, working together for a greener legacy.",
    category: "ncc",
    date_text: "2025",
    icon: TreePine,
    coverImage: plantation2,
    galleryImages: [plantation1, plantation2, plantation3],
  },
  {
    id: "pre-ibc-ot",
    title: "Pre-IBC OT",
    description: "The Pre-IBC Obstacle Training at New Horizon School, Hoskote, was exhausting, but that was exactly what made it meaningful. Every obstacle tested our strength, patience, and determination. It pushed us beyond our limits and taught us to keep moving forward, even when giving up felt easier.",
    category: "ncc",
    date_text: "2025",
    icon: Shield,
    coverImage: preIbcOt1,
    galleryImages: [preIbcOt1],
  },
  {
    id: "shero-run",
    title: "SHEro RUN 2026",
    description: "Ran 5KM on Women's Day in the SHEro Run organized by Rotaract Club of BMSIT — a run for a cause, where the funds raised will support sustainable menstrual hygiene product for rural women and government school girls.",
    category: "event",
    date_text: "2026",
    icon: HeartPulse,
    coverImage: sheroCover,
    galleryImages: [shero1, sheroCover, shero3, shero4, shero5, sheroStrava],
  },
  {
    id: "anveshana",
    title: "ANVESHANA 3.0 Event Marketing",
    description: "Led the marketing campaign for ANVESHANA 3.0 — a national-level prototype competition. Visited multiple colleges across the region to promote the event and build participation.",
    category: "innovation",
    date_text: "2026",
    icon: Megaphone,
    coverImage: anveshana1,
    galleryImages: [anveshana1, anveshana2, anveshana3, anveshana4],
  },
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
    galleryImages: [overclockCover],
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
  {
    id: "5",
    title: "AI & Data Science Workshop at IISc",
    description: "Attended an immersive AI & Data Science workshop at the prestigious Indian Institute of Science (IISc), exploring cutting-edge research and hands-on sessions.",
    category: "workshop",
    date_text: "2025",
    icon: Brain,
    coverImage: iiscCover,
    galleryImages: [iiscA, iiscB, iiscCover, iiscD],
  },
  {
    id: "6",
    title: "NCC Day",
    description: "Celebrated NCC Day with fellow cadets, commemorating the spirit of unity, discipline, and national service through various activities and formations.",
    category: "ncc",
    date_text: "2025",
    icon: Shield,
    coverImage: nccdayCover,
    galleryImages: [nccday22, nccdayCover, nccday24],
  },
  {
    id: "trek",
    title: "Kaiwara Trek",
    description: "Went on an adventurous trek to Kaiwara with NCC seniors — bonding through nature, building camaraderie, and pushing physical limits together.",
    category: "ncc",
    date_text: "2025",
    icon: Mountain,
    coverImage: trekCover,
    galleryImages: [trekCover, trek1, trek2],
  },
  {
    id: "polio",
    title: "National Pulse Polio Drive 2025",
    description: "Participated in the National Pulse Polio Drive as an NCC cadet, contributing to the nationwide immunization campaign to eradicate polio from India.",
    category: "ncc",
    date_text: "2025",
    icon: HeartPulse,
    coverImage: polioCover,
    galleryImages: [polioCover, polio1, polio2],
  },
  {
    id: "candle-march",
    title: "26/11 Candle Light March",
    description: "Commemorated the martyrs of the 26/11 Mumbai attacks through a solemn candle light march, honoring the brave souls who sacrificed their lives for the nation.",
    category: "ncc",
    date_text: "2025",
    icon: Flame,
    coverImage: candleMarchCover,
    galleryImages: [candleMarchCover, candleMarch2, candleMarch3],
  },
  {
    id: "winter-drive",
    title: "Winter Cloth Collection Drive",
    description: "Collected winter clothes and donated them to those in need — a community service initiative conducted jointly by NCC and Rotaract Club of BMSIT.",
    category: "ncc",
    date_text: "2025",
    icon: Shirt,
    coverImage: winterDrive2,
    galleryImages: [winterDrive1, winterDrive2, winterDrive3, winterDrive4],
  },
  {
    id: "walk-lake",
    title: "Walk for Lake",
    description: "Walked and spread awareness about saving lakes in a drive that was also joined by our local MLA, highlighting the importance of preserving urban water bodies.",
    category: "ncc",
    date_text: "2025",
    icon: TreePine,
    coverImage: walkLake1,
    galleryImages: [walkLake1, walkLake2],
  },
];

const categoryColors: Record<string, string> = {
  ncc: "from-yellow-500/20 to-orange-500/20 border-yellow-500/30",
  innovation: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
  event: "from-green-500/20 to-emerald-500/20 border-green-500/30",
  military: "from-sky-500/20 to-blue-500/20 border-sky-500/30",
  workshop: "from-purple-500/20 to-pink-500/20 border-purple-500/30",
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

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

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
        className="absolute top-16 right-6 z-50 p-2 rounded-full bg-red-600 hover:bg-red-500 transition-colors shadow-lg shadow-red-600/30 ring-2 ring-red-400/30"
      >
        <X className="w-5 h-5 text-white" />
      </button>

      {images.length > 1 && (
        <button
          onClick={goPrev}
          className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-white/15 hover:bg-white/25 transition-colors backdrop-blur-sm"
        >
          <ChevronLeft className="w-7 h-7 text-white" />
        </button>
      )}

      <div
        className="relative max-w-3xl w-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.img
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-full max-h-[75vh] rounded-xl object-contain"
        />
      </div>

      {images.length > 1 && (
        <button
          onClick={goNext}
          className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-white/15 hover:bg-white/25 transition-colors backdrop-blur-sm"
        >
          <ChevronRight className="w-7 h-7 text-white" />
        </button>
      )}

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
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className={`glass rounded-2xl overflow-hidden hover-lift border ${colorClass.split(" ")[2]} h-full flex flex-col ${
          hasGallery ? "cursor-pointer" : ""
        }`}
        onClick={handleClick}
      >
        <div className="relative h-48 overflow-hidden flex-shrink-0">
          <img
            src={activity.coverImage}
            alt={activity.title}
            className={`w-full h-full object-cover transition-transform duration-500 hover:scale-105 ${activity.title.includes("IIC") ? "object-[center_30%]" : ""}`}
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

        <div className={`p-5 bg-gradient-to-br ${colorClass.split(" ").slice(0, 2).join(" ")} flex-1 flex flex-col`}>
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
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Highlights from my journey — NCC, innovation, workshops, and more
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {activities.map((activity, index) => (
            <ActivityCard key={activity.id} activity={activity} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

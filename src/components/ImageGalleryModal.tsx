import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageGalleryModalProps {
  images: string[];
  initialIndex?: number;
  onClose: () => void;
}

const isVideo = (src: string) => /\.(mp4|webm|mov|ogg)(\?|$)/i.test(src);

export const ImageGalleryModal = ({ images, initialIndex = 0, onClose }: ImageGalleryModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const goPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const currentSrc = images[currentIndex];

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
        {isVideo(currentSrc) ? (
          <motion.video
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            src={currentSrc}
            controls
            autoPlay
            playsInline
            className="max-w-full max-h-[75vh] rounded-xl object-contain bg-black"
          />
        ) : (
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            src={currentSrc}
            alt={`Gallery item ${currentIndex + 1}`}
            className="max-w-full max-h-[75vh] rounded-xl object-contain"
          />
        )}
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

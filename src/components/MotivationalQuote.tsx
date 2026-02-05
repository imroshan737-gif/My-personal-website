import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Single featured quote
const quote = {
  part1: "It's the pilot,",
  part2: "not the plane."
};

// Typewriter effect component
const TypewriterText = ({
  text,
  onComplete
}: {
  text: string;
  onComplete?: () => void;
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
  }, [text]);
  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, onComplete]);
  return <span>
      {displayedText}
      <span className="animate-pulse text-primary">|</span>
    </span>;
};
export const MotivationalQuote = () => {
  const [, setIsTyping] = useState(true);
  return <motion.div initial={{
    opacity: 0,
    y: -20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 1,
    delay: 0.2
  }} className="mb-8">
      <motion.div initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.6
      }} className="relative">
        {/* Large decorative opening quote */}
        <span className="absolute -top-8 -left-4 sm:-top-12 sm:-left-8 text-8xl sm:text-[10rem] md:text-[12rem] text-primary/20 font-serif select-none leading-none z-0">
          "
        </span>
        
        {/* Quote text - HUGE like reference */}
        <div className="relative z-10 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[1.1] tracking-tight">
          <span className="block text-foreground drop-shadow-[0_0_8px_rgba(255,183,3,0.15)]">
            {quote.part1}
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent [-webkit-text-stroke:1px_#FFB703] [text-shadow:0_0_8px_rgba(255,183,3,0.3)]">
            <TypewriterText text={quote.part2} onComplete={() => setIsTyping(false)} />
          </span>
        </div>
        
        {/* Large decorative closing quote */}
        <span className="absolute -bottom-16 -right-4 sm:-bottom-24 sm:-right-8 text-8xl sm:text-[10rem] md:text-[12rem] text-primary/20 font-serif select-none leading-none z-0">
          "
        </span>
      </motion.div>
    </motion.div>;
};
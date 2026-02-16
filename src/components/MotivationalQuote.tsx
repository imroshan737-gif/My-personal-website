import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Single featured quote
const quote = {
  line1: "It's the",
  line2: "pilot",
  line3: "not the",
  line4: "plane."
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

  return (
    <span>
      {displayedText}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
};

export const MotivationalQuote = () => {
  const [, setIsTyping] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="mb-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        {/* Quote text */}
        <div className="relative z-10 font-bold leading-[1.05] tracking-tight">
          
          {/* Line 1 */}
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground drop-shadow-[0_0_8px_rgba(255,183,3,0.15)]">
            {quote.line1}
          </span>

          {/* Line 2 (bigger, equal visual weight to line1 width) */}
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground drop-shadow-[0_0_8px_rgba(255,183,3,0.15)]">
            {quote.line2}
          </span>

          {/* Line 3 */}
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground drop-shadow-[0_0_8px_rgba(255,183,3,0.15)]">
            {quote.line3}
          </span>

          {/* Line 4 with typewriter */}
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent [-webkit-text-stroke:1px_#FFB703] [text-shadow:0_0_8px_rgba(255,183,3,0.3)]">
            <TypewriterText text={quote.line4} onComplete={() => setIsTyping(false)} />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Motivational quotes - first one is the featured quote
const quotes = [
  {
    part1: "It's the pilot,",
    part2: "not the plane."
  },
  {
    part1: "Dream big,",
    part2: "execute bigger."
  },
  {
    part1: "Code is poetry,",
    part2: "logic is the rhythm."
  },
  {
    part1: "Innovation starts",
    part2: "where comfort ends."
  },
  {
    part1: "Build the future",
    part2: "you want to see."
  },
  {
    part1: "Every bug fixed",
    part2: "is a lesson learned."
  },
  {
    part1: "Think different,",
    part2: "create differently."
  },
  {
    part1: "Small steps lead to",
    part2: "giant leaps."
  },
  {
    part1: "Persistence beats",
    part2: "talent every time."
  }
];

// Typewriter effect component
const TypewriterText = ({ text, onComplete }: { text: string; onComplete?: () => void }) => {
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
  // Start with the first quote (It's the pilot, not the plane)
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [, setIsTyping] = useState(true);

  const changeQuote = useCallback(() => {
    setIsTyping(true);
    setCurrentQuoteIndex(prev => (prev + 1) % quotes.length);
  }, []);

  // Change quote every 60 seconds
  useEffect(() => {
    const interval = setInterval(changeQuote, 60000);
    return () => clearInterval(interval);
  }, [changeQuote]);

  const currentQuote = quotes[currentQuoteIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="text-center mb-12"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuoteIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="relative inline-block"
        >
          {/* Large decorative opening quote */}
          <span className="absolute -top-6 -left-6 sm:-top-8 sm:-left-10 text-6xl sm:text-8xl md:text-9xl text-primary/30 font-serif select-none leading-none">
            "
          </span>
          
          {/* Quote text with neon glow */}
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight px-12 sm:px-20">
            <span className="text-foreground drop-shadow-[0_0_15px_rgba(255,183,3,0.3)]">
              {currentQuote.part1}{" "}
            </span>
            <span className="text-primary drop-shadow-[0_0_25px_rgba(255,183,3,0.6)] [text-shadow:0_0_30px_#FFB703,0_0_60px_#FFB703,0_0_90px_#FFD166]">
              <TypewriterText 
                text={currentQuote.part2} 
                onComplete={() => setIsTyping(false)}
              />
            </span>
          </div>
          
          {/* Large decorative closing quote */}
          <span className="absolute -bottom-10 -right-6 sm:-bottom-14 sm:-right-10 text-6xl sm:text-8xl md:text-9xl text-primary/30 font-serif select-none leading-none">
            "
          </span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

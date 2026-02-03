import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Motivational quotes - first one is the featured quote
const quotes = [{
  part1: "It's the pilot,",
  part2: "not the plane."
}, {
  part1: "Dream big,",
  part2: "execute bigger."
}, {
  part1: "Code is poetry,",
  part2: "logic is the rhythm."
}, {
  part1: "Innovation starts",
  part2: "where comfort ends."
}, {
  part1: "Build the future",
  part2: "you want to see."
}, {
  part1: "Every bug fixed",
  part2: "is a lesson learned."
}, {
  part1: "Think different,",
  part2: "create differently."
}, {
  part1: "Small steps lead to",
  part2: "giant leaps."
}, {
  part1: "Persistence beats",
  part2: "talent every time."
}];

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
      <AnimatePresence mode="wait">
        <motion.div key={currentQuoteIndex} initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} exit={{
        opacity: 0,
        scale: 0.95
      }} transition={{
        duration: 0.6
      }} className="relative">
          {/* Large decorative opening quote */}
          <span className="absolute -top-8 -left-4 sm:-top-12 sm:-left-8 text-8xl sm:text-[10rem] md:text-[12rem] text-primary/20 font-serif select-none leading-none z-0">
            "
          </span>
          
          {/* Quote text - HUGE like reference */}
          <div className="relative z-10 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[1.1] tracking-tight">
            <span className="block text-foreground drop-shadow-[0_0_20px_rgba(255,183,3,0.3)]">
              {currentQuote.part1}
            </span>
            <span className="block text-primary drop-shadow-[0_0_30px_rgba(255,183,3,0.6)] [text-shadow:0_0_40px_#FFB703,0_0_80px_#FFB703,0_0_120px_#FFD166]">
              <TypewriterText text={currentQuote.part2} onComplete={() => setIsTyping(false)} />
            </span>
          </div>
          
          {/* Large decorative closing quote */}
          <span className="absolute -bottom-16 -right-4 sm:-bottom-24 sm:-right-8 text-8xl sm:text-[10rem] md:text-[12rem] text-primary/20 font-serif select-none leading-none z-0">
            "
          </span>
        </motion.div>
      </AnimatePresence>
    </motion.div>;
};
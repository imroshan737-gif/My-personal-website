import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Single featured quote
const quote = {
  part1: "It's the",
  part2: "pilot",
  part3: "not the",
  part4: "plane."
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
        <div className="relative z-10 font-bold tracking-tight leading-[1.05]">

          {/* Line 1 */}
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
            {quote.part1}
          </div>

          {/* Line 2 → bigger but width-locked to line 1 */}
          <div className="w-fit max-w-full text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground">
            {quote.part2}
          </div>

          {/* Line 3 */}
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
            {quote.part3}
          </div>

          {/* Line 4 → bigger but aligned with line 3 */}
          <div className="w-fit max-w-full text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent [-webkit-text-stroke:1px_#FFB703] [text-shadow:0_0_8px_rgba(255,183,3,0.3)]">
            <TypewriterText
              text={quote.part4}
              onComplete={() => setIsTyping(false)}
            />
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

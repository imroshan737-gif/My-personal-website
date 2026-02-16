import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Single featured quote
const quote = {
  part1: "It's the",
  part2: "pilot",
  part3: "not the",
  part4: "plane."
};

// Typewriter component
const TypewriterText = ({
  text,
  start,
  onComplete
}: {
  text: string;
  start?: boolean;
  onComplete?: () => void;
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!start) return;
    setDisplayedText("");
    setIndex(0);
  }, [text, start]);

  useEffect(() => {
    if (!start) return;

    if (index < text.length) {
      const t = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, 80);

      return () => clearTimeout(t);
    } else {
      onComplete?.();
    }
  }, [index, text, start, onComplete]);

  if (!start) return <span className="opacity-0">.</span>;

  return (
    <span>
      {displayedText}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
};

export const MotivationalQuote = () => {
  const [startLine4, setStartLine4] = useState(false);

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
        {/* FIX: shared alignment container */}
        <div className="relative z-10 font-bold tracking-tight leading-[1.05] w-fit">

          {/* Line 1 */}
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
            {quote.part1}
          </div>

          {/* Line 2 — perfectly aligned with line 1 */}
          <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground">
            {quote.part2}
          </div>

          {/* Line 3 — typewriter */}
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
            <TypewriterText
              text={quote.part3}
              start={true}
              onComplete={() => setStartLine4(true)}
            />
          </div>

          {/* Line 4 — aligned + gradient + delayed type */}
          <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent [-webkit-text-stroke:1px_#FFB703] [text-shadow:0_0_8px_rgba(255,183,3,0.3)]">
            <TypewriterText text={quote.part4} start={startLine4} />
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

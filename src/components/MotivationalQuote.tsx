import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Single featured quote
const quote = {
  part1: "It's the",
  part2: "pilot,",
  part3: "not the",
  part4: "plane."
};

// Typewriter effect (NO cursor inside)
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
      }, 150);

      return () => clearTimeout(t);
    } else {
      onComplete?.();
    }
  }, [index, text, start, onComplete]);

  return <span>{displayedText}</span>;
};

export const MotivationalQuote = () => {
  const [startLine4, setStartLine4] = useState(false);
  const [finished, setFinished] = useState(false);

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
        <div className="relative z-10 text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black italic leading-[1.05] tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>

          {/* Line 1 */}
          <span className="block text-foreground">
            {quote.part1}
          </span>

          {/* Line 2 */}
          <span className="block text-foreground">
            {quote.part2}
          </span>

          {/* Line 3 — yellow typewriter */}
          <span className="block text-primary">
            <TypewriterText
              text={quote.part3}
              start={true}
              onComplete={() => setStartLine4(true)}
            />
          </span>

          {/* Line 4 — starts after line 3 */}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            <TypewriterText
              text={quote.part4}
              start={startLine4}
              onComplete={() => setFinished(true)}
            />

            {/* SINGLE final cursor */}
            {finished && (
              <span className="animate-pulse text-primary">|</span>
            )}
          </span>

        </div>
      </motion.div>
    </motion.div>
  );
};

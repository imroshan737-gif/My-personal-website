import { useState, useEffect } from "react";
import { motion } from "framer-motion";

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
  const [startLine2, setStartLine2] = useState(false);
  const [startLine3, setStartLine3] = useState(false);
  const [startLine4, setStartLine4] = useState(false);
  const [finished, setFinished] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="mb-8"
    >
      <div className="relative z-10 leading-[1.1] tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>

        {/* Line 1: "It's the" — metallic silver */}
        <span
          className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black italic"
          style={{
            background: "linear-gradient(180deg, hsl(220 10% 75%), hsl(220 10% 50%), hsl(220 10% 65%))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
          }}
        >
          <TypewriterText
            text="It's the"
            start={true}
            onComplete={() => setStartLine2(true)}
          />
        </span>

        {/* Line 2: "PILOT," — large golden amber */}
        <span
          className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black italic uppercase"
          style={{
            background: "linear-gradient(180deg, hsl(45 100% 70%), hsl(43 96% 52%), hsl(38 90% 40%))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 3px 6px rgba(255,183,3,0.3)) drop-shadow(0 1px 2px rgba(0,0,0,0.5))",
          }}
        >
          <TypewriterText
            text="PILOT,"
            start={startLine2}
            onComplete={() => setStartLine3(true)}
          />
        </span>

        {/* Line 3: "not the" — metallic silver */}
        <span
          className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black italic"
          style={{
            background: "linear-gradient(180deg, hsl(220 10% 75%), hsl(220 10% 50%), hsl(220 10% 65%))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
          }}
        >
          <TypewriterText
            text="not the"
            start={startLine3}
            onComplete={() => setStartLine4(true)}
          />
        </span>

        {/* Line 4: "PLANE." — large golden amber */}
        <span
          className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black italic uppercase"
          style={{
            background: "linear-gradient(180deg, hsl(45 100% 70%), hsl(43 96% 52%), hsl(38 90% 40%))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 3px 6px rgba(255,183,3,0.3)) drop-shadow(0 1px 2px rgba(0,0,0,0.5))",
          }}
        >
          <TypewriterText
            text="PLANE."
            start={startLine4}
            onComplete={() => setFinished(true)}
          />

          {finished && (
            <span className="animate-pulse text-primary">|</span>
          )}
        </span>

      </div>
    </motion.div>
  );
};

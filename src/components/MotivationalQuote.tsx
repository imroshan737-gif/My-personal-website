import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const quote = {
  part1: "It's the",
  part2: "pilot,",
  part3: "not the",
  part4: "plane."
};

const TYPE_SPEED = 150;
const ERASE_SPEED = 80;
const HOLD_AFTER_TYPE = 1500;
const HOLD_AFTER_ERASE = 400;

export const MotivationalQuote = () => {
  // Combined length controls phase across both lines
  const totalLen = quote.part3.length + 1 + quote.part4.length; // +1 for the line break
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "erasing" | "resting">("typing");

  useEffect(() => {
    let t: number | undefined;
    if (phase === "typing") {
      if (count < totalLen) {
        t = window.setTimeout(() => setCount((c) => c + 1), TYPE_SPEED);
      } else {
        t = window.setTimeout(() => setPhase("holding"), 0);
      }
    } else if (phase === "holding") {
      t = window.setTimeout(() => setPhase("erasing"), HOLD_AFTER_TYPE);
    } else if (phase === "erasing") {
      if (count > 0) {
        t = window.setTimeout(() => setCount((c) => c - 1), ERASE_SPEED);
      } else {
        t = window.setTimeout(() => setPhase("resting"), 0);
      }
    } else if (phase === "resting") {
      t = window.setTimeout(() => setPhase("typing"), HOLD_AFTER_ERASE);
    }
    return () => {
      if (t) clearTimeout(t);
    };
  }, [count, phase, totalLen]);

  // Distribute count across line 3 and line 4
  const line3Shown = quote.part3.slice(0, Math.min(count, quote.part3.length));
  const remaining = Math.max(0, count - quote.part3.length - 1); // -1 for the "break" tick
  const line4Shown = count > quote.part3.length ? quote.part4.slice(0, remaining) : "";
  const showLine4Cursor = count > quote.part3.length;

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
        <div className="relative z-10 text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight">
          <span className="block text-foreground">{quote.part1}</span>
          <span className="block text-foreground">{quote.part2}</span>

          <span className="block text-primary">
            {line3Shown}
            {!showLine4Cursor && <span className="animate-pulse text-primary">|</span>}
          </span>

          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {line4Shown || "\u00A0"}
            {showLine4Cursor && <span className="animate-pulse text-primary not-italic" style={{ WebkitTextFillColor: "hsl(var(--primary))" }}>|</span>}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

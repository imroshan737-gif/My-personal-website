import { motion } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";
import { useState } from "react";

const EMAIL = "roshangowda737@gmail.com";

export const ContactEmailDisplay = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/15 rounded-3xl blur-lg opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
      <div className="relative glass-strong rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-bold">Drop a Mail</h3>
        </div>

        <motion.button
          onClick={handleCopy}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-secondary/60 border border-border/50 hover:border-primary/40 transition-all duration-300 group/email"
        >
          <span className="text-sm font-mono text-foreground tracking-wide truncate">
            {EMAIL}
          </span>
          {copied ? (
            <Check className="w-4 h-4 text-primary flex-shrink-0" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground group-hover/email:text-primary flex-shrink-0 transition-colors" />
          )}
        </motion.button>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {copied ? "Copied to clipboard!" : "Click to copy"}
        </p>
      </div>
    </div>
  );
};

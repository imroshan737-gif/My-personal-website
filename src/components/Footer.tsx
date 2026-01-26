import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { ActiveSection } from "@/pages/Index";

interface FooterProps {
  onNavigate: (section: ActiveSection) => void;
}

export const Footer = ({ onNavigate }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border/50 relative z-10">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Logo/Name */}
          <button 
            onClick={() => onNavigate("home")}
            className="text-lg font-semibold hover:opacity-80 transition-opacity"
          >
            <span className="text-foreground">Roshan</span>
            <span className="text-primary"> Gowda J</span>
          </button>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Roshan Gowda J
          </p>

          {/* Back to top */}
          <button
            onClick={() => onNavigate("home")}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Back to Home ↑
          </button>
        </motion.div>
      </div>
    </footer>
  );
};

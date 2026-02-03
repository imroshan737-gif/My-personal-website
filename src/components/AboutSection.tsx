import { motion } from "framer-motion";
import { Target, Lightbulb, Code, Heart } from "lucide-react";
import heroCollage from "@/assets/hero-collage.png";

const skills = [
  "Problem Solving", "Web Development", "Machine Learning", 
  "Data Structures", "Algorithms", "Python", "JavaScript", 
  "React", "TypeScript", "Leadership"
];

const interests = [
  "Artificial Intelligence", "Full-Stack Development", 
  "Open Source", "Competitive Programming", "Cloud Computing"
];

const aboutCards = [
  {
    icon: Target,
    title: "Career Goals",
    description: "To become a leading software engineer who contributes to groundbreaking innovations and builds technology that positively impacts millions of lives worldwide.",
  },
  {
    icon: Lightbulb,
    title: "Philosophy",
    description: "I believe that discipline, creativity, and continuous learning are the pillars of success. Every challenge is an opportunity to grow and innovate.",
  },
];

export const AboutSection = () => {
  return (
    <section className="min-h-screen py-32 relative overflow-hidden">
      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A dedicated and ambitious individual pursuing excellence in software engineering
          </p>
        </motion.div>

        {/* Centered Collage Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center mb-16"
        >
          <img 
            src={heroCollage} 
            alt="Roshan Gowda - Journey Collage" 
            className="w-full max-w-sm md:max-w-md lg:max-w-lg rounded-2xl mix-blend-lighten"
            style={{ filter: 'drop-shadow(0 0 20px rgba(255, 183, 3, 0.15))' }}
          />
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left column - Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Code className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Introduction</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I am a Computer Science Engineering student at BMS Institute of Technology and Management with a strong interest in learning through real-world exposure. My journey is shaped by active involvement in the Institution's Innovation Council and the National Cadet Corps, where I have developed discipline, leadership, and a collaborative mindset while gaining hands-on experience in coordination, organization, and teamwork beyond academics.
              </p>
            </div>

            {/* Skills */}
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:bg-secondary/80 transition-colors cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column - Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {aboutCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="glass rounded-2xl p-8 hover-lift"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/10">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{card.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}

            {/* Quote/Vision card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="relative glass rounded-2xl p-8 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[60px]" />
              <div className="relative z-10">
                <blockquote className="text-lg italic text-muted-foreground mb-4">
                  "It's the plane, not the pilot."
                </blockquote>
                <p className="text-sm text-primary font-medium">— My guiding principle</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

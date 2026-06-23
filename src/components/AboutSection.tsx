
import { motion } from "framer-motion";
import { Target, Lightbulb, Code, Heart, GraduationCap, Shield, Plane, Award, BookOpen, Users } from "lucide-react";

const skills = ["Event Marketing", "Interpersonal Skills", "Adaptability", "Time Management", "Event Planning", "Teamwork", "Python", "Generative AI"];
const interests = ["Artificial Intelligence", "MERN Stack", "Open Source", "DevOps", "Cloud Computing", "Blockchain", "Web3"];

const highlights = [
  { icon: GraduationCap, label: "CSE Student", detail: "BMSIT&M" },
  { icon: Shield, label: "NCC Cadet", detail: "National Cadet Corps" },
  { icon: running, label: "Runner", detail: "5K sub-20" },
  { icon: Award, label: "IIC Member", detail: "Innovation Council" },
  { icon: Plane, label: "Aspiring", detail: "Fighter Pilot" },
];

const cardBase = "glass rounded-2xl p-6 border border-border/50 hover:shadow-[0_0_24px_rgba(255,183,3,0.12)] hover:border-primary/30 transition-all duration-500";

export const AboutSection = () => {
  return (
    <section className="min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(255,183,3,0.08),transparent_40%)]" />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-6xl md:text-7xl font-extrabold mb-4 tracking-tight">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-foreground/70 text-xl max-w-2xl mx-auto leading-relaxed">
            A dedicated and ambitious individual pursuing excellence in engineering, leadership, and service.
          </p>
        </motion.div>

        {/* Quick Highlights Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className="glass rounded-xl p-4 border border-border/50 text-center hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="mx-auto w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                <h.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground">{h.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{h.detail}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Introduction */}
            <div className={cardBase}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Code className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Introduction</h3>
              </div>
              <p className="text-foreground/75 text-base leading-relaxed">
                I'm a Computer Science Engineering student at BMS Institute of Technology and Management. Along with my coursework, I've been involved in the Institution's Innovation Council and the National Cadet Corps. Through these experiences, I've had the chance to work with different teams, take initiative, and build discipline and leadership skills, which have contributed significantly to my overall development.
              </p>
            </div>

            {/* Skills */}
            <div className={cardBase}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Skills & Expertise</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.04 }}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Career Goals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Career Goals</h3>
              </div>
              <p className="text-foreground/75 text-base leading-relaxed">
                To steadily grow as a committed engineering student, excel in NCC, and prepare with discipline and purpose for a meaningful future in the Indian Air Force and service to society.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="space-y-6"
          >
            {/* Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
                  <Lightbulb className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Philosophy</h3>
              </div>
              <p className="text-foreground/75 text-base leading-relaxed">
                I believe in showing up, putting in the work, and improving every day. Whether I'm in uniform, working on a project, or collaborating with a team, I value experiences that push me beyond my comfort zone, challenge my perspective, and encourage continuous learning. Each experience helps me build resilience, strengthen my character, and grow both personally and professionally.
              </p>
            </motion.div>

            {/* Interests */}
            <div className={cardBase}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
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
                    transition={{ duration: 0.3, delay: 0.55 + index * 0.04 }}
                    className="px-3 py-1.5 rounded-full bg-secondary text-foreground/90 text-sm font-medium border border-border hover:bg-secondary/80 transition-colors cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* What Drives Me */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">What Drives Me</h3>
              </div>
              <p className="text-foreground/75 text-base leading-relaxed">
                Being part of something bigger than myself — whether it's marching with fellow cadets, collaborating on tech projects, or organizing events that create real impact. Every experience is a step toward becoming someone who can lead with integrity and serve with pride.
              </p>
            </motion.div>

            {/* Guiding Principle Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="relative glass rounded-2xl p-6 border border-primary/20 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/8 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/6 rounded-full blur-[60px]" />
              <div className="relative z-10">
                <div className="w-8 h-1 bg-primary/40 rounded-full mb-4" />
                <blockquote className="text-xl italic text-foreground/80 mb-3 leading-relaxed">
                  "It's the pilot, not the plane."
                </blockquote>
                <p className="text-sm text-primary font-medium mb-3">— My guiding principle</p>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  I am still at the beginning of my journey — learning, building, and growing every day — with the dream of one day serving something greater than myself.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

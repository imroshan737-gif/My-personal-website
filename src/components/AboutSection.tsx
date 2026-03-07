import { motion } from "framer-motion";
import { Target, Lightbulb, Code, Heart } from "lucide-react";
import heroCollage from "@/assets/hero-collage.png";

const skills = ["Event Marketing", "Vibe Coding", "Interpersonal Skills", "Adaptability", "Time Management", "Event Planning", "Teamwork", "Problem Solving", "Python", "Generative AI"];
const interests = ["Artificial Intelligence", "MERN Stack", "Open Source", "DevOps", "Cloud Computing", "Blockchain", "Web3"];

export const AboutSection = () => {
  return (
    <section className="min-h-screen py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(255,183,3,0.08),transparent_40%),radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.06),transparent_40%)]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">

          <h2 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-foreground/80 text-2xl max-w-2xl mx-auto leading-relaxed">
            A dedicated and ambitious individual pursuing excellence in software engineering
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6">

              <div className="glass rounded-2xl p-6 hover:shadow-[0_0_20px_rgba(255,183,3,0.15)] hover:border-primary/40 transition-all duration-500">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Code className="w-5 h-5 text-primary" />
                  </div>
                   <h3 className="text-2xl font-semibold">Introduction</h3>
                 </div>
                 <p className="text-foreground/80 text-base leading-relaxed">
                  I am a Computer Science Engineering student at BMS Institute of Technology and Management with a strong interest in learning through real-world exposure. My journey is shaped by active involvement in the Institution's Innovation Council and the National Cadet Corps.
                </p>
              </div>

              <div className="glass rounded-2xl p-6 hover:shadow-[0_0_20px_rgba(255,183,3,0.15)] hover:border-primary/40 transition-all duration-500">
                <h3 className="text-2xl font-semibold mb-3">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) =>
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors cursor-default">

                      {skill}
                    </motion.span>
                  )}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="glass rounded-2xl p-6 hover-lift hover:shadow-[0_0_20px_rgba(255,183,3,0.15)] hover:border-primary/40 transition-all duration-500">

                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/10">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                   <h3 className="text-2xl font-semibold">Career Goals</h3>
                 </div>
                 <p className="text-foreground/80 text-base leading-relaxed">
                  To steadily grow as a committed engineering student, excel in NCC, and prepare with discipline and purpose for a meaningful future in the Indian Air Force and service to society.
                </p>
              </motion.div>
            </motion.div>

            {/* Right column */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="glass rounded-2xl p-6 hover-lift hover:shadow-[0_0_20px_rgba(255,183,3,0.15)] hover:border-primary/40 transition-all duration-500">

                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/10">
                    <Lightbulb className="w-5 h-5 text-primary" />
                  </div>
                   <h3 className="text-2xl font-semibold">Philosophy</h3>
                 </div>
                 <p className="text-foreground/80 text-base leading-relaxed">
                  Excellence through discipline, growth through learning, and impact through purposeful action.
                </p>
              </motion.div>

              <div className="glass rounded-2xl p-6 hover:shadow-[0_0_20px_rgba(255,183,3,0.15)] hover:border-primary/40 transition-all duration-500">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Heart className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-2xl font-semibold">Interests</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) =>
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                    className="px-3 py-1.5 rounded-full bg-secondary text-foreground/90 text-sm font-medium border border-border hover:bg-secondary/80 transition-colors cursor-default">

                      {interest}
                    </motion.span>
                  )}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="relative glass rounded-2xl p-6 overflow-hidden hover:shadow-[0_0_20px_rgba(255,183,3,0.15)] hover:border-primary/40 transition-all duration-500">

                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[60px]" />
                <div className="relative z-10">
                   <blockquote className="text-xl italic text-foreground/80 mb-4">
                     "It's the pilot, not the plane."
                   </blockquote>
                   <p className="text-base text-primary font-medium mb-4">— My guiding principle</p>
                   <p className="text-base text-foreground/70 leading-relaxed">
                    I am still at the beginning of my journey, learning, building, and growing every day — with the dream of one day serving something greater than myself.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Collage at the bottom, full width centered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 flex justify-center">

            





          </motion.div>
        </div>
      </div>
    </section>);

};
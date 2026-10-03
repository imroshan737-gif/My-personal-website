import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import senseuPreview from "@/assets/senseu-preview.png";
import micromuseCover from "@/assets/micromuse-cover.png.asset.json";
import glucoguardianCover from "@/assets/gluco-guardian-cover.png.asset.json";
import nccWebsitePreview from "@/assets/ncc-website-preview.png.asset.json";

interface Project {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  image_url?: string;
  github_url?: string;
  live_url?: string;
}

const defaultProjects: Project[] = [
  {
    id: "1",
    title: "MicroMuse - 10 Minutes to Mastery",
    description: "MicroMuse is a web-based platform that builds creative habits and productivity through 10–15 minute daily micro-commitments, helping users consistently grow in music, art, writing, fitness, speaking, photography, and more everywhere.",
    tech_stack: ["React", "CSS", "Javascript\n"],
    image_url: micromuseCover.url,
    live_url: "https://micromuse.vercel.app",
  },
  {
    id: "2",
    title: "SenseU",
    description: "AI-Powered Mental Wellness Guardian, A tool made to help students manage stress, improve focus, and achieve academic success. Proactive AI that predicts and prevents burnout before it strikes.",
    tech_stack: ["HTML", "CSS", "Tailwind CSS"],
    image_url: senseuPreview,
    live_url: "https://sense-u.vercel.app",
  },
  {
    id: "3",
    title: "GlucoGuardian",
    description: "GlucoGuardian is an AI-powered web app that predicts low blood sugar episodes up to 60 minutes early — helping diabetics stay safe through real-time risk alerts and personalized health insights.",
    tech_stack: ["TypeScript", "SQL", "CSS"],
    image_url: glucoguardianCover.url,
    live_url: "https://gluco-guardian.vercel.app",
  },
  {
    id: "4",
    title: "NCC BMSITM Website",
    description: "Built jointly with my NCC seniors — a website that showcases every piece of information, achievements, and history of NCC BMSIT&M (39/17 NCC Company).",
    tech_stack: ["HTML", "CSS", "Javascript"],
    image_url: nccWebsitePreview.url,
    live_url: "https://ncc-bmsitm.vercel.app/",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative glass rounded-2xl overflow-hidden hover-lift cursor-pointer"
      onClick={() => project.live_url && window.open(project.live_url, "_blank")}
    >
      {/* Project image */}
      <div className="relative h-48 overflow-hidden">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 via-card to-accent/10 flex items-center justify-center" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech_stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium rounded bg-secondary text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
          {project.tech_stack.length > 4 && (
            <span className="px-2 py-1 text-xs font-medium rounded bg-secondary text-secondary-foreground">
              +{project.tech_stack.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.github_url && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground"
              onClick={() => window.open(project.github_url, "_blank")}
            >
              <Github className="w-4 h-4" />
              Code
            </Button>
          )}
          {project.live_url && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-primary"
              onClick={() => window.open(project.live_url, "_blank")}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </Button>
          )}
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const projects = defaultProjects;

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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my work demonstrating problem-solving skills and technical expertise
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

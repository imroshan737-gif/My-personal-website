import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  image_url?: string;
  github_url?: string;
  live_url?: string;
}

// Default projects to display when database is empty
const defaultProjects: Project[] = [
  {
    id: "1",
    title: "AI-Powered Code Assistant",
    description: "An intelligent coding assistant that leverages machine learning to provide context-aware code suggestions, debugging help, and automated documentation generation for developers.",
    tech_stack: ["Python", "TensorFlow", "FastAPI", "React", "TypeScript"],
    github_url: "#",
    live_url: "#",
  },
  {
    id: "2",
    title: "Real-Time Collaboration Platform",
    description: "A comprehensive platform enabling seamless real-time collaboration for remote teams with features like document editing, video conferencing, and project management.",
    tech_stack: ["React", "Node.js", "WebSocket", "PostgreSQL", "Redis"],
    github_url: "#",
    live_url: "#",
  },
  {
    id: "3",
    title: "Smart Campus Navigation",
    description: "An innovative mobile application for campus navigation using AR technology, helping students and visitors find their way around large educational campuses efficiently.",
    tech_stack: ["React Native", "ARKit", "Firebase", "Google Maps API"],
    github_url: "#",
  },
  {
    id: "4",
    title: "Blockchain Voting System",
    description: "A secure and transparent electronic voting system built on blockchain technology, ensuring tamper-proof elections with complete auditability and voter privacy.",
    tech_stack: ["Solidity", "Ethereum", "Web3.js", "React", "Node.js"],
    github_url: "#",
    live_url: "#",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative glass rounded-2xl overflow-hidden hover-lift"
    >
      {/* Project image/placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-primary/10 via-card to-accent/10 flex items-center justify-center">
        <Folder className="w-16 h-16 text-primary/30 group-hover:text-primary/50 transition-colors" />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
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
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Using default projects for now - can be replaced with database fetch
  const projects = defaultProjects;

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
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

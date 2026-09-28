import { defineTool } from "@lovable.dev/mcp-js";

const projects = [
  {
    id: "micromuse",
    title: "MicroMuse - 10 Minutes to Mastery",
    description:
      "MicroMuse is a web-based platform that builds creative habits and productivity through 10–15 minute daily micro-commitments, helping users consistently grow in music, art, writing, fitness, speaking, photography, and more.",
    tech_stack: ["React", "TypeScript", "Tailwind CSS"],
    live_url: "https://micromuse.vercel.app",
  },
  {
    id: "senseu",
    title: "SenseU",
    description:
      "AI-Powered Mental Wellness Guardian — a tool to help students manage stress, improve focus, and achieve academic success. Proactive AI that predicts and prevents burnout before it strikes.",
    tech_stack: ["React", "TypeScript", "CSS"],
    live_url: "https://sense-u.vercel.app",
  },
  {
    id: "glucoguardian",
    title: "GlucoGuardian",
    description:
      "GlucoGuardian is an AI-powered web app that predicts low blood sugar episodes up to 60 minutes early — helping diabetics stay safe through real-time risk alerts and personalized health insights.",
    tech_stack: ["TypeScript", "SQL", "CSS"],
    live_url: "https://gluco-guardian.vercel.app",
  },
  {
    id: "ncc-bmsitm",
    title: "NCC BMSITM Website",
    description:
      "Built jointly with NCC seniors — a website that showcases every piece of information, achievements, and history of NCC BMSIT&M (39/17 NCC Company).",
    tech_stack: ["React", "TypeScript", "Tailwind CSS"],
    live_url: "https://ncc-bmsitm.vercel.app/",
  },
];

export default defineTool({
  name: "list_projects",
  title: "List Projects",
  description: "Returns Roshan's featured software projects with descriptions, tech stack, and live URLs.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(projects, null, 2) }],
    structuredContent: { projects },
  }),
});

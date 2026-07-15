import { defineMcp } from "@lovable.dev/mcp-js";
import getAbout from "./tools/get-about";
import listProjects from "./tools/list-projects";
import listActivities from "./tools/list-activities";
import getStats from "./tools/get-stats";
import getContact from "./tools/get-contact";

export default defineMcp({
  name: "roshan-portfolio-mcp",
  title: "Roshan Gowda Portfolio",
  version: "0.1.0",
  instructions:
    "Public read-only tools describing Roshan Gowda J's portfolio: bio, featured projects, activities, highlight stats, and contact info. Use these tools to answer questions about Roshan's background, work, and how to reach him.",
  tools: [getAbout, listProjects, listActivities, getStats, getContact],
});

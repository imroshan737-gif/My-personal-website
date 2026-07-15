import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_about",
  title: "Get About",
  description: "Returns background information about Roshan Gowda J — education, interests, and philosophy.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const about = {
      name: "Roshan Gowda J",
      tagline:
        "CSE Undergrad at BMSIT&M | Member @ Innovation Council (IIC) BMSIT&M | Exploring Innovation and Startups | NCC",
      intro:
        "I'm a Computer Science Engineering student at BMS Institute of Technology and Management. Along with my coursework, I've been involved in the Institution's Innovation Council and the National Cadet Corps. Through these experiences, I've had the chance to work with different teams, take initiative, and build discipline and leadership skills, which have contributed significantly to my overall development.",
      philosophy:
        "I believe in showing up, putting in the work, and improving every day. Whether I'm in uniform, working on a project, or collaborating with a team, I value experiences that push me beyond my comfort zone, challenge my perspective, and encourage continuous learning. Each experience helps me build resilience, strengthen my character, and grow both personally and professionally.",
      location: "Bangalore, India",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(about, null, 2) }],
      structuredContent: about,
    };
  },
});

import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_stats",
  title: "Get Stats",
  description: "Returns the highlight stats shown on Roshan's portfolio — coding, NCC, IIC, and running.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const stats = {
      coding: "Building web apps in React/TypeScript; multiple deployed projects.",
      ncc: "Active NCC cadet — parades, camps (Pre IBC-RDC), NCC Day, community drives.",
      iic: "Member @ Innovation Council (IIC), BMSIT&M — hackathons, ANVESHANA finale.",
      running: "Runner — 5K sub-20, participated in SHERO run.",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(stats, null, 2) }],
      structuredContent: stats,
    };
  },
});

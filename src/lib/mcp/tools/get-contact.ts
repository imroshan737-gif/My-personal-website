import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_contact",
  title: "Get Contact",
  description: "Returns public ways to get in touch with Roshan.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const contact = {
      email: "toshangowda737@gmail.com",
      location: "Bangalore, India",
      note: "For collaborations, project ideas, or a coffee chat if you're in Bangalore.",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(contact, null, 2) }],
      structuredContent: contact,
    };
  },
});

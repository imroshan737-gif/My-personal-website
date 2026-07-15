import { defineTool } from "@lovable.dev/mcp-js";

const activities = [
  { title: "ANVESHANA 3.0 Grand Finale", category: "Innovation", description: "National-level prototype competition where students from across the country came together; the event was a huge success." },
  { title: "Pre IBC-RDC Training Camp", category: "NCC", description: "Training camp by 7 KAR Battalion at Brindavan Group of Institutions (29 June – 7 July) preparing cadets for the IBC camp." },
  { title: "Bengaluru's Largest Plantation Drive", category: "Social", description: "Contributed to a greener, healthier city by planting many kinds of saplings at a plantation site." },
  { title: "Republic Day Parade", category: "NCC", description: "Participated in the Republic Day parade representing the NCC." },
  { title: "IIC Innovation Events", category: "Innovation", description: "Active participation and organisation with the Institution's Innovation Council at BMSIT&M." },
  { title: "OVERCLOCK", category: "Tech", description: "Tech event/session hosted at the institute." },
  { title: "AFSB — Air Force Selection Board", category: "Defence", description: "Attended the Air Force Selection Board process." },
  { title: "IISc Visit", category: "Academic", description: "Visited the Indian Institute of Science for research exposure." },
  { title: "NCC Day", category: "NCC", description: "Celebrated NCC Day with fellow cadets." },
  { title: "Trekking", category: "Adventure", description: "Trekking expeditions building endurance and teamwork." },
  { title: "Polio Awareness Drive", category: "Social", description: "Volunteered for polio awareness and immunisation drives." },
  { title: "Candle March", category: "Social", description: "Participated in a candle march for social awareness." },
  { title: "Winter Clothing Drive", category: "Social", description: "Collected and distributed winter clothing to those in need." },
  { title: "Lake Walk", category: "Social", description: "Community walk around the lake promoting cleanliness and awareness." },
  { title: "SHERO Run", category: "Running", description: "Participated in the SHERO run event." },
];

export default defineTool({
  name: "list_activities",
  title: "List Activities",
  description: "Returns Roshan's activities and achievements across NCC, innovation, social work, and running.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(activities, null, 2) }],
    structuredContent: { activities },
  }),
});

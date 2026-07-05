import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { generateTitles } from "../../titleGenerator";

export default defineTool({
  name: "generate_youtube_titles",
  title: "Generate YouTube titles",
  description:
    "Generate 10 SEO-friendly, click-worthy YouTube video title ideas for a given topic and category.",
  inputSchema: {
    topic: z.string().min(1).describe("The video topic, e.g. 'React Hooks' or 'Morning Routine'."),
    category: z
      .enum(["Education", "Tech", "Vlog", "Finance", "Fitness", "Gaming"])
      .default("Education")
      .describe("Video category used to select the title style."),
  },
  annotations: { readOnlyHint: true, idempotentHint: false, openWorldHint: false },
  handler: ({ topic, category }) => {
    const titles = generateTitles(topic, category);
    return {
      content: [{ type: "text", text: titles.map((t, i) => `${i + 1}. ${t}`).join("\n") }],
      structuredContent: { titles },
    };
  },
});
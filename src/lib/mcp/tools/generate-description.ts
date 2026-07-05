import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { generateDescription } from "../../descriptionGenerator";

export default defineTool({
  name: "generate_youtube_description",
  title: "Generate YouTube description",
  description:
    "Generate a full SEO-optimized YouTube video description including chapters, hashtags, and tags for a given topic and category.",
  inputSchema: {
    topic: z.string().min(1).describe("The video topic."),
    category: z
      .string()
      .default("Education")
      .describe("Video category (e.g. Education, Tech, Vlog, Finance, Fitness, Gaming)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: false, openWorldHint: false },
  handler: ({ topic, category }) => {
    const results = generateDescription(topic, category);
    return {
      content: [{ type: "text", text: results.description }],
      structuredContent: { ...results } as Record<string, unknown>,
    };
  },
});
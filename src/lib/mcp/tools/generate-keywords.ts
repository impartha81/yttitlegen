import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { generateKeywords } from "../../keywordGenerator";

export default defineTool({
  name: "generate_youtube_keywords",
  title: "Generate YouTube keywords",
  description:
    "Generate long-tail keywords, question keywords, trending terms, Shorts keywords, and tags for a YouTube video topic.",
  inputSchema: {
    topic: z.string().min(1).describe("The video topic to build keywords around."),
    category: z
      .string()
      .default("Education")
      .describe("Video category, e.g. Education, Tech, Vlog, Finance, Fitness, Gaming."),
  },
  annotations: { readOnlyHint: true, idempotentHint: false, openWorldHint: false },
  handler: ({ topic, category }) => {
    const results = generateKeywords(topic, category);
    const text = [
      `Long-tail:\n${results.longTail.map((k) => `- ${k}`).join("\n")}`,
      `\nQuestions:\n${results.questions.map((k) => `- ${k}`).join("\n")}`,
      `\nTrending:\n${results.trending.map((k) => `- ${k}`).join("\n")}`,
      `\nShorts:\n${results.shorts.map((k) => `- ${k}`).join("\n")}`,
      `\nTags:\n${results.tags.map((k) => `- ${k}`).join("\n")}`,
    ].join("\n");
    return {
      content: [{ type: "text", text }],
      structuredContent: { ...results } as Record<string, unknown>,
    };
  },
});
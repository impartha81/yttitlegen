import { defineMcp } from "@lovable.dev/mcp-js";
import generateTitlesTool from "./tools/generate-titles";
import generateKeywordsTool from "./tools/generate-keywords";
import generateDescriptionTool from "./tools/generate-description";

export default defineMcp({
  name: "youtube-title-generator-mcp",
  title: "YouTube Title Generator MCP",
  version: "0.1.0",
  instructions:
    "Tools for generating YouTube titles, keywords, and video descriptions. Use `generate_youtube_titles` for click-worthy title ideas, `generate_youtube_keywords` for SEO keyword research, and `generate_youtube_description` for a full optimized video description.",
  tools: [generateTitlesTool, generateKeywordsTool, generateDescriptionTool],
});
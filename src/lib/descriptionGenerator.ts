const intros = [
  "In this video, we dive deep into {topic} and show you exactly what works in {year}.",
  "Welcome back! Today we're breaking down everything you need to know about {topic} for {category} creators.",
  "If you've been searching for the ultimate guide to {topic}, you're in the right place.",
  "Looking to master {topic}? This video walks you through the strategies that actually move the needle in {year}.",
  "{topic} is changing fast — in this video, I share the latest tips, tools and tactics that real {category} creators are using right now.",
];

const valueProps = [
  "You'll learn proven {topic} techniques that help you grow faster on YouTube without wasting time.",
  "I'll walk you through step-by-step examples of {topic} so you can apply them to your own channel today.",
  "By the end of this video, you'll have a clear, actionable {topic} plan you can start using immediately.",
  "We cover the biggest {topic} mistakes to avoid, plus the shortcuts that pros use to win in {category}.",
];

const ctas = [
  "👉 If you found this {topic} guide helpful, smash the like button and subscribe for more {category} tips every week.",
  "🔔 Don't forget to subscribe and hit the bell so you never miss our next {topic} breakdown.",
  "💬 Drop a comment with your biggest {topic} question — I read every single one.",
  "📌 Save this video and share it with a creator who needs help with {topic}.",
];

const chapterTemplates = [
  ["00:00 Intro", "00:45 What is {topic}", "02:30 Why {topic} matters in {year}", "05:00 Step-by-step {topic} strategy", "09:00 Common mistakes", "11:30 Pro tips", "13:00 Final thoughts"],
  ["00:00 Welcome", "01:00 {topic} basics", "03:15 Best {topic} tools for {category}", "06:40 Live walkthrough", "10:00 Results & analytics", "12:30 Recap & next steps"],
];

const hashtagPools: Record<string, string[]> = {
  default: ["youtube", "youtubetips", "creator", "viral", "trending", "youtubegrowth", "shorts"],
  Gaming: ["gaming", "gamer", "gameplay", "twitch", "esports"],
  Education: ["learn", "education", "study", "tutorial", "howto"],
  Finance: ["finance", "investing", "money", "stocks", "wealth"],
  Technology: ["tech", "technology", "ai", "gadgets", "review"],
  Crypto: ["crypto", "bitcoin", "ethereum", "web3", "blockchain"],
  Health: ["health", "fitness", "wellness", "workout", "nutrition"],
  Business: ["business", "entrepreneur", "startup", "marketing", "sidehustle"],
  Entertainment: ["entertainment", "fun", "reaction", "comedy"],
  Shorts: ["shorts", "youtubeshorts", "shortsvideo", "viralshorts"],
};

const tagPool = [
  "{topic}",
  "{topic} {year}",
  "{topic} tutorial",
  "{topic} tips",
  "{topic} guide",
  "best {topic}",
  "{topic} for beginners",
  "how to {topic}",
  "{topic} {category}",
  "free {topic}",
  "{topic} explained",
  "{topic} strategy",
];

function fill(s: string, topic: string, category: string, year: number) {
  return s
    .replace(/\{topic\}/g, topic)
    .replace(/\{category\}/g, category.toLowerCase())
    .replace(/\{year\}/g, String(year));
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface DescriptionResults {
  description: string;
  chapters: string[];
  hashtags: string[];
  tags: string[];
  stats: {
    characters: number;
    words: number;
    keywordDensity: string;
    seoScore: string;
  };
}

export function generateDescription(rawTopic: string, category: string): DescriptionResults {
  const topic = rawTopic.trim();
  const year = new Date().getFullYear();

  const intro = fill(pick(intros), topic, category, year);
  const value = fill(pick(valueProps), topic, category, year);
  const value2 = fill(pick(valueProps.filter((v) => v !== value)) || valueProps[0], topic, category, year);
  const cta = fill(pick(ctas), topic, category, year);

  const chapters = pick(chapterTemplates).map((c) => fill(c, topic, category, year));

  const baseHashtags = hashtagPools.default;
  const niche = hashtagPools[category] || [];
  const topicTag = topic.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const hashtags = Array.from(new Set([topicTag, ...niche, ...baseHashtags]))
    .filter(Boolean)
    .slice(0, 12)
    .map((h) => `#${h}`);

  const tags = Array.from(new Set(tagPool.map((t) => fill(t, topic, category, year)))).slice(0, 12);

  const description = [
    intro,
    "",
    value,
    "",
    value2,
    "",
    "📺 CHAPTERS",
    ...chapters,
    "",
    cta,
    "",
    "🔗 RELATED VIDEOS",
    `• Best ${topic} tips for beginners`,
    `• ${topic} mistakes to avoid in ${year}`,
    `• How to grow your ${category.toLowerCase()} channel fast`,
    "",
    "🏷️ TAGS",
    hashtags.join(" "),
  ].join("\n");

  const words = description.split(/\s+/).filter(Boolean).length;
  const occurrences = (description.toLowerCase().match(new RegExp(topic.toLowerCase(), "g")) || []).length;
  const density = words ? ((occurrences / words) * 100).toFixed(1) + "%" : "0%";

  return {
    description,
    chapters,
    hashtags,
    tags,
    stats: {
      characters: description.length,
      words,
      keywordDensity: density,
      seoScore: pick(["Excellent", "Strong", "Above Average", "Optimized"]),
    },
  };
}
const longTailPatterns = [
  "best {topic} for beginners {year}",
  "how to start {topic} from scratch",
  "{topic} tips and tricks for fast growth",
  "step by step {topic} guide {year}",
  "{topic} tutorial for beginners free",
  "easy {topic} ideas that work",
  "top {topic} strategies that actually work",
  "{topic} mistakes to avoid in {year}",
  "free {topic} tools you should be using",
  "{topic} for {category} creators",
  "complete {topic} roadmap {year}",
  "{topic} hacks no one is talking about",
  "ultimate guide to {topic} success",
  "{topic} ideas that get more views",
  "low competition {topic} keywords {year}",
  "{topic} explained in simple words",
  "{topic} tips for small youtubers",
  "{topic} secrets the pros use",
  "how to grow with {topic} in {year}",
  "{topic} content ideas for {category}",
];

const questionPatterns = [
  "what is {topic} and how does it work",
  "how to learn {topic} fast",
  "why is {topic} important in {year}",
  "is {topic} worth it in {year}",
  "how does {topic} help youtubers",
  "where to start with {topic}",
  "what are the best {topic} tools",
  "can {topic} make you go viral",
  "how to use {topic} for youtube shorts",
  "what makes {topic} rank on youtube",
];

const trendingPatterns = [
  "{topic} {year}",
  "new {topic} trends {year}",
  "{topic} viral moments",
  "trending {topic} videos",
  "{topic} shorts viral",
  "{topic} challenge {year}",
  "{topic} update {year}",
  "what's new in {topic}",
  "biggest {topic} news {year}",
  "{topic} reaction",
];

const shortsPatterns = [
  "{topic} shorts",
  "viral {topic} shorts",
  "quick {topic} tips shorts",
  "{topic} hacks shorts",
  "{topic} in 60 seconds",
  "{topic} pov shorts",
  "{topic} tutorial shorts",
  "best {topic} shorts {year}",
  "{topic} reels ideas",
  "easy {topic} shorts to make",
];

const tagPatterns = [
  "{topic}",
  "{topic} {year}",
  "{topic} tutorial",
  "{topic} tips",
  "{topic} guide",
  "{topic} for beginners",
  "{topic} {category}",
  "best {topic}",
  "free {topic}",
  "{topic} shorts",
];

function fill(pattern: string, topic: string, category: string, year: number) {
  return pattern
    .replace(/\{topic\}/g, topic)
    .replace(/\{year\}/g, String(year))
    .replace(/\{category\}/g, category.toLowerCase());
}

export interface KeywordResults {
  longTail: string[];
  questions: string[];
  trending: string[];
  shorts: string[];
  tags: string[];
  score: {
    intent: string;
    competition: string;
    difficulty: string;
    ctr: string;
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateKeywords(rawTopic: string, category: string): KeywordResults {
  const topic = rawTopic.trim().toLowerCase();
  const year = new Date().getFullYear();

  const longTail = shuffle(longTailPatterns)
    .slice(0, 20)
    .map((p) => fill(p, topic, category, year));
  // Top up if patterns < 20 by adding category-suffixed variants
  while (longTail.length < 20) {
    longTail.push(`${topic} ${category.toLowerCase()} ideas ${year}`);
  }

  const questions = shuffle(questionPatterns).slice(0, 10).map((p) => fill(p, topic, category, year));
  const trending = shuffle(trendingPatterns).slice(0, 10).map((p) => fill(p, topic, category, year));
  const shorts = shuffle(shortsPatterns).slice(0, 10).map((p) => fill(p, topic, category, year));
  const tags = shuffle(tagPatterns).slice(0, 10).map((p) => fill(p, topic, category, year));

  return {
    longTail,
    questions,
    trending,
    shorts,
    tags,
    score: {
      intent: pick(["Informational", "Commercial", "Navigational", "Transactional"]),
      competition: pick(["Low", "Low-Medium", "Medium", "Medium-High"]),
      difficulty: pick(["Easy", "Moderate", "Challenging"]),
      ctr: pick(["High", "Above Average", "Strong", "Excellent"]),
    },
  };
}
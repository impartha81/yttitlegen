const trendingPool = [
  "viral",
  "trending",
  "trendingnow",
  "foryou",
  "fyp",
  "youtube",
  "youtuber",
  "youtubeviral",
  "explore",
  "explorepage",
  "reels",
  "content",
  "creator",
  "contentcreator",
  "subscribe",
];

const broadPool = [
  "youtube",
  "youtubechannel",
  "video",
  "videos",
  "youtubecommunity",
  "youtubers",
  "youtubevideo",
  "watch",
  "streaming",
  "online",
  "digital",
  "media",
];

const shortsPool = [
  "shorts",
  "youtubeshorts",
  "shortsvideo",
  "shortsviral",
  "shortsfeed",
  "shortsyoutube",
  "reelsinstagram",
  "shortvideo",
  "shortsclip",
  "ytshorts",
  "shortsbeta",
  "shortscreator",
];

const nicheMap: Record<string, string[]> = {
  Gaming: ["gaming", "gamer", "gameplay", "twitch", "esports", "letsplay", "pcgaming", "console", "streamer", "gamingcommunity"],
  Education: ["education", "learn", "learning", "study", "student", "tutorial", "howto", "onlinelearning", "edtech", "knowledge"],
  Tech: ["tech", "technology", "gadgets", "techreview", "innovation", "ai", "software", "smartphone", "techtips", "geek"],
  Finance: ["finance", "investing", "money", "stocks", "personalfinance", "wealth", "trading", "financialfreedom", "invest", "budgeting"],
  Travel: ["travel", "travelvlog", "wanderlust", "traveltips", "adventure", "explore", "traveldiaries", "solotravel", "backpacking", "travelgram"],
  Food: ["food", "foodie", "recipe", "cooking", "homemade", "delicious", "foodblogger", "yummy", "cheflife", "foodphotography"],
  Music: ["music", "musician", "newmusic", "songwriter", "producer", "musiclover", "livemusic", "cover", "originalmusic", "spotify"],
  Fitness: ["fitness", "workout", "gym", "fitnessmotivation", "training", "bodybuilding", "healthylifestyle", "fitfam", "cardio", "homeworkout"],
  Beauty: ["beauty", "makeup", "skincare", "beautytips", "beautyblogger", "makeuptutorial", "glam", "mua", "cosmetics", "beautyguru"],
  Business: ["business", "entrepreneur", "startup", "marketing", "smallbusiness", "sidehustle", "leadership", "hustle", "businessowner", "success"],
  AI: ["ai", "artificialintelligence", "machinelearning", "chatgpt", "aitools", "generativeai", "deeplearning", "llm", "aitutorial", "futuretech"],
  News: ["news", "breakingnews", "worldnews", "dailynews", "newsupdate", "politics", "current", "headlines", "media", "reporter"],
  Comedy: ["comedy", "funny", "humor", "laugh", "meme", "memes", "standup", "jokes", "hilarious", "comedyvideo"],
  Vlogs: ["vlog", "vlogger", "dailyvlog", "vlogging", "lifestyle", "dailylife", "vlogs", "personalvlog", "storytime", "life"],
  Kids: ["kids", "kidsvideo", "family", "kidsentertainment", "familyfun", "kidsyoutube", "children", "learningkids", "parenting", "kidschannel"],
};

export interface HashtagResults {
  trending: string[];
  niche: string[];
  broad: string[];
  shorts: string[];
  all: string[];
  stats: {
    total: number;
    characters: number;
  };
}

function clean(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function unique(arr: string[]) {
  return Array.from(new Set(arr));
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function hashify(words: string[]) {
  return words
    .map((w) => w.replace(/[^a-z0-9]/g, ""))
    .filter(Boolean)
    .map((w) => `#${w}`);
}

export function generateHashtags(
  rawTopic: string,
  category: string,
  language = "English",
  audience = "General",
): HashtagResults {
  const tokens = clean(rawTopic);
  const joined = tokens.join("");
  const topic = tokens.join(" ");
  const year = new Date().getFullYear();

  const topicVariants = unique(
    [
      joined,
      ...tokens,
      `${joined}tips`,
      `${joined}${year}`,
      `${joined}tutorial`,
      `${joined}channel`,
      `${joined}lover`,
      `${joined}life`,
      `best${joined}`,
      `daily${joined}`,
      `${joined}community`,
    ].filter(Boolean),
  );

  const audienceTag =
    audience && audience !== "General"
      ? [audience.toLowerCase().replace(/[^a-z0-9]/g, "")]
      : [];
  const languageTag =
    language && language !== "English"
      ? [`${language.toLowerCase()}youtube`]
      : [];

  const nicheWords = unique([
    ...topicVariants,
    ...(nicheMap[category] || []),
    ...audienceTag,
    ...languageTag,
  ]);

  const trending = hashify(shuffle(unique([...topicVariants.slice(0, 3), ...trendingPool])).slice(0, 12));
  const niche = hashify(shuffle(nicheWords).slice(0, 14));
  const broad = hashify(shuffle(unique([...broadPool, `${joined}video`])).slice(0, 8));
  const shorts = hashify(shuffle(unique([...shortsPool, `${joined}shorts`])).slice(0, 8));

  const all = unique([...trending, ...niche, ...broad, ...shorts]);

  return {
    trending,
    niche,
    broad,
    shorts,
    all,
    stats: {
      total: all.length,
      characters: all.join(" ").length,
    },
  };
}
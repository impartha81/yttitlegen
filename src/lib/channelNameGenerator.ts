export type ChannelStyle =
  | "Professional"
  | "Creative"
  | "Catchy"
  | "Minimal"
  | "Modern"
  | "Funny"
  | "Premium"
  | "Brandable";

const prefixByStyle: Record<ChannelStyle, string[]> = {
  Professional: ["Pro", "Prime", "Core", "Elite", "Apex", "Peak", "Meta", "Nova"],
  Creative: ["Spark", "Muse", "Prism", "Echo", "Loom", "Kite", "Halo", "Orbit"],
  Catchy: ["Zap", "Pop", "Boom", "Snap", "Buzz", "Jolt", "Vibe", "Rush"],
  Minimal: ["The", "Just", "Only", "Sole", "One", "Mono", "Bit", "Dot"],
  Modern: ["Neo", "Nova", "Lume", "Flux", "Vela", "Zeno", "Kova", "Alto"],
  Funny: ["Silly", "Wacky", "Goofy", "Cheeky", "Quirky", "Zany", "Nutty", "Loco"],
  Premium: ["Royal", "Noble", "Regal", "Grand", "Luxe", "Crown", "Gold", "Aura"],
  Brandable: ["Zenly", "Kova", "Lumo", "Vexa", "Nuvo", "Riva", "Orix", "Cloven"],
};

const suffixesByStyle: Record<ChannelStyle, string[]> = {
  Professional: ["Hub", "Lab", "Studio", "Works", "Insights", "Academy", "HQ", "Report"],
  Creative: ["Studio", "Stories", "Canvas", "Diary", "House", "Reels", "Ink", "Tales"],
  Catchy: ["Zone", "Wave", "Buzz", "Vibes", "Cast", "Show", "Squad", "Club"],
  Minimal: ["Co", "Lab", "Log", "Notes", "Files", "Room", "Line", "One"],
  Modern: ["Labs", "Studio", "Space", "Codes", "Loop", "Drive", "Node", "Bytes"],
  Funny: ["Show", "Diaries", "Chronicles", "Circus", "Squad", "Times", "Vibes", "Corner"],
  Premium: ["Estate", "Suite", "House", "Manor", "Club", "Society", "Signature", "Vault"],
  Brandable: ["ly", "io", "fy", "ify", "ora", "era", "ix", "ory"],
};

const categoryAdjectives: Record<string, string[]> = {
  Gaming: ["Loot", "Pixel", "Boss", "Combo", "Quest", "Arcade"],
  Education: ["Learn", "Study", "Class", "Mind", "Brain", "Scholar"],
  Tech: ["Byte", "Code", "Circuit", "Logic", "Signal", "Deck"],
  Finance: ["Wealth", "Capital", "Wallet", "Ledger", "Yield", "Vault"],
  Travel: ["Roam", "Nomad", "Wander", "Trail", "Compass", "Voyage"],
  Food: ["Bite", "Taste", "Spoon", "Chef", "Flame", "Crumb"],
  Vlogs: ["Daily", "Diary", "Life", "Story", "Journal", "Frame"],
  Music: ["Beat", "Note", "Tune", "Chord", "Vibe", "Loop"],
  Fitness: ["Fit", "Flex", "Move", "Grit", "Iron", "Pulse"],
  Business: ["Growth", "Scale", "Ops", "Craft", "Ledger", "Signal"],
  AI: ["Neural", "Prompt", "Model", "Agent", "Vector", "Token"],
  Kids: ["Tiny", "Happy", "Wonder", "Play", "Bright", "Little"],
  Comedy: ["Laugh", "Giggle", "Snort", "Punch", "Joke", "Roast"],
  Beauty: ["Glow", "Blush", "Bloom", "Aura", "Luxe", "Velvet"],
};

function title(str: string) {
  return str
    .trim()
    .split(/\s+/)
    .map((s) => (s ? s[0].toUpperCase() + s.slice(1).toLowerCase() : ""))
    .join("");
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateChannelNames(
  keyword: string,
  category: string,
  style: ChannelStyle,
  count = 24,
): string[] {
  const base = title(keyword || "Creator");
  const rawBase = base.replace(/[^A-Za-z0-9]/g, "");
  const prefixes = shuffle(prefixByStyle[style]);
  const suffixes = shuffle(suffixesByStyle[style]);
  const cats = shuffle(categoryAdjectives[category] || ["Daily", "Prime", "Nova"]);
  const results = new Set<string>();

  const patterns: Array<() => string> = [
    () => `${prefixes[0]}${base}`,
    () => `${base}${suffixes[0]}`,
    () => `${base} ${suffixes[1]}`,
    () => `The ${base} ${suffixes[2] || "Show"}`,
    () => `${cats[0]}${base}`,
    () => `${base}${cats[1]}`,
    () => `${prefixes[1]} ${base}`,
    () => `${base} & ${cats[2]}`,
    () => `${base}${suffixes[3]}`,
    () => `${rawBase}${suffixes[4] || "ly"}`,
    () => `Mr ${base}`,
    () => `${base} Daily`,
    () => `${base} HQ`,
    () => `${cats[3]}${suffixes[5] || "Hub"}`,
    () => `${prefixes[2]}${cats[4]}`,
    () => `${base}verse`,
    () => `${base}Cast`,
    () => `${base} Nation`,
    () => `${base} Insider`,
    () => `${prefixes[3]}${base}${suffixes[6] || ""}`,
    () => `${base}${prefixes[4]}`,
    () => `${cats[5] || "Prime"} ${base}`,
    () => `${base} Republic`,
    () => `${base} Lab`,
    () => `${base}${suffixes[7] || "ly"}`,
    () => `${prefixes[5]}${cats[0]}`,
    () => `${base} Guild`,
    () => `${base} Weekly`,
  ];

  let i = 0;
  while (results.size < count && i < patterns.length * 3) {
    const p = patterns[i % patterns.length];
    const name = p().replace(/\s+/g, " ").trim();
    if (name && name.length <= 30) results.add(name);
    i++;
  }
  return Array.from(results).slice(0, count);
}
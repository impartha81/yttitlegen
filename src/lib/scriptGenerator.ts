export type ScriptLength = "Short" | "Medium" | "Long";
export type ScriptTone =
  | "Professional"
  | "Friendly"
  | "Educational"
  | "Funny"
  | "Storytelling"
  | "Motivational"
  | "Casual";

export interface ScriptOptions {
  topic: string;
  audience: string;
  length: ScriptLength;
  tone: ScriptTone;
  language: string;
  cta: string;
}

const hooksByTone: Record<ScriptTone, string[]> = {
  Professional: [
    "What if I told you that most creators approach {topic} the wrong way — and it's costing them views every single day?",
    "In the next few minutes, you'll learn a proven framework for {topic} that top {audience} rely on in {year}.",
  ],
  Friendly: [
    "Hey friends! If you've ever felt stuck with {topic}, you're going to love this video.",
    "Grab a coffee — today we're breaking down {topic} in the simplest way possible for {audience}.",
  ],
  Educational: [
    "By the end of this video, you'll understand exactly how {topic} works and how to apply it step by step.",
    "Let's break {topic} down into simple, easy-to-follow parts anyone can master in {year}.",
  ],
  Funny: [
    "So apparently, {topic} is 'easy'. Yeah. Sure. Let me show you what actually happens.",
    "I tried {topic} so you don't have to — and honestly, chaos. Beautiful chaos.",
  ],
  Storytelling: [
    "A year ago, I knew nothing about {topic}. Today, it changed everything. Here's the story.",
    "It all started with one question about {topic} — and the answer completely surprised me.",
  ],
  Motivational: [
    "If you're serious about mastering {topic} in {year}, this video will change how you think forever.",
    "The gap between where you are and where you want to be with {topic} is smaller than you think.",
  ],
  Casual: [
    "Alright, let's just talk about {topic} — no fluff, no jargon, just the stuff that actually works.",
    "Real quick — here's everything I wish I knew about {topic} before I started.",
  ],
};

const lengthConfig: Record<ScriptLength, { mainPoints: number; wordsHint: string }> = {
  Short: { mainPoints: 3, wordsHint: "300–500 words (2–4 min video)" },
  Medium: { mainPoints: 5, wordsHint: "700–1,100 words (5–8 min video)" },
  Long: { mainPoints: 7, wordsHint: "1,400–2,000 words (10–15 min video)" },
};

function fill(str: string, o: ScriptOptions) {
  return str
    .replace(/\{topic\}/g, o.topic)
    .replace(/\{audience\}/g, o.audience)
    .replace(/\{year\}/g, String(new Date().getFullYear()));
}

function pick<T>(a: T[]) {
  return a[Math.floor(Math.random() * a.length)];
}

export interface GeneratedScript {
  hook: string;
  intro: string;
  mainPoints: { heading: string; body: string }[];
  examples: string[];
  tips: string[];
  conclusion: string;
  cta: string;
  fullText: string;
  meta: { length: string; tone: string; language: string };
}

export function generateScript(options: ScriptOptions): GeneratedScript {
  const o = { ...options, topic: options.topic.trim() };
  const cfg = lengthConfig[o.length];
  const hook = fill(pick(hooksByTone[o.tone]), o);

  const intro = fill(
    `Welcome back to the channel! In this video, we're diving deep into {topic}, specifically for {audience}. I'll walk you through what actually works in {year}, the mistakes to avoid, and a step-by-step plan you can apply the moment this video ends. If you're new here, I make videos exactly like this one every week — so consider subscribing before we jump in.`,
    o,
  );

  const pointTitles = [
    `Understanding {topic} in {year}`,
    `The core framework behind {topic}`,
    `Step-by-step: applying {topic}`,
    `Real-world example of {topic}`,
    `Common mistakes with {topic}`,
    `Advanced tactics for {topic}`,
    `Scaling {topic} long-term`,
  ].slice(0, cfg.mainPoints);

  const mainPoints = pointTitles.map((t) => ({
    heading: fill(t, o),
    body: fill(
      `Let's talk about ${t.toLowerCase()}. This is where most {audience} get it wrong — they rush the fundamentals and wonder why nothing sticks. Instead, slow down and focus on the one thing that actually drives results with {topic}: consistency plus a clear system. Show the concept on screen, explain the "why", then demonstrate the "how" with a concrete example your viewer can copy. Keep energy high, cut every dead second in editing, and reinforce the takeaway before moving on.`,
      o,
    ),
  }));

  const examples = [
    fill(`Example 1: A {audience} used this exact {topic} strategy and grew from 0 to 10k subscribers in under 6 months.`, o),
    fill(`Example 2: One creator applied {topic} to their existing content and doubled watch time in {year}.`, o),
    fill(`Example 3: A brand new channel tested {topic} on a single video and it hit the browse feed within 48 hours.`, o),
  ];

  const tips = [
    fill(`Write your hook last — record it once the rest of the script is tight.`, o),
    fill(`Cut anything that doesn't move {topic} forward. Retention is earned, not assumed.`, o),
    fill(`Speak to one {audience}, not "everyone". Specificity converts.`, o),
    fill(`Add pattern interrupts every 20–30 seconds: b-roll, zoom, on-screen text.`, o),
    fill(`Reference this video's key idea again in the final 15 seconds to lock in recall.`, o),
  ];

  const conclusion = fill(
    `So there you have it — a complete breakdown of {topic} for {audience} in {year}. If you apply even one idea from this video, you'll already be ahead of 90% of the channels in your niche. The creators who win aren't the ones with the fanciest gear; they're the ones who ship, review, and improve every single week.`,
    o,
  );

  const ctaText =
    o.cta.trim() ||
    `If this helped, smash the like button, subscribe, and hit the bell so you never miss the next deep dive on ${o.topic}. Drop a comment with your biggest question — I read every single one.`;

  const fullText = [
    `[LANGUAGE: ${o.language}]  [TONE: ${o.tone}]  [LENGTH: ${o.length} — ${cfg.wordsHint}]`,
    ``,
    `🎬 HOOK (0:00–0:15)`,
    hook,
    ``,
    `🎙️ INTRODUCTION (0:15–0:45)`,
    intro,
    ``,
    `📚 MAIN CONTENT`,
    ...mainPoints.flatMap((p, i) => [`— ${i + 1}. ${p.heading}`, p.body, ``]),
    `💡 EXAMPLES`,
    ...examples.map((e) => `• ${e}`),
    ``,
    `🔑 TIPS`,
    ...tips.map((t) => `• ${t}`),
    ``,
    `🏁 CONCLUSION`,
    conclusion,
    ``,
    `📣 CALL TO ACTION`,
    ctaText,
  ].join("\n");

  return {
    hook,
    intro,
    mainPoints,
    examples,
    tips,
    conclusion,
    cta: ctaText,
    fullText,
    meta: { length: `${o.length} — ${cfg.wordsHint}`, tone: o.tone, language: o.language },
  };
}
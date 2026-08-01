import type { BlogPost } from "./blogTypes";
import { postsPart1 } from "./posts-part1";

export type { BlogPost, BlogFaq, BlogSection } from "./blogTypes";

const corePosts: BlogPost[] = [
  {
    slug: "youtube-title-formulas-that-raise-ctr",
    title: "7 YouTube Title Formulas That Raise Click-Through Rate",
    h1: "Seven title formulas that reliably lift YouTube CTR",
    description:
      "Seven repeatable YouTube title formulas with real examples, character limits and a checklist you can apply to your next upload in under five minutes.",
    excerpt:
      "The seven title patterns that consistently earn clicks, plus how to test them without gambling your whole upload.",
    date: "2026-07-12",
    readMinutes: 8,
    category: "YouTube SEO",
    intro: [
      "Click-through rate is the first gate every video has to pass. If nobody clicks, retention never gets a chance to matter, and YouTube stops showing the video on the home feed within hours.",
      "The good news is that CTR responds to structure more than talent. A handful of title patterns keep outperforming freeform phrasing because they promise something specific and make the payoff easy to picture.",
    ],
    sections: [
      {
        heading: "Keep the promise inside 60 characters",
        paragraphs: [
          "On mobile search and suggested videos, titles are commonly truncated somewhere between 50 and 60 characters. Anything after that is a bonus, not a message.",
          "Front-load the keyword and the payoff, then let secondary detail trail off. If the first 40 characters do not communicate the benefit, rewrite before you publish.",
        ],
      },
      {
        heading: "The seven formulas",
        paragraphs: [
          "Each of these patterns works because it sets a boundary around the promise: a number, a timeframe, a mistake to avoid or an outcome to reach.",
        ],
        bullets: [
          "Number plus outcome: 7 Edits That Made My Videos Watchable",
          "Timeframe: I Learned Blender in 14 Days (Here Is the Plan)",
          "Mistake framing: The Lighting Mistake Ruining Your B-Roll",
          "Comparison: Notion vs Obsidian After One Year of Notes",
          "Result reveal: What 1,000 Cold Emails Actually Returned",
          "Beginner path: Sourdough for Total Beginners, Step by Step",
          "Contrarian take: Stop Batch Filming Until You Fix This",
        ],
      },
      {
        heading: "Match the title to the thumbnail, not to itself",
        paragraphs: [
          "The title and thumbnail are one unit. If the thumbnail already shows the number, the title should carry the tension instead of repeating it.",
          "A quick test: read the title while covering the thumbnail, then look at the thumbnail while covering the title. If both convey the same single idea in different words, the pairing is working.",
        ],
      },
      {
        heading: "Place keywords where search can find them",
        paragraphs: [
          "Search still matters for evergreen topics. The phrase a viewer would type belongs near the front of the title, in the wording they actually use rather than your internal jargon.",
          "Validate the phrasing before you commit; question-style and long-tail variants often have far less competition than the broad head term.",
        ],
      },
      {
        heading: "Test one variable at a time",
        paragraphs: [
          "When CTR disappoints in the first 48 hours, change the title or the thumbnail, not both. Otherwise you learn nothing from the result.",
          "Keep a simple log of the pattern used, the first-24-hour CTR and impressions source. After ten uploads, your own data beats any generic advice.",
        ],
      },
      {
        heading: "Avoid the three habits that suppress clicks",
        paragraphs: [
          "Vague nouns, stacked adjectives and inside jokes are the most common CTR killers because they force the viewer to guess what they will get.",
        ],
        bullets: [
          "Vague: My Thoughts On Cameras",
          "Overstuffed: BEST Amazing Insane Camera Guide 2026 Tips",
          "Insider-only: The Thing We Talked About Last Week",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use all capital letters in a YouTube title?",
        a: "Capitalising one or two important words can add emphasis, but full caps reads as shouting and often lowers trust on informational topics.",
      },
      {
        q: "How many titles should I write per video?",
        a: "Draft at least ten and pick the one that makes the promise clearest. Generating a batch first makes it much easier to spot a weak default.",
      },
      {
        q: "Does changing a title after publishing hurt the video?",
        a: "No. Editing a title is normal optimisation. Give the new version at least a few days of impressions before judging the change.",
      },
      {
        q: "Do numbers still work in titles?",
        a: "Yes, because they bound the promise. They work best when the number matches the structure of the video and is not padded to look impressive.",
      },
    ],
    conclusion: [
      "Titles are the cheapest lever on the channel: they cost minutes to change and they gate every other metric. Work through the formulas above, keep the promise under 60 characters and log what happens.",
    ],
    cta: {
      text: "Turn your next topic into ten titles built on these formulas, then pick the strongest one.",
      label: "Open the title generator",
      to: "/youtube-title-generator",
    },
    relatedTools: [
      { to: "/youtube-title-generator", label: "YouTube Title Generator" },
      { to: "/youtube-keyword-generator", label: "YouTube Keyword Generator" },
      { to: "/youtube-description-generator", label: "YouTube Description Generator" },
    ],
  },
  {
    slug: "youtube-keyword-research-that-finds-demand",
    title: "YouTube Keyword Research That Finds Real Demand",
    h1: "How to research YouTube keywords that actually have demand",
    description:
      "A practical YouTube keyword research workflow: find search intent, judge competition, group phrases into video ideas and map each one to a specific format.",
    excerpt:
      "A repeatable way to separate keywords people search from keywords that only sound good in a spreadsheet.",
    date: "2026-07-15",
    readMinutes: 9,
    category: "YouTube SEO",
    intro: [
      "Most channels do not have a content problem, they have a demand problem. The videos are fine; nobody was looking for them.",
      "Keyword research fixes that by telling you which phrasing viewers already use, and which of those phrases you have a realistic chance of ranking for right now.",
    ],
    sections: [
      {
        heading: "Start from a seed you can defend",
        paragraphs: [
          "Pick a seed topic you can make ten videos about, not one. A channel that ranks tends to own a cluster rather than a single lucky upload.",
          "Write the seed in the plainest possible language, then expand it into long-tail, question and comparison variants so you can see the full shape of the topic.",
        ],
      },
      {
        heading: "Sort the results by intent",
        paragraphs: [
          "Every keyword hides a job: learn something, decide something, fix something or be entertained. Grouping by intent stops you from making a tutorial for a phrase that wanted a review.",
        ],
        bullets: [
          "How-to intent: step-by-step formats, screen recordings, checklists",
          "Decision intent: comparisons, best-of lists, honest verdicts",
          "Troubleshooting intent: error-specific fixes, short and direct",
          "Curiosity intent: stories, experiments, results reveals",
        ],
      },
      {
        heading: "Read the results page before you commit",
        paragraphs: [
          "Search the phrase on YouTube and look at what ranks. If the first six results are from channels far larger than yours and all published this month, that phrase is not your entry point.",
          "If you see mismatched results, old uploads or thin coverage, that gap is worth taking, even when the estimated volume looks modest.",
        ],
      },
      {
        heading: "Turn keywords into a publishing plan",
        paragraphs: [
          "Group five to eight related phrases into one cluster and assign each phrase a video with a clear format and a target length. Clusters help YouTube understand the channel, and help viewers binge.",
          "Put the strongest phrase in the title, the supporting variants in the script and the rest in the description where they add context for the viewer.",
        ],
      },
      {
        heading: "Track what the keyword actually produced",
        paragraphs: [
          "Two weeks after publishing, check the traffic source report. If search impressions are climbing, the phrasing was right and you should build the next video in the cluster.",
          "If browse traffic carried the video instead, keep the topic but treat the keyword as a bonus rather than the strategy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do YouTube keywords matter as much as they used to?",
        a: "They matter for evergreen and problem-solving content, which is where search traffic compounds. For entertainment-led topics, packaging and audience signals dominate.",
      },
      {
        q: "How many keywords should one video target?",
        a: "One primary phrase and two or three close variants. Trying to serve five unrelated phrases usually produces a video that satisfies none of them.",
      },
      {
        q: "Are low-volume keywords worth making videos for?",
        a: "Often yes. A narrow phrase with clear intent and weak competition can outperform a broad phrase you have no chance of ranking for.",
      },
      {
        q: "Where should keywords appear besides the title?",
        a: "In the spoken first thirty seconds, in the first two lines of the description and in chapter names, because those places genuinely describe the content.",
      },
    ],
    conclusion: [
      "Research is not about collecting phrases, it is about choosing which ones you can win. Build clusters, read the results page honestly and let the traffic reports decide what you make next.",
    ],
    cta: {
      text: "Expand your seed topic into long-tail, question and Shorts keyword sets in one click.",
      label: "Try the keyword generator",
      to: "/youtube-keyword-generator",
    },
    relatedTools: [
      { to: "/youtube-keyword-generator", label: "YouTube Keyword Generator" },
      { to: "/youtube-title-generator", label: "YouTube Title Generator" },
      { to: "/youtube-script-generator", label: "YouTube Script Generator" },
    ],
  },
  {
    slug: "youtube-descriptions-chapters-and-retention",
    title: "YouTube Descriptions and Chapters That Earn Watch Time",
    h1: "Writing descriptions and chapters that hold attention",
    description:
      "How to structure a YouTube description for both viewers and search: the first two lines, chapter timestamps, link order, tags and the mistakes to drop.",
    excerpt:
      "The description is not a dumping ground; treated properly it improves navigation, watch time and search context.",
    date: "2026-07-18",
    readMinutes: 7,
    category: "Content Strategy",
    intro: [
      "Descriptions rarely make a video go viral, but a good one raises the floor. It helps YouTube classify the topic, helps viewers jump to the part they came for and gives your links somewhere sensible to live.",
      "The structure below works for tutorials, reviews and vlogs alike, and takes about three minutes per upload once you have a template.",
    ],
    sections: [
      {
        heading: "Win the first two lines",
        paragraphs: [
          "Only the opening lines appear before the More button, so they should restate the promise of the title in natural language and name the topic explicitly.",
          "Avoid opening with a greeting or a subscribe request. Those lines are prime real estate for context, not housekeeping.",
        ],
      },
      {
        heading: "Use chapters as a contract with the viewer",
        paragraphs: [
          "Chapters signal that the video is organised, and they let people skip to the section that matters instead of leaving. Start at 00:00 and keep each chapter at least ten seconds long.",
          "Name chapters after what happens, not after generic labels. Setting Up the Camera beats Part Two every time.",
        ],
      },
      {
        heading: "Order your links by what the viewer needs",
        paragraphs: [
          "Put the resource mentioned in the video first, related videos second and social links last. The further down a link sits, the less it should matter.",
          "Disclose affiliate relationships plainly. Trust is worth more than a marginal click.",
        ],
      },
      {
        heading: "Add context, not keyword soup",
        paragraphs: [
          "Two or three short paragraphs describing what the video covers give search useful signal. A wall of repeated phrases gives it noise and gives viewers nothing.",
          "Keep tags relevant and few. They are a minor signal, mostly useful for disambiguating spellings and product names.",
        ],
      },
      {
        heading: "Build a reusable template",
        paragraphs: [
          "A template keeps quality consistent when you are tired: summary, chapters, resources, related videos, credits.",
        ],
        bullets: [
          "Two-line summary with the main phrase",
          "Chapter list starting at 00:00",
          "Resources mentioned in the video",
          "Two related uploads from the same cluster",
          "Short about line and contact link",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should a YouTube description be?",
        a: "Long enough to describe the video honestly, usually 150 to 400 words plus chapters. Padding beyond that adds no measurable benefit.",
      },
      {
        q: "Do chapters help with search rankings?",
        a: "They mainly help viewers, but they also let YouTube surface key moments, which can increase the ways your video gets found.",
      },
      {
        q: "How many hashtags should a description include?",
        a: "Three at most, placed at the end. Beyond fifteen, YouTube ignores them entirely.",
      },
      {
        q: "Should every video reuse the same description?",
        a: "Reuse the structure, never the text. Duplicate descriptions across uploads waste the chance to describe each video accurately.",
      },
    ],
    conclusion: [
      "Treat the description as navigation plus context. Once it follows a template, it stops being a chore and starts quietly supporting watch time on every upload.",
    ],
    cta: {
      text: "Generate a full description with a hook, chapters, links and tags for your next video.",
      label: "Open the description generator",
      to: "/youtube-description-generator",
    },
    relatedTools: [
      { to: "/youtube-description-generator", label: "YouTube Description Generator" },
      { to: "/youtube-hashtag-generator", label: "YouTube Hashtag Generator" },
      { to: "/youtube-money-calculator", label: "YouTube Money Calculator" },
    ],
  },
];
/** Extra guides that do not overlap with the core posts above. */
const extraSlugs = ["youtube-hashtags-and-tags-explained", "youtube-shorts-growth-strategy"];

export const blogPosts: BlogPost[] = [
  ...corePosts,
  ...postsPart1.filter((p) => extraSlugs.includes(p.slug)),
];

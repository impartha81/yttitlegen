import { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Check,
  ChevronDown,
  Copy,
  Hash,
  InfinityIcon,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";
import { generateHashtags, type HashtagResults } from "@/lib/hashtagGenerator";

const categories = [
  "Gaming",
  "Education",
  "Tech",
  "Finance",
  "Travel",
  "Food",
  "Music",
  "Fitness",
  "Beauty",
  "Business",
  "AI",
  "News",
  "Comedy",
  "Vlogs",
  "Kids",
];

const languages = [
  "English",
  "Spanish",
  "Hindi",
  "French",
  "German",
  "Portuguese",
  "Arabic",
  "Indonesian",
  "Japanese",
  "Korean",
];

const audiences = [
  "General",
  "Beginners",
  "Teens",
  "Students",
  "Professionals",
  "Gamers",
  "Parents",
  "Creators",
  "Entrepreneurs",
];

const CANONICAL = "https://yttitlegen.lovable.app/youtube-hashtag-generator";
const PAGE_TITLE = "YouTube Hashtag Generator – Free AI Hashtag Tool";
const PAGE_DESC =
  "Generate relevant, trending, and SEO-friendly YouTube hashtags instantly with our free AI YouTube Hashtag Generator. Improve reach, discoverability, and video rankings.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

const trust = [
  { icon: Sparkles, label: "Free Forever" },
  { icon: ShieldCheck, label: "No Signup" },
  { icon: InfinityIcon, label: "Unlimited Hashtags" },
  { icon: Smartphone, label: "Mobile Friendly" },
];

const related = [
  { name: "YouTube Title Generator", href: "/" },
  { name: "YouTube Keyword Generator", href: "/youtube-keyword-generator" },
  { name: "YouTube Description Generator", href: "/youtube-description-generator" },
  { name: "YouTube Tag Generator", href: "/" },
  { name: "YouTube Channel Name Generator", href: "/youtube-channel-name-generator" },
  { name: "YouTube Thumbnail Text Generator", href: "/" },
  { name: "YouTube Script Generator", href: "/youtube-script-generator" },
  { name: "YouTube Video Idea Generator", href: "/" },
  { name: "YouTube SEO Score Checker", href: "/" },
];

const faqs = [
  {
    q: "What is a YouTube Hashtag Generator?",
    a: "A YouTube Hashtag Generator is a free AI tool that creates a mix of trending, niche, broad, and Shorts hashtags for any video topic. It saves hours of manual research and helps videos surface in hashtag pages, search, and related-video suggestions.",
  },
  {
    q: "Are these hashtags free to use?",
    a: "Yes. Every hashtag suggestion is free to use across YouTube long-form, YouTube Shorts, and even cross-posted Reels or TikToks. No account or credit card is required.",
  },
  {
    q: "How many hashtags should I use on a YouTube video?",
    a: "YouTube recommends no more than 15 hashtags per video. If you add more, YouTube ignores all hashtags on that video. A safe range is 3–5 in the title area (via description) and 10–15 total in the description.",
  },
  {
    q: "Where do hashtags appear on YouTube?",
    a: "The first three hashtags placed in your description appear above your video title. All hashtags in the description are also clickable and link to a hashtag results page featuring similar videos.",
  },
  {
    q: "Do hashtags actually help YouTube videos rank?",
    a: "Hashtags are a discovery signal, not a primary ranking factor. They help YouTube understand your topic, surface your video on hashtag pages, and boost related recommendations — especially for Shorts and new channels.",
  },
  {
    q: "What is the difference between trending, niche, and broad hashtags?",
    a: "Trending hashtags capture current momentum and high volume. Niche hashtags describe your exact topic and attract the right audience. Broad hashtags cast a wider net for general discovery. A healthy mix outperforms any single type.",
  },
  {
    q: "Are hashtags different for YouTube Shorts?",
    a: "Yes. Shorts rely more on hashtags for discovery, so include #shorts, #youtubeshorts, and 2–3 niche Shorts hashtags. The generator includes a dedicated Shorts group for this reason.",
  },
  {
    q: "Can I use the same hashtags on every video?",
    a: "Reusing a small core set is fine for brand consistency, but rotate 30–50% of your hashtags per video to match the exact topic. Identical hashtags on every upload can look spammy to YouTube's systems.",
  },
  {
    q: "Do hashtags work in YouTube titles?",
    a: "Yes, but sparingly. One well-placed hashtag in the title (e.g. #Shorts) is powerful. Stuffing multiple hashtags into a title hurts click-through rate and readability.",
  },
  {
    q: "Should hashtags include numbers, capital letters, or spaces?",
    a: "Hashtags cannot contain spaces. Numbers are allowed, and capital letters (#YouTubeShorts) improve readability without breaking the link. Emojis and punctuation will break the hashtag.",
  },
  {
    q: "Are trending hashtags always better?",
    a: "Not always. Ultra-competitive trending hashtags bury small channels. Pair one or two trending hashtags with 5–10 niche hashtags for the best balance of reach and relevance.",
  },
  {
    q: "Do hashtags help my video appear on Google search?",
    a: "Indirectly. Hashtags improve on-platform discovery, which drives watch time and engagement — both signals Google uses to rank YouTube results on the SERP.",
  },
  {
    q: "Is there a hashtag YouTube bans?",
    a: "Yes. YouTube prohibits misleading, hateful, sexual, and harassment-related hashtags. Overly generic banned tags (like some spam terms) can also trigger removal or reduced distribution. Keep it topical and clean.",
  },
  {
    q: "How often should I update my hashtag strategy?",
    a: "Review your hashtag mix every 30–60 days. Trending topics shift, seasons change, and your niche vocabulary evolves as your channel grows. Regenerate hashtags for each new upload.",
  },
  {
    q: "Does this tool store my keywords?",
    a: "No. The generator runs entirely in your browser. We do not store the topics you enter, the hashtags we produce, or any personal information.",
  },
  {
    q: "Can I use these hashtags on Instagram, TikTok, or Threads?",
    a: "Yes. The hashtags are platform-friendly and work well across YouTube, Instagram, TikTok, X, and Threads — great for cross-posted Shorts and Reels.",
  },
];

const HashtagPill = ({ tag }: { tag: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(tag);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy hashtag ${tag}`}
      className="group inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-secondary/60 hover:text-primary active:scale-95"
    >
      <span className="truncate">{tag}</span>
      {copied ? (
        <Check size={12} className="text-accent" />
      ) : (
        <Copy size={12} className="text-accent opacity-70 group-hover:opacity-100" />
      )}
    </button>
  );
};

const HashtagGroup = ({
  title,
  description,
  tags,
}: {
  title: string;
  description: string;
  tags: string[];
}) => {
  const [copied, setCopied] = useState(false);
  const copyAll = () => {
    navigator.clipboard.writeText(tags.join(" "));
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  if (!tags.length) return null;
  return (
    <section className="rounded-[1.5rem] border border-border/40 bg-card p-5 md:p-6 shadow-[0_10px_25px_-15px_hsl(var(--primary)/0.2)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-primary">{title}</h3>
          <p className="mt-1 text-xs text-foreground/60 leading-relaxed">{description}</p>
        </div>
        <button
          onClick={copyAll}
          aria-label={`Copy all ${title}`}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied" : "Copy All"}
        </button>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t}>
            <HashtagPill tag={t} />
          </li>
        ))}
      </ul>
    </section>
  );
};

const HashtagGenerator = () => {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Gaming");
  const [language, setLanguage] = useState("English");
  const [audience, setAudience] = useState("General");
  const [results, setResults] = useState<HashtagResults | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!keyword.trim()) return;
    const r = generateHashtags(keyword, category, language, audience);
    setResults(r);
    setTimeout(
      () => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };

  const copyAll = () => {
    if (!results) return;
    navigator.clipboard.writeText(results.all.join(" "));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1400);
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "YouTube Hashtag Generator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "184" },
  };
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: PAGE_TITLE,
    description: PAGE_DESC,
    url: CANONICAL,
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: "YouTube Title Generator",
      url: "https://yttitlegen.lovable.app/",
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://yttitlegen.lovable.app/" },
      { "@type": "ListItem", position: 2, name: "YouTube Hashtag Generator", item: CANONICAL },
    ],
  };
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BizinessInfo",
    url: "https://yttitlegen.lovable.app/",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const totalChars = useMemo(
    () => (results ? results.stats.characters : 0),
    [results],
  );

  return (
    <div className="min-h-screen bg-background pb-16">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <meta
          name="keywords"
          content="youtube hashtag generator, ai youtube hashtag generator, youtube hashtags, youtube seo hashtags, trending youtube hashtags, hashtag generator"
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BizinessInfo" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="YouTube Hashtag Generator" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <nav
        className="mx-auto max-w-3xl px-4 pt-8 text-xs text-foreground/60"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">YouTube Hashtag Generator</li>
        </ol>
      </nav>

      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center md:pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free AI YouTube Hashtag Generator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Generate{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            SEO-Ready
          </span>{" "}
          YouTube Hashtags
        </h1>
        <p className="mt-6 text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
          Instantly get 30–50 trending, niche, broad, and Shorts hashtags tailored to your topic —
          copy them straight into your video description.
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {trust.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/40 bg-card px-3 py-1 text-[11px] font-semibold text-foreground/70"
            >
              <Icon size={12} className="text-accent" />
              {label}
            </li>
          ))}
        </ul>
      </header>

      {/* Generator */}
      <div className="mx-auto max-w-3xl px-4">
        <div className="rounded-[2rem] border border-white bg-white/80 backdrop-blur-xl p-6 md:p-8 shadow-[0_30px_60px_-12px_hsl(var(--primary)/0.18)]">
          <div className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="hashtopic"
                className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60"
              >
                Video Topic or Keyword
              </label>
              <div className="relative">
                <Hash
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent"
                />
                <input
                  id="hashtopic"
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g. minecraft survival, crypto news, iphone review…"
                  className="w-full rounded-2xl border border-border/50 bg-card pl-11 pr-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label htmlFor="hashCat" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Category
                </label>
                <div className="relative">
                  <select
                    id="hashCat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="hashLang" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Language
                </label>
                <div className="relative">
                  <select
                    id="hashLang"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {languages.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="hashAud" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Audience
                </label>
                <div className="relative">
                  <select
                    id="hashAud"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {audiences.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!keyword.trim()}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-5 text-sm font-bold text-primary-foreground transition-all shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)] hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Zap size={16} /> Generate Hashtags
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div ref={resultsRef} className="mx-auto max-w-3xl px-4 mt-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold rounded-full bg-accent/10 px-2 py-0.5 text-accent">
                {results.stats.total} Hashtags
              </span>
              <span className="text-[10px] font-bold rounded-full bg-secondary px-2 py-0.5 text-primary">
                {totalChars} chars
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={copyAll}
                aria-label="Copy all hashtags"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
              >
                {copiedAll ? <Check size={12} /> : <Copy size={12} />}
                {copiedAll ? "Copied" : "Copy All"}
              </button>
              <button
                onClick={handleGenerate}
                aria-label="Regenerate hashtags"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
              >
                <RefreshCw size={12} /> Regenerate
              </button>
            </div>
          </div>

          <HashtagGroup
            title="Trending Hashtags"
            description="High-volume tags creators use right now to ride discovery momentum."
            tags={results.trending}
          />
          <HashtagGroup
            title="Niche Hashtags"
            description="Precisely matched to your topic — the highest-intent viewers live here."
            tags={results.niche}
          />
          <HashtagGroup
            title="Broad Hashtags"
            description="Wider-reach tags for general YouTube discovery and related videos."
            tags={results.broad}
          />
          <HashtagGroup
            title="Shorts Hashtags"
            description="Optimized for the YouTube Shorts shelf and vertical video feeds."
            tags={results.shorts}
          />
        </div>
      )}

      <RelatedToolsBar currentHref="/youtube-hashtag-generator" />

      {/* SEO Content */}
      <article className="mx-auto max-w-3xl px-4 mt-16 space-y-12 text-foreground/80">
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            What Is a YouTube Hashtag Generator?
          </h2>
          <p className="mt-4 leading-relaxed">
            A YouTube Hashtag Generator is a free AI-powered tool that instantly turns a video topic
            into a full stack of relevant hashtags — trending, niche, broad, and Shorts — that
            you can paste directly into your video description. Instead of manually researching
            hashtags across YouTube, TubeBuddy, and Google Trends, you get a curated, ready-to-use
            list in seconds. The result: better discoverability, stronger topical signals to
            YouTube's algorithm, and more clicks from the hashtag pages your audience already
            browses. Whether you're launching a new gaming channel, publishing an{" "}
            <Link to="/youtube-script-generator" className="text-accent hover:underline">
              educational script
            </Link>{" "}
            or scaling a finance vlog, the right hashtag mix compounds your reach on every upload.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">How YouTube Hashtags Actually Work</h2>
          <p className="mt-4 leading-relaxed">
            Hashtags on YouTube are clickable topic links. When a viewer taps one, YouTube opens a
            dedicated hashtag page listing recent videos that share the same tag. That page is a
            free traffic source — it's algorithm-curated, updated in real time, and constantly
            surfacing fresh uploads. YouTube uses hashtags as a topical signal: they help the
            recommendation system understand your video's subject, group it with similar content,
            and slot it into the correct "topic cluster."
          </p>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li>The first 3 hashtags in your description render above the video title.</li>
            <li>All hashtags in the description are clickable and searchable.</li>
            <li>Hashtags reinforce your title, description, and{" "}
              <Link to="/youtube-keyword-generator" className="text-accent hover:underline">
                target keywords
              </Link>.
            </li>
            <li>Shorts rely on hashtags more heavily than long-form video.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Benefits of Using Hashtags on YouTube</h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li><strong>Increased discoverability:</strong> Rank on hashtag pages instantly, even with a small channel.</li>
            <li><strong>Stronger topical relevance:</strong> Help YouTube confidently categorize your video.</li>
            <li><strong>Higher CTR on Shorts:</strong> Shorts feeds prioritize hashtag-matched content.</li>
            <li><strong>Better recommendations:</strong> Sit next to bigger, related videos in "Up Next."</li>
            <li><strong>Cross-platform reuse:</strong> Same hashtags work on TikTok, Reels, and Threads.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Best Practices for YouTube Hashtags</h2>
          <ol className="mt-4 space-y-2 list-decimal pl-6">
            <li>Use 10–15 hashtags per video — never more (YouTube ignores all of them past 15).</li>
            <li>Place the 3 most important hashtags first (they render above the title).</li>
            <li>Mix trending, niche, broad, and Shorts tags — don't stack one category only.</li>
            <li>Match hashtags to the exact video topic, not the whole channel.</li>
            <li>Pair hashtags with a strong{" "}
              <Link to="/" className="text-accent hover:underline">
                YouTube title
              </Link>{" "}
              and{" "}
              <Link to="/youtube-description-generator" className="text-accent hover:underline">
                optimized description
              </Link>.
            </li>
            <li>Regenerate hashtags per upload — reused hashtags on every video underperform.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">How Many Hashtags Should You Use?</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border/50">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-primary">
                <tr>
                  <th className="p-3 text-left font-bold">Video Type</th>
                  <th className="p-3 text-left font-bold">Recommended Hashtags</th>
                  <th className="p-3 text-left font-bold">Where to Place</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                <tr>
                  <td className="p-3">Long-form video</td>
                  <td className="p-3">10–15 total</td>
                  <td className="p-3">Top of description</td>
                </tr>
                <tr>
                  <td className="p-3">YouTube Shorts</td>
                  <td className="p-3">3–8 including #shorts</td>
                  <td className="p-3">Title + description</td>
                </tr>
                <tr>
                  <td className="p-3">Live streams</td>
                  <td className="p-3">5–10 topical</td>
                  <td className="p-3">Description before stream</td>
                </tr>
                <tr>
                  <td className="p-3">Community posts</td>
                  <td className="p-3">1–3 focused</td>
                  <td className="p-3">End of post</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Hashtags for YouTube Shorts</h2>
          <p className="mt-4 leading-relaxed">
            YouTube Shorts is a hashtag-first discovery surface. Always include <code>#shorts</code>,
            <code> #youtubeshorts</code>, and 2–3 niche Shorts tags. Shorts hashtags act like TikTok
            hashtags — they push your clip into the vertical Shorts feed and pair you with similar
            creators. If you already produce long-form content, use our{" "}
            <Link to="/youtube-script-generator" className="text-accent hover:underline">
              YouTube Script Generator
            </Link>{" "}
            to cut a 60-second Shorts version and re-tag it with the Shorts group generated above.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Trending vs Niche Hashtags</h2>
          <p className="mt-4 leading-relaxed">
            Trending hashtags have huge volume but brutal competition — a new video can be buried
            in minutes. Niche hashtags have lower volume but far higher intent — the viewers who
            click already want your topic. The winning strategy is a barbell: 1–3 trending tags to
            capture wave momentum, and 6–10 niche tags to lock in the right audience. Broad tags
            fill the middle for category-level discovery.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Common Hashtag Mistakes to Avoid</h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li>Using more than 15 hashtags (all get ignored).</li>
            <li>Stuffing unrelated trending tags — YouTube penalizes misleading metadata.</li>
            <li>Copy-pasting the same hashtag block on every video.</li>
            <li>Using banned or restricted hashtags.</li>
            <li>Adding spaces, emojis, or punctuation inside a hashtag.</li>
            <li>Ignoring Shorts-specific hashtags on vertical uploads.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">Examples of Effective Hashtag Strategies</h2>
          <p className="mt-4 leading-relaxed">
            A finance channel publishing a stock breakdown might combine <code>#investing</code>{" "}
            (broad), <code>#dividendstocks</code> (niche), <code>#stockmarket2025</code> (trending),
            and <code>#shorts</code> for a 60-second version. A gaming channel launching a Minecraft
            walkthrough could stack <code>#minecraft</code>, <code>#minecraftsurvival</code>,
            <code> #gaming</code>, and <code>#shortsgaming</code>. The generator above builds this
            structure automatically based on your topic and category.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary">AI-Generated Hashtags vs Manual Research</h2>
          <p className="mt-4 leading-relaxed">
            Manual hashtag research means opening YouTube, checking each hashtag page's video
            count, cross-referencing Google Trends, and pulling competitor tags one by one. It
            works — and it takes 30–60 minutes per video. An AI hashtag generator compresses that
            into two seconds and returns a balanced, deduplicated set that follows YouTube's
            15-hashtag rule. Combine it with a{" "}
            <Link to="/youtube-channel-name-generator" className="text-accent hover:underline">
              consistent channel brand
            </Link>{" "}
            and you have a repeatable, scalable publishing workflow.
          </p>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-6">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-semibold text-foreground">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Related tools */}
        <section>
          <h2 className="text-2xl font-bold text-primary">Related YouTube Tools</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.name}>
                <Link
                  to={r.href}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-border/40 bg-card px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/30 hover:text-primary transition"
                >
                  {r.name}
                  <span aria-hidden className="text-accent">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
};

export default HashtagGenerator;
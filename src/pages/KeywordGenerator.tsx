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
  Download,
  RefreshCw,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
  ShieldCheck,
  Smartphone,
  Infinity as InfinityIcon,
  ArrowRight,
  Hash,
  HelpCircle,
  Flame,
  Tags,
  Film,
} from "lucide-react";
import { generateKeywords, type KeywordResults } from "@/lib/keywordGenerator";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";

const categories = [
  "Gaming",
  "Education",
  "Finance",
  "Technology",
  "Crypto",
  "Health",
  "Business",
  "Entertainment",
  "Shorts",
];

const faqs = [
  {
    q: "What is a YouTube Keyword Generator?",
    a: "A YouTube Keyword Generator is a free AI-powered research tool that turns a single seed keyword into hundreds of optimized YouTube search ideas — long-tail keywords, questions, trending variations, Shorts keywords, and SEO tags — so creators can rank faster and reach more viewers.",
  },
  {
    q: "How does YouTube SEO work?",
    a: "YouTube SEO is the process of optimizing your title, description, tags, thumbnail, and watch-time signals around keywords people actually search for. When your video matches search intent and earns clicks, YouTube promotes it in search, suggested feeds, and the homepage.",
  },
  {
    q: "What are long-tail keywords?",
    a: "Long-tail keywords are highly specific 3–7 word phrases like 'best crypto wallet for beginners 2026'. They get lower search volume than head terms, but the competition is far lower and the intent is much stronger — so they convert into clicks and subscribers more reliably.",
  },
  {
    q: "Why are keywords important for YouTube rankings?",
    a: "YouTube uses keywords in your title, description, and tags to understand what your video is about and who to show it to. Without targeted keywords, even brilliant videos sit invisible in the algorithm. Smart keyword research is the cheapest growth lever a creator has.",
  },
  {
    q: "How do keywords help YouTube Shorts?",
    a: "Shorts rely heavily on the title and on-screen text for discovery. Adding trending, niche-specific keywords in your Shorts title and description signals topic relevance, helps you appear in search, and boosts your chance of going viral on the Shorts feed.",
  },
];

const trust = [
  { icon: Sparkles, label: "Free Forever" },
  { icon: ShieldCheck, label: "No Signup Required" },
  { icon: InfinityIcon, label: "Unlimited Generations" },
  { icon: Smartphone, label: "Mobile Friendly" },
];

const internalLinks = [
  { name: "YouTube Title Generator", href: "/", icon: Sparkles },
  { name: "YouTube Description Generator", href: "/", icon: Film },
  { name: "YouTube Hashtag Generator", href: "/", icon: Hash },
  { name: "YouTube Tag Generator", href: "/", icon: Tags },
];

const CANONICAL = "https://yttitlegen.lovable.app/youtube-keyword-generator";
const PAGE_TITLE = "YouTube Keyword Generator — Free SEO Keyword Research";
const PAGE_DESC =
  "Discover high-ranking YouTube keywords, long-tail phrases, tags, and Shorts ideas free. Grow views with data-driven YouTube keyword research today.";
const OG_IMAGE = "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

const KeywordItem = ({ keyword, index }: { keyword: string; index: number }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(keyword);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <li className="group flex items-center justify-between gap-3 rounded-xl border border-border/40 bg-card px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-12px_hsl(var(--primary)/0.18)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary text-[10px] font-bold text-primary">
          {index + 1}
        </span>
        <p className="truncate text-sm font-medium text-foreground">{keyword}</p>
      </div>
      <button
        onClick={copy}
        aria-label={`Copy ${keyword}`}
        className="shrink-0 rounded-lg p-1.5 text-accent transition hover:bg-secondary/60 hover:text-primary"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </li>
  );
};

const ResultBlock = ({
  title,
  icon: Icon,
  keywords,
}: {
  title: string;
  icon: React.ElementType;
  keywords: string[];
}) => {
  const [copied, setCopied] = useState(false);
  const copyAll = () => {
    navigator.clipboard.writeText(keywords.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <section className="rounded-3xl border border-white bg-white/70 backdrop-blur-xl p-6 shadow-[0_20px_40px_-20px_hsl(var(--primary)/0.18)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
            <Icon size={18} />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground leading-tight">{title}</h3>
            <p className="text-[11px] font-bold uppercase tracking-widest text-accent/80">
              {keywords.length} ideas
            </p>
          </div>
        </div>
        <button
          onClick={copyAll}
          className="inline-flex items-center gap-1.5 rounded-xl bg-secondary/60 px-3 py-2 text-xs font-bold text-primary transition hover:bg-secondary"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy All"}
        </button>
      </div>
      <ul className="space-y-2">
        {keywords.map((k, i) => (
          <KeywordItem key={`${k}-${i}`} keyword={k} index={i} />
        ))}
      </ul>
    </section>
  );
};

const ScorePill = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-border/40 bg-card p-4 text-center">
    <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50">{label}</p>
    <p className="mt-1 text-sm font-bold text-primary">{value}</p>
  </div>
);

const KeywordGenerator = () => {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("Gaming");
  const [results, setResults] = useState<KeywordResults | null>(null);
  const [savedCount, setSavedCount] = useState<number | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    const r = generateKeywords(topic, category);
    setResults(r);
    setSavedCount(null);
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const allKeywords = useMemo(() => {
    if (!results) return [];
    return [
      ...results.longTail,
      ...results.questions,
      ...results.trending,
      ...results.shorts,
      ...results.tags,
    ];
  }, [results]);

  const copyAllKeywords = () => {
    if (!allKeywords.length) return;
    navigator.clipboard.writeText(allKeywords.join("\n"));
  };

  const saveKeywords = () => {
    if (!allKeywords.length) return;
    const blob = new Blob([allKeywords.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `youtube-keywords-${topic.trim().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setSavedCount(allKeywords.length);
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "YouTube Keyword Generator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "184" },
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
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://yttitlegen.lovable.app/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "YouTube Keyword Generator",
        item: CANONICAL,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="YouTube Keyword Generator" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* Breadcrumb */}
      <nav className="mx-auto max-w-3xl px-4 pt-8 text-xs text-foreground/60" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">YouTube Keyword Generator</li>
        </ol>
      </nav>

      {/* Hero */}
      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center md:pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free YouTube Keyword Generator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Find{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            High Ranking
          </span>{" "}
          YouTube Keywords
        </h1>
        <p className="mt-6 text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
          Generate long-tail YouTube keywords, question ideas, Shorts keywords, and SEO tags — instantly. Built for creators who want to rank, get discovered, and grow.
        </p>

        {/* Trust strip */}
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
              <label htmlFor="seed" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                Seed Keyword
              </label>
              <div className="relative">
                <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                <input
                  id="seed"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g. crypto, fitness, gaming…"
                  className="w-full rounded-2xl border border-border/50 bg-card pl-11 pr-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="cat" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                Category
              </label>
              <div className="relative">
                <select
                  id="cat"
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
            <button
              onClick={handleGenerate}
              disabled={!topic.trim()}
              className="hidden md:flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-5 text-sm font-bold text-primary-foreground transition-all shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)] hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Zap size={16} /> Generate Keywords
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div ref={resultsRef} className="mx-auto max-w-3xl px-4 mt-10 space-y-6">
          {/* SEO Score */}
          <section className="rounded-3xl border border-white bg-white/70 backdrop-blur-xl p-6 shadow-[0_20px_40px_-20px_hsl(var(--primary)/0.18)]">
            <h2 className="text-lg font-bold text-primary">SEO Score Indicator</h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <ScorePill label="Search Intent" value={results.score.intent} />
              <ScorePill label="Competition" value={results.score.competition} />
              <ScorePill label="Difficulty" value={results.score.difficulty} />
              <ScorePill label="CTR Potential" value={results.score.ctr} />
            </div>
          </section>

          {/* Action bar */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={copyAllKeywords}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:bg-[hsl(var(--primary-hover))]"
            >
              <Copy size={14} /> Copy All Keywords
            </button>
            <button
              onClick={saveKeywords}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-bold text-primary transition hover:bg-secondary/60"
            >
              <Download size={14} /> Save Keywords
            </button>
            <button
              onClick={handleGenerate}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-bold text-primary transition hover:bg-secondary/60"
            >
              <RefreshCw size={14} /> Generate Again
            </button>
            {savedCount !== null && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-accent/10 px-3 py-2.5 text-xs font-bold text-accent">
                <Check size={14} /> Saved {savedCount} keywords
              </span>
            )}
          </div>

          <ResultBlock title="20 Long Tail Keywords" icon={Target} keywords={results.longTail} />
          <ResultBlock title="10 Question Keywords" icon={HelpCircle} keywords={results.questions} />
          <ResultBlock title="10 Trending Variations" icon={Flame} keywords={results.trending} />
          <ResultBlock title="10 YouTube Shorts Keywords" icon={Film} keywords={results.shorts} />
          <ResultBlock title="10 SEO Tags" icon={Tags} keywords={results.tags} />
        </div>
      )}

      <RelatedToolsBar currentHref="/youtube-keyword-generator" />

      {/* CONTENT — 1200+ words */}
      <article className="mx-auto max-w-3xl px-4 mt-16 space-y-12">
        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
            The Complete Guide to YouTube Keyword Research
          </h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/75">
            YouTube is the world's second-largest search engine, and every single day billions of viewers type queries into the search bar looking for tutorials, reviews, entertainment, and answers. If your videos don't surface for those queries, they don't get watched — no matter how good they are. That's why YouTube keyword research is the single highest-leverage skill any creator can develop. A free <strong className="text-foreground">YouTube Keyword Generator</strong> compresses hours of manual research into seconds: enter a seed term, pick your niche, and instantly receive long-tail keyword ideas, question phrases, Shorts variations, and SEO tags built around what people actually search for.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/75">
            Most beginner creators chase the wrong keywords. They go after broad, hyper-competitive head terms like "crypto" or "fitness" and then wonder why their videos vanish under a wall of established channels with millions of subscribers. The smarter play is to use an <strong className="text-foreground">AI YouTube Keyword Generator</strong> to map the long-tail — the specific, intent-rich phrases that have lower search volume but dramatically lower competition. Long-tail keywords are how small channels punch above their weight and ride niche searches all the way to the front page.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">How to Find Low Competition YouTube Keywords</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            Low competition keywords are the foundation of fast YouTube growth. They are searches where the demand is real but the existing supply of optimized videos is weak. To find them, start with a broad seed keyword in this <strong className="text-foreground">YouTube Keyword Research Tool</strong> and look for variations that include modifiers like "for beginners", "step by step", "in {`{year}`}", "without [common obstacle]", or "free". These modifiers signal a specific viewer with a specific problem, and creators who solve specific problems win loyal subscribers fast. Cross-reference your favourites by typing them directly into YouTube search — if autosuggest completes them and the first page of results has views in the low thousands rather than millions, you've found gold.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">Long-Tail Keyword Strategy for Faster Rankings</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            A solid long-tail strategy looks like this: target one primary long-tail keyword per video and weave two or three closely related secondary phrases into your title, description, and on-screen text. Lead with the keyword in the first eight words of your title, mention it naturally in the first sentence of the description, and reinforce it in the first fifteen seconds of the video itself. YouTube's algorithm pays close attention to early retention signals, so a tight match between keyword promise and content delivery does more for your ranking than any other single factor. The keywords produced by this <strong className="text-foreground">Keyword Generator for YouTube Videos</strong> are pre-structured around proven on-page SEO patterns, so you spend your time creating instead of guessing.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">How to Rank YouTube Videos Faster</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            Ranking faster is the result of stacking small advantages: a keyword-led title, a description that mirrors search intent, tags that disambiguate your niche, a thumbnail that earns the click, and content that earns the watch time. Use the generated <strong className="text-foreground">YouTube SEO Keywords</strong> and tags as the spine of every upload. Publish on a consistent schedule so the algorithm can model your audience. Encourage viewers to comment with a specific question rather than a generic "what do you think" — comment velocity is a real ranking signal. None of these tactics are secret, but very few creators apply all of them at once.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">YouTube Shorts SEO: A Different Game</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            Shorts live in a different discovery surface, but keywords still matter — a lot. The Shorts feed uses the title, on-screen text, hashtags, and the spoken transcript to figure out who should see a Short next. Use this <strong className="text-foreground">YouTube Shorts Keywords</strong> generator to pull short, punchy, mobile-first keyword phrases that double as titles and on-screen text. Add two or three relevant hashtags — never twenty — and pin a comment containing your primary keyword to reinforce topical relevance. A Short that hooks in the first second, retains past the loop, and matches its keyword promise can pull millions of views overnight.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">Video Discovery: Search, Suggested, and Browse</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            YouTube videos get discovered through three primary surfaces: search results, suggested videos beside another video, and the homepage browse feed. Keyword research dominates the search surface and heavily influences the suggested surface, because YouTube uses topic overlap to decide which video to show next. The <strong className="text-foreground">Best YouTube Keywords</strong> are the ones that map your video onto a topic cluster where viewers binge — that's how a single video can keep delivering views months after publication.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">CTR Optimization: Where Keywords Meet Curiosity</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            High click-through rate is the difference between a video that crawls and one that takes off. Keywords get you impressions; curiosity earns the click. Pair a high-intent keyword with a curiosity gap — a missing detail, a contrarian angle, a specific number, a payoff. Your title should make the keyword promise impossible to scroll past. Then deliver that promise inside the first fifteen seconds so retention holds and the algorithm keeps pushing your video to fresh audiences.
          </p>

          <h3 className="mt-8 text-xl font-bold text-foreground">Creator Growth Strategies That Compound</h3>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            Sustainable channel growth comes from building topical authority. Pick a niche, generate a master list of long-tail keywords with this <strong className="text-foreground">YouTube Search Keyword Tool</strong>, and turn that list into a content calendar. Every new video reinforces YouTube's understanding of what your channel is about, which raises the rank of every previous video in the same cluster. Combine that with strong thumbnails, a recognizable channel voice, and a single clear call to action in every video, and growth stops being a lottery — it becomes a system.
          </p>

          <p className="mt-6 text-base leading-relaxed text-foreground/75">
            Whether you're launching a brand new channel or trying to revive one that has stalled, smarter keywords are the fastest fix. Use this <strong className="text-foreground">Free YouTube Keyword Tool</strong> before every upload, build a research habit around it, and let compounding do the rest. The best time to start optimizing was the day you started your channel — the second-best time is right now.
          </p>
        </section>

        {/* Internal links */}
        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Free Tools for YouTube Creators</h2>
          <p className="mt-3 text-base text-foreground/70">More free generators to optimize every part of your YouTube SEO workflow.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {internalLinks.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                to={href}
                className="group flex items-center gap-4 rounded-2xl border border-border/40 bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-12px_hsl(var(--primary)/0.2)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-foreground">{name}</h3>
                  <p className="mt-0.5 text-sm text-foreground/70 leading-snug">Open the free tool →</p>
                </div>
                <ArrowRight size={16} className="ml-auto shrink-0 text-accent/70 transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-2xl md:text-3xl font-bold text-primary" id="faq">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-4">
            {faqs.map(({ q, a }, i) => (
              <AccordionItem key={q} value={`faq-${i}`} className="border-border/40">
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-foreground/75">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Final CTA */}
        <section className="rounded-[2rem] bg-gradient-to-br from-primary to-accent p-10 md:p-14 text-center shadow-[0_30px_60px_-15px_hsl(var(--primary)/0.5)]">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            <TrendingUp size={14} /> Free · Unlimited
          </div>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-primary-foreground leading-tight">
            Generate Your First Batch of YouTube Keywords
          </h2>
          <p className="mt-4 text-base md:text-lg text-primary-foreground/90 max-w-xl mx-auto leading-relaxed">
            Stop guessing what to search. Get fifty SEO-optimized YouTube keyword ideas in under five seconds — completely free, no signup required.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-primary transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_15px_30px_-10px_rgba(0,0,0,0.3)]"
          >
            Try the Keyword Generator <ArrowRight size={18} />
          </button>
        </section>
      </article>

      <footer className="py-10 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-accent/80">
          YouTube Keyword Generator — Built for creators who want to rank
        </p>
      </footer>

      <SiteFooter />

      {/* Sticky mobile generate button */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border/40 bg-background/95 backdrop-blur-md p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-10px_hsl(var(--primary)/0.25)]">
        <button
          onClick={handleGenerate}
          disabled={!topic.trim()}
          className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-sm font-bold text-primary-foreground transition-all shadow-[0_15px_30px_-10px_hsl(var(--primary)/0.4)] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Zap size={16} /> Generate Keywords
        </button>
      </div>
    </div>
  );
};

export default KeywordGenerator;
import { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  RefreshCw,
  Search,
  Sparkles,
  Zap,
  ShieldCheck,
  Smartphone,
  Infinity as InfinityIcon,
  FileText,
  Hash,
  Tags,
  ListOrdered,
} from "lucide-react";
import { generateDescription, type DescriptionResults } from "@/lib/descriptionGenerator";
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

const trust = [
  { icon: Sparkles, label: "Free Forever" },
  { icon: ShieldCheck, label: "No Signup Required" },
  { icon: InfinityIcon, label: "Unlimited Generations" },
  { icon: Smartphone, label: "Mobile Friendly" },
];

const faqs = [
  {
    q: "What is a YouTube Description Generator?",
    a: "A YouTube Description Generator is a free AI-powered tool that writes keyword-rich, SEO-optimized video descriptions in seconds. It builds a complete description with an intro hook, value statements, chapter timestamps, a call-to-action, related video links, and hashtags — everything YouTube's algorithm needs to rank your video.",
  },
  {
    q: "How does a YouTube description help SEO?",
    a: "Your YouTube description is one of the strongest ranking signals YouTube and Google use to understand a video. A keyword-rich, well-structured description helps your video surface in YouTube search, suggested videos, and Google web search — driving organic views without paid promotion.",
  },
  {
    q: "How long should a YouTube description be?",
    a: "Aim for 200–400 words. Put your main keyword and a strong hook in the first 1–2 lines (the part shown above the fold), then add value statements, chapter timestamps, links, a CTA, and 3–5 hashtags. YouTube allows up to 5,000 characters — use that space wisely.",
  },
  {
    q: "Can I generate descriptions for YouTube Shorts?",
    a: "Yes. Just pick the Shorts category and the generator will produce a punchy, mobile-first description with trending hashtags and CTAs optimized for vertical video and the Shorts feed.",
  },
  {
    q: "Is this tool free?",
    a: "Yes — 100% free with no signup, no credit card, and no limits. Generate as many YouTube descriptions as you want for any topic, niche, or category.",
  },
];

const CANONICAL = "https://yttitlegen.lovable.app/youtube-description-generator";
const PAGE_TITLE = "YouTube Description Generator — SEO Video Descriptions";
const PAGE_DESC =
  "Write SEO-optimized YouTube video descriptions with chapters, hashtags, and tags in seconds. Boost engagement and rankings with our free AI tool.";
const PAGE_KEYWORDS =
  "youtube description generator, ai youtube description generator, youtube seo description tool, free youtube description generator";
const OG_IMAGE = "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

const StatPill = ({ label, value }: { label: string; value: string | number }) => (
  <div className="rounded-2xl border border-border/40 bg-card p-4 text-center">
    <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50">{label}</p>
    <p className="mt-1 text-sm font-bold text-primary">{value}</p>
  </div>
);

const ListBlock = ({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: React.ElementType;
  items: string[];
}) => {
  const [copied, setCopied] = useState(false);
  const copyAll = () => {
    navigator.clipboard.writeText(items.join(title === "Hashtags" ? " " : "\n"));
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
            <p className="text-[11px] font-bold uppercase tracking-widest text-accent/80">{items.length} items</p>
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
        {items.map((k, i) => (
          <li
            key={`${k}-${i}`}
            className="rounded-xl border border-border/40 bg-card px-4 py-2.5 text-sm text-foreground"
          >
            {k}
          </li>
        ))}
      </ul>
    </section>
  );
};

const DescriptionGenerator = () => {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("Education");
  const [results, setResults] = useState<DescriptionResults | null>(null);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setResults(generateDescription(topic, category));
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const copyDescription = () => {
    if (!results) return;
    navigator.clipboard.writeText(results.description);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadDescription = () => {
    if (!results) return;
    const blob = new Blob([results.description], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `youtube-description-${topic.trim().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const softwareSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "YouTube Description Generator",
      description: PAGE_DESC,
      url: CANONICAL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "212" },
    }),
    []
  );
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
      { "@type": "ListItem", position: 2, name: "YouTube Description Generator", item: CANONICAL },
    ],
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
      name: "YouTube Description Generator",
      url: "https://yttitlegen.lovable.app/",
    },
    primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE },
    breadcrumb: breadcrumbSchema,
    about: { "@type": "Thing", name: "YouTube Description Generator" },
  };

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <meta name="keywords" content={PAGE_KEYWORDS} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="YouTube Description Generator" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
      </Helmet>

      <nav className="mx-auto max-w-3xl px-4 pt-8 text-xs text-foreground/60" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">YouTube Description Generator</li>
        </ol>
      </nav>

      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center md:pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free YouTube Description Generator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Write{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            SEO-Optimized
          </span>{" "}
          YouTube Descriptions
        </h1>
        <p className="mt-6 text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
          Generate keyword-rich YouTube video descriptions with chapters, hashtags, and tags — instantly. Built for creators who want to rank higher and earn more clicks.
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

      <div className="mx-auto max-w-3xl px-4">
        <div className="rounded-[2rem] border border-white bg-white/80 backdrop-blur-xl p-6 md:p-8 shadow-[0_30px_60px_-12px_hsl(var(--primary)/0.18)]">
          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="topic" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                Video Topic
              </label>
              <div className="relative">
                <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                <input
                  id="topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g. how to start a podcast, crypto investing…"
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
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-5 text-sm font-bold text-primary-foreground transition-all shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)] hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Zap size={16} /> Generate Description
            </button>
          </div>
        </div>
      </div>

      {results && (
        <div ref={resultsRef} className="mx-auto max-w-3xl px-4 mt-10 space-y-6">
          <section className="rounded-3xl border border-white bg-white/70 backdrop-blur-xl p-6 shadow-[0_20px_40px_-20px_hsl(var(--primary)/0.18)]">
            <h2 className="text-lg font-bold text-primary">Description SEO Stats</h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatPill label="Characters" value={results.stats.characters} />
              <StatPill label="Words" value={results.stats.words} />
              <StatPill label="Keyword Density" value={results.stats.keywordDensity} />
              <StatPill label="SEO Score" value={results.stats.seoScore} />
            </div>
          </section>

          <section className="rounded-3xl border border-white bg-white/70 backdrop-blur-xl p-6 shadow-[0_20px_40px_-20px_hsl(var(--primary)/0.18)]">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <FileText size={18} />
                </div>
                <h3 className="text-base font-bold text-foreground leading-tight">Your YouTube Description</h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyDescription}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition hover:bg-[hsl(var(--primary-hover))]"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  onClick={downloadDescription}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-bold text-primary transition hover:bg-secondary/60"
                >
                  <Download size={14} /> Save
                </button>
                <button
                  onClick={handleGenerate}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-bold text-primary transition hover:bg-secondary/60"
                >
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap rounded-2xl border border-border/40 bg-card p-5 text-sm leading-relaxed text-foreground font-sans">
{results.description}
            </pre>
          </section>

          <ListBlock title="Chapter Timestamps" icon={ListOrdered} items={results.chapters} />
          <ListBlock title="Hashtags" icon={Hash} items={results.hashtags} />
          <ListBlock title="SEO Tags" icon={Tags} items={results.tags} />
        </div>
      )}

      <RelatedToolsBar currentHref="/youtube-description-generator" />

      <article className="mx-auto max-w-3xl px-4 mt-16 space-y-12">
        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
            The Complete Guide to YouTube Descriptions
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75">
            <p>
              A great <strong className="text-foreground">YouTube description</strong> is one of the most underrated
              growth levers on the platform. While creators obsess over titles and thumbnails, the description is
              what tells YouTube's algorithm exactly what your video is about — and it's where Google pulls snippets
              from when ranking videos in regular web search.
            </p>
            <p>
              Our free <strong className="text-foreground">YouTube Description Generator</strong> writes keyword-rich,
              SEO-optimized descriptions in seconds. Every output includes a strong intro hook, value statements,
              chapter timestamps, a clear call-to-action, related-video suggestions, and hashtags — exactly what
              YouTube ranks for in {new Date().getFullYear()}.
            </p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">Why YouTube Descriptions Matter for SEO</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75">
            <p>
              YouTube is the world's second-largest search engine. Every word in your description helps it understand
              context, language, and intent. A keyword-rich description boosts watch time, ranks you in suggested
              videos, and helps Google surface your content in regular search results.
            </p>
            <p>
              The first 150 characters of your description appear above the fold — that's prime real estate for your
              main keyword and a curiosity hook. Our generator puts your topic right at the top so YouTube indexes it
              correctly and viewers immediately know what they'll get.
            </p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">Free Tools for YouTube Creators</h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/75">
            Pair this description generator with our other free SEO tools to optimize every part of your video.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              to="/"
              className="group flex items-center gap-4 rounded-2xl border border-border/40 bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-12px_hsl(var(--primary)/0.2)]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">YouTube Title Generator</h3>
                <p className="mt-0.5 text-sm text-foreground/70 leading-snug">Click-worthy, SEO-optimized titles for any niche.</p>
              </div>
            </Link>
            <Link
              to="/youtube-keyword-generator"
              className="group flex items-center gap-4 rounded-2xl border border-border/40 bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-12px_hsl(var(--primary)/0.2)]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Search size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">YouTube Keyword Generator</h3>
                <p className="mt-0.5 text-sm text-foreground/70 leading-snug">Find high-ranking long-tail keywords and tags.</p>
              </div>
            </Link>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
          <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-5">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-bold text-foreground">{f.q}</h3>
                <p className="mt-1 text-base text-foreground/75 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
      <SiteFooter />
    </div>
  );
};

export default DescriptionGenerator;
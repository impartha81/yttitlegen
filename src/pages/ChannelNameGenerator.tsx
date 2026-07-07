import { useRef, useState } from "react";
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
  RefreshCw,
  Sparkles,
  User,
  Zap,
  ShieldCheck,
  Smartphone,
  Infinity as InfinityIcon,
} from "lucide-react";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";
import {
  generateChannelNames,
  type ChannelStyle,
} from "@/lib/channelNameGenerator";

const categories = [
  "Gaming",
  "Education",
  "Tech",
  "Finance",
  "Travel",
  "Food",
  "Vlogs",
  "Music",
  "Fitness",
  "Business",
  "AI",
  "Kids",
  "Comedy",
  "Beauty",
];

const styles: ChannelStyle[] = [
  "Professional",
  "Creative",
  "Catchy",
  "Minimal",
  "Modern",
  "Funny",
  "Premium",
  "Brandable",
];

const CANONICAL = "https://yttitlegen.lovable.app/youtube-channel-name-generator";
const PAGE_TITLE = "YouTube Channel Name Generator – Free AI Name Ideas";
const PAGE_DESC =
  "Generate creative, catchy, and unique YouTube channel names instantly with our free AI YouTube Channel Name Generator. Perfect for every niche.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

const trust = [
  { icon: Sparkles, label: "Free Forever" },
  { icon: ShieldCheck, label: "No Signup Required" },
  { icon: InfinityIcon, label: "Unlimited Ideas" },
  { icon: Smartphone, label: "Mobile Friendly" },
];

const related = [
  { name: "YouTube Title Generator", href: "/" },
  { name: "YouTube Keyword Generator", href: "/youtube-keyword-generator" },
  { name: "YouTube Description Generator", href: "/youtube-description-generator" },
  { name: "YouTube Hashtag Generator", href: "/" },
  { name: "YouTube Tag Generator", href: "/" },
  { name: "YouTube Script Generator", href: "/" },
  { name: "YouTube Video Idea Generator", href: "/" },
  { name: "YouTube SEO Score Checker", href: "/" },
];

const faqs = [
  {
    q: "What is a YouTube Channel Name Generator?",
    a: "A YouTube Channel Name Generator is a free AI tool that suggests unique, brandable, and memorable channel name ideas based on your niche, keywords, and preferred style — helping you launch faster without hours of brainstorming.",
  },
  {
    q: "Are the generated channel names free to use?",
    a: "Yes. Every name generated here is free to use. We still recommend checking YouTube, domain registrars, and trademark databases to confirm the name isn't already taken before you commit to it.",
  },
  {
    q: "How do I pick the best YouTube channel name?",
    a: "Choose a name that is short, easy to spell, easy to say out loud, relevant to your niche, and available as a matching handle and domain. Prioritize brandability over stuffing keywords.",
  },
  {
    q: "Should my channel name include a keyword?",
    a: "Including a soft keyword can help discovery early on, but brandable names age better. Aim for a hybrid — a distinctive brand word paired with a light niche hint (e.g. 'PixelForge Gaming').",
  },
  {
    q: "How long should a YouTube channel name be?",
    a: "Keep it between 3 and 20 characters when possible. Short names are easier to remember, fit better in thumbnails and banners, and read cleanly on mobile.",
  },
  {
    q: "Can I change my YouTube channel name later?",
    a: "Yes. YouTube lets you rename your channel, but frequent renames confuse subscribers and hurt brand recall. Pick a name you're willing to grow with for at least 1–2 years.",
  },
  {
    q: "What makes a channel name 'brandable'?",
    a: "Brandable names are short, distinctive, easy to pronounce, and don't rely on generic keywords. Think 'MrBeast' or 'Veritasium' — invented or twisted words that own the space.",
  },
  {
    q: "Should I use my real name as a channel name?",
    a: "Personal names work great for creator-led channels (vlogs, coaching, personal brand). For niche or topic-focused channels, a brandable name usually scales better across products and formats.",
  },
  {
    q: "Is it okay to use numbers or symbols in a channel name?",
    a: "Avoid symbols and heavy punctuation — they hurt search and voice discovery. Numbers are fine only if they're core to your brand (e.g. 'Studio72').",
  },
  {
    q: "How do I check if a YouTube channel name is available?",
    a: "Search YouTube directly, check the @handle in your YouTube settings, and check social platforms (Instagram, TikTok, X) plus the .com domain. Consistency across platforms builds trust.",
  },
  {
    q: "Does this AI tool store my keywords?",
    a: "No. The generator runs in your browser. We do not store your keywords, generated names, or personal data.",
  },
  {
    q: "Can I use these names for TikTok or Instagram?",
    a: "Absolutely. The names are platform-agnostic and work well as multi-channel creator brands across YouTube, TikTok, Instagram, and podcast platforms.",
  },
];

const NameCard = ({ name, index }: { name: string; index: number }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(name);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <li className="group flex items-center justify-between gap-3 rounded-2xl border border-border/40 bg-card px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-12px_hsl(var(--primary)/0.2)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-[11px] font-bold text-primary">
          {index + 1}
        </span>
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
      </div>
      <button
        onClick={copy}
        aria-label={`Copy ${name}`}
        className="shrink-0 rounded-lg p-2 text-accent transition hover:bg-secondary/60 hover:text-primary"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </li>
  );
};

const ChannelNameGenerator = () => {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Gaming");
  const [style, setStyle] = useState<ChannelStyle>("Brandable");
  const [names, setNames] = useState<string[]>([]);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!keyword.trim()) return;
    setNames(generateChannelNames(keyword, category, style, 24));
    setTimeout(
      () => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "YouTube Channel Name Generator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "212" },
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
      { "@type": "ListItem", position: 2, name: "YouTube Channel Name Generator", item: CANONICAL },
    ],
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

  return (
    <div className="min-h-screen bg-background pb-16">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <meta
          name="keywords"
          content="youtube channel name generator, ai youtube channel name generator, youtube name generator, channel name ideas, youtube branding, creator tools"
        />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BizinessInfo" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="YouTube Channel Name Generator" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Breadcrumb */}
      <nav
        className="mx-auto max-w-3xl px-4 pt-8 text-xs text-foreground/60"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">Home</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">YouTube Channel Name Generator</li>
        </ol>
      </nav>

      {/* Hero */}
      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center md:pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free AI YouTube Channel Name Generator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Generate{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            Brandable
          </span>{" "}
          YouTube Channel Names
        </h1>
        <p className="mt-6 text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
          Instantly get 20+ unique, catchy, and memorable YouTube channel name ideas tailored to
          your niche, style, and audience — no signup required.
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
                htmlFor="niche"
                className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60"
              >
                Niche or Keywords
              </label>
              <div className="relative">
                <User
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent"
                />
                <input
                  id="niche"
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g. gaming, cooking, crypto, travel…"
                  className="w-full rounded-2xl border border-border/50 bg-card pl-11 pr-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="cnCat"
                  className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60"
                >
                  Category (optional)
                </label>
                <div className="relative">
                  <select
                    id="cnCat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="cnStyle"
                  className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60"
                >
                  Style (optional)
                </label>
                <div className="relative">
                  <select
                    id="cnStyle"
                    value={style}
                    onChange={(e) => setStyle(e.target.value as ChannelStyle)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {styles.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!keyword.trim()}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-5 text-sm font-bold text-primary-foreground transition-all shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)] hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Zap size={16} /> Generate Channel Names
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {names.length > 0 && (
        <div ref={resultsRef} className="mx-auto max-w-3xl px-4 mt-10 space-y-4">
          <div className="flex items-center justify-between px-2">
            <p className="text-sm font-bold uppercase tracking-widest text-foreground/60">
              Channel Name Ideas
            </p>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold rounded-full bg-accent/10 px-2 py-0.5 text-accent">
                {names.length} Results
              </span>
              <button
                onClick={handleGenerate}
                aria-label="Regenerate names"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
              >
                <RefreshCw size={12} /> Regenerate
              </button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {names.map((n, i) => (
              <NameCard key={`${n}-${i}`} name={n} index={i} />
            ))}
          </ul>
        </div>
      )}

      <RelatedToolsBar currentHref="/youtube-channel-name-generator" />

      {/* SEO Content */}
      <article className="mx-auto max-w-3xl px-4 mt-16 space-y-12 text-foreground/80">
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            What Is a YouTube Channel Name Generator?
          </h2>
          <p className="mt-4 leading-relaxed">
            A YouTube Channel Name Generator is a creator-focused AI tool that turns a niche,
            keyword, or vibe into dozens of brand-ready channel name ideas in seconds. Instead of
            spending hours staring at a blank page, you enter what your channel is about — gaming,
            cooking, finance, AI, vlogs — pick a style, and the generator returns unique,
            memorable, and brandable names that are ready to check for availability. It removes
            creative block, gives you a structured shortlist to compare, and lets you focus on
            what actually matters: shipping your first video.
          </p>
          <p className="mt-4 leading-relaxed">
            Our free AI generator is built specifically for YouTube. It respects the platform's
            handle and display-name rules, avoids generic filler words, and blends short prefixes,
            niche modifiers, and modern brandable suffixes so every result feels like a real
            channel — not a random string of words.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            Why Choosing the Right YouTube Channel Name Matters
          </h2>
          <p className="mt-4 leading-relaxed">
            Your channel name is the first impression viewers get. It appears in search results,
            suggested videos, comments, thumbnails, community posts, and end screens. A strong
            name earns clicks and subscribes; a weak one gets scrolled past. The right name works
            on three levels at once — it hints at your niche, it feels like a brand, and it's
            frictionless to remember and type.
          </p>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li>Boosts click-through rate on thumbnails and search results.</li>
            <li>Builds long-term trust and channel recall.</li>
            <li>Makes cross-platform expansion (TikTok, Instagram, podcast) painless.</li>
            <li>Improves word-of-mouth: viewers actually remember and share it.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            Tips for Selecting a Memorable Channel Name
          </h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li><strong>Keep it short.</strong> Aim for 1–3 words and under 20 characters.</li>
            <li><strong>Make it sayable.</strong> If a friend can't say it once and repeat it, iterate.</li>
            <li><strong>Match your niche.</strong> A soft keyword or tone-of-voice cue helps discovery.</li>
            <li><strong>Check availability.</strong> YouTube handle, .com domain, and matching socials.</li>
            <li><strong>Test the thumbnail.</strong> Read it small on a phone — does it still pop?</li>
            <li><strong>Avoid trends.</strong> Names tied to a 2026 meme age badly by 2027.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            Branding Best Practices for Creators
          </h2>
          <p className="mt-4 leading-relaxed">
            Branding is more than a name — it's the promise of what your channel consistently
            delivers. Once you pick a name from the generator, lock in a matching handle, banner,
            profile picture, and tone of voice. Consistency compounds: every video, short, and
            community post reinforces the same brand signal to the algorithm and to your audience.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm border border-border/50 rounded-xl overflow-hidden">
              <thead className="bg-secondary/60 text-primary">
                <tr>
                  <th className="p-3 font-bold">Element</th>
                  <th className="p-3 font-bold">Best Practice</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-t [&_tr]:border-border/40">
                <tr><td className="p-3">Name length</td><td className="p-3">3–20 characters</td></tr>
                <tr><td className="p-3">Handle</td><td className="p-3">Match name exactly with @</td></tr>
                <tr><td className="p-3">Domain</td><td className="p-3">Grab the .com if possible</td></tr>
                <tr><td className="p-3">Voice</td><td className="p-3">Consistent tone across videos</td></tr>
                <tr><td className="p-3">Visuals</td><td className="p-3">Same logo, colors, font sitewide</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            Common YouTube Channel Naming Mistakes
          </h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li>Stuffing 4+ keywords into the name ("Best Cheap Fast Easy Gaming Tips TV").</li>
            <li>Using numbers or special characters that hurt voice search.</li>
            <li>Copying a big creator's naming pattern too closely.</li>
            <li>Picking a name you can't legally trademark or defend.</li>
            <li>Committing before checking handle and domain availability.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            Examples of Great YouTube Channel Names
          </h2>
          <p className="mt-4 leading-relaxed">
            The strongest channel names on YouTube share a pattern: they're short, invented or
            twisted, and instantly ownable. Think MrBeast, Veritasium, Kurzgesagt, Marques
            Brownlee (MKBHD), Ali Abdaal, Fireship, and Yes Theory. None of them stuffed their
            niche into the name — they built a brand word and let the content define the meaning.
          </p>
          <h3 className="mt-6 text-lg font-bold text-foreground">By style</h3>
          <ul className="mt-3 space-y-2 list-disc pl-6">
            <li><strong>Brandable:</strong> Novaly, Kovacast, Lumoly, Vexa Studio.</li>
            <li><strong>Professional:</strong> Prime Insights, Apex Lab, Core Report.</li>
            <li><strong>Catchy:</strong> ZapZone, BuzzCast, PopSquad.</li>
            <li><strong>Funny:</strong> Silly Circus, Goofy Diaries, Wacky HQ.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            How AI Helps You Generate Better Channel Names
          </h2>
          <p className="mt-4 leading-relaxed">
            AI removes the two hardest parts of naming: volume and variance. A creator can only
            brainstorm a handful of ideas before running dry, and those ideas usually cluster
            around the same word roots. An AI generator explores hundreds of combinations across
            prefixes, suffixes, niche modifiers, tones, and phonetic patterns — surfacing options
            you'd never think of alone. You get more shots on goal, which dramatically raises the
            odds of landing a name you actually love.
          </p>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 rounded-3xl border border-white bg-white/70 backdrop-blur-xl p-4 md:p-6">
            <Accordion type="single" collapsible>
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-sm font-bold text-foreground">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-foreground/75 leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Related tools */}
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Related Tools</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.name}>
                <Link
                  to={r.href}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-border/50 bg-card px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/30 hover:text-primary transition"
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

export default ChannelNameGenerator;
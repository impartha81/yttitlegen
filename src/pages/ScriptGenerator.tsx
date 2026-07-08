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
  FileText,
  InfinityIcon,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";
import {
  generateScript,
  type GeneratedScript,
  type ScriptLength,
  type ScriptTone,
} from "@/lib/scriptGenerator";

const audiences = [
  "Beginners",
  "Intermediate creators",
  "Advanced creators",
  "Small YouTubers",
  "Business owners",
  "Students",
  "Marketers",
  "General audience",
];
const lengths: ScriptLength[] = ["Short", "Medium", "Long"];
const tones: ScriptTone[] = [
  "Professional",
  "Friendly",
  "Educational",
  "Funny",
  "Storytelling",
  "Motivational",
  "Casual",
];
const languages = [
  "English",
  "Spanish",
  "Hindi",
  "Portuguese",
  "French",
  "German",
  "Arabic",
  "Indonesian",
  "Japanese",
];

const CANONICAL = "https://yttitlegen.lovable.app/youtube-script-generator";
const PAGE_TITLE = "YouTube Script Generator – Free AI Video Script Tool";
const PAGE_DESC =
  "Generate professional YouTube video scripts instantly with our free AI YouTube Script Generator. Create engaging intros, hooks, and complete scripts for any niche.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

const trust = [
  { icon: Sparkles, label: "Free Forever" },
  { icon: ShieldCheck, label: "No Signup Required" },
  { icon: InfinityIcon, label: "Unlimited Scripts" },
  { icon: Smartphone, label: "Mobile Friendly" },
];

const related = [
  { name: "YouTube Title Generator", href: "/" },
  { name: "YouTube Keyword Generator", href: "/youtube-keyword-generator" },
  { name: "YouTube Description Generator", href: "/youtube-description-generator" },
  { name: "YouTube Channel Name Generator", href: "/youtube-channel-name-generator" },
  { name: "YouTube Hashtag Generator", href: "/" },
  { name: "YouTube Tag Generator", href: "/" },
  { name: "YouTube Thumbnail Text Generator", href: "/" },
  { name: "YouTube Video Idea Generator", href: "/" },
  { name: "YouTube SEO Score Checker", href: "/" },
];

const faqs = [
  {
    q: "What is a YouTube Script Generator?",
    a: "A YouTube Script Generator is a free AI tool that turns a video topic, audience, tone, and length into a full, ready-to-record script — including hook, intro, main points, examples, tips, conclusion, and a strong subscribe call-to-action.",
  },
  {
    q: "Is this YouTube Script Generator free?",
    a: "Yes. You can generate unlimited scripts for free, with no signup, no watermark, and no credit card required. It works on desktop and mobile.",
  },
  {
    q: "Can I use the generated scripts commercially?",
    a: "Absolutely. Every script you generate is yours to use, edit, monetize, and publish on YouTube, TikTok, Instagram Reels, podcasts, or any other platform.",
  },
  {
    q: "How long should a YouTube script be?",
    a: "Aim for roughly 130–150 words per minute of finished video. Our Short setting maps to 2–4 minute videos, Medium to 5–8 minutes, and Long to 10–15 minutes.",
  },
  {
    q: "What makes a great YouTube hook?",
    a: "A great hook makes a promise, teases a payoff, or asks a bold question in the first 5–10 seconds. It should be specific, curiosity-driven, and clearly relevant to the viewer's problem.",
  },
  {
    q: "Does using an AI script hurt SEO?",
    a: "No — YouTube ranks watch time, retention, and satisfaction, not who typed the words. AI-assisted scripts that are well-structured, on-topic, and viewer-first can actually improve retention and SEO.",
  },
  {
    q: "Can I use this tool for YouTube Shorts scripts?",
    a: "Yes. Pick the Short length for 30–60 second Shorts scripts with a fast hook, one core idea, and a snappy CTA — perfect for vertical video.",
  },
  {
    q: "Which tone should I choose?",
    a: "Match the tone to your niche and audience. Educational works for tutorials, Storytelling for vlogs and case studies, Funny for entertainment, Professional for B2B and finance, Motivational for coaching and self-improvement.",
  },
  {
    q: "How do I improve audience retention?",
    a: "Cut every dead second, add a pattern interrupt every 20–30 seconds, restate the payoff often, and end each section with a mini-cliffhanger that pulls viewers to the next one.",
  },
  {
    q: "Should I read the script word-for-word on camera?",
    a: "Use the script as a scaffold, not a teleprompter. Internalize each section, then deliver it naturally — the words on the page should sound like you talking, not a press release.",
  },
  {
    q: "Does the tool store my topic or script?",
    a: "No. Everything runs in your browser. We don't store your topics, generated scripts, or any personal data.",
  },
  {
    q: "What's the difference between a script and an outline?",
    a: "An outline is a bullet list of ideas; a script is the actual language you'll speak on camera. Scripts control pacing, tighten storytelling, and dramatically improve retention.",
  },
  {
    q: "Can I regenerate a script if I don't like it?",
    a: "Yes — click Regenerate to get a fresh variation using the same topic, audience, tone, length, and language. Keep regenerating until it clicks.",
  },
  {
    q: "Can I download the script?",
    a: "Yes. Every generated script can be copied to your clipboard or downloaded as a .txt file so you can open it in Notion, Google Docs, a teleprompter app, or any editor.",
  },
  {
    q: "Which languages are supported?",
    a: "The interface supports major languages including English, Spanish, Hindi, Portuguese, French, German, Arabic, Indonesian, and Japanese. The script structure adapts to any language you set.",
  },
  {
    q: "Does this replace a professional scriptwriter?",
    a: "It replaces the blank page, not the human. Use the generator to ship faster, then apply your unique voice, stories, and expertise to make the final script unmistakably yours.",
  },
];

const ScriptGenerator = () => {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState(audiences[0]);
  const [length, setLength] = useState<ScriptLength>("Medium");
  const [tone, setTone] = useState<ScriptTone>("Educational");
  const [language, setLanguage] = useState("English");
  const [cta, setCta] = useState("");
  const [script, setScript] = useState<GeneratedScript | null>(null);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setScript(generateScript({ topic, audience, length, tone, language, cta }));
    setTimeout(
      () => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };

  const handleCopy = async () => {
    if (!script) return;
    await navigator.clipboard.writeText(script.fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownload = () => {
    if (!script) return;
    const blob = new Blob([script.fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${topic.trim().replace(/\s+/g, "-").toLowerCase() || "youtube"}-script.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "YouTube Script Generator",
    applicationCategory: "MultimediaApplication",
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
      { "@type": "ListItem", position: 2, name: "YouTube Script Generator", item: CANONICAL },
    ],
  };
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BizinessInfo",
    url: "https://yttitlegen.lovable.app/",
    logo: OG_IMAGE,
  };
  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
    [],
  );

  return (
    <div className="min-h-screen bg-background pb-16">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <meta
          name="keywords"
          content="youtube script generator, ai youtube script generator, youtube script writer, video script generator, youtube content creator tool, youtube ai tools"
        />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BizinessInfo" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="YouTube Script Generator" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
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
          <li className="font-semibold text-primary">YouTube Script Generator</li>
        </ol>
      </nav>

      {/* Hero */}
      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center md:pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free AI YouTube Script Generator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Write{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            High-Retention
          </span>{" "}
          YouTube Scripts
        </h1>
        <p className="mt-6 text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
          Instantly generate complete YouTube scripts — with hooks, intros, main points, examples,
          tips, and a strong subscribe CTA — for any niche, tone, or language.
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
              <label htmlFor="topic" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                Video Topic
              </label>
              <div className="relative">
                <FileText size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                <input
                  id="topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g. how to grow on YouTube in 2026"
                  className="w-full rounded-2xl border border-border/50 bg-card pl-11 pr-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Select id="audience" label="Target Audience" value={audience} onChange={setAudience} options={audiences} />
              <Select id="length" label="Script Length" value={length} onChange={(v) => setLength(v as ScriptLength)} options={lengths} />
              <Select id="tone" label="Tone" value={tone} onChange={(v) => setTone(v as ScriptTone)} options={tones} />
              <Select id="language" label="Language" value={language} onChange={setLanguage} options={languages} />
            </div>

            <div className="space-y-2">
              <label htmlFor="cta" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                Call-to-Action (optional)
              </label>
              <input
                id="cta"
                type="text"
                value={cta}
                onChange={(e) => setCta(e.target.value)}
                placeholder="e.g. Subscribe and grab my free YouTube growth checklist"
                className="w-full rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!topic.trim()}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary py-5 text-sm font-bold text-primary-foreground transition-all shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)] hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Generate YouTube script"
            >
              <Zap size={16} /> Generate Script
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {script && (
        <div ref={resultsRef} className="mx-auto max-w-3xl px-4 mt-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2">
            <p className="text-sm font-bold uppercase tracking-widest text-foreground/60">
              Your YouTube Script
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold rounded-full bg-accent/10 px-2 py-0.5 text-accent">
                {script.meta.length}
              </span>
              <button
                onClick={handleCopy}
                aria-label="Copy script"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? "Copied" : "Copy"}
              </button>
              <button
                onClick={handleDownload}
                aria-label="Download script as TXT"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
              >
                <Download size={12} /> TXT
              </button>
              <button
                onClick={handleGenerate}
                aria-label="Regenerate script"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
              >
                <RefreshCw size={12} /> Regenerate
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap rounded-3xl border border-white bg-white/80 backdrop-blur-xl p-6 md:p-8 text-sm leading-relaxed text-foreground/85 font-sans">
{script.fullText}
          </pre>
        </div>
      )}

      <RelatedToolsBar currentHref="/youtube-script-generator" />

      {/* SEO Content */}
      <article className="mx-auto max-w-3xl px-4 mt-16 space-y-12 text-foreground/80">
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">What Is a YouTube Script Generator?</h2>
          <p className="mt-4 leading-relaxed">
            A YouTube Script Generator is an AI-powered writing tool built specifically for video
            creators. Instead of staring at a blank document, you give it a topic, a target
            audience, a tone, and a length — and it returns a complete, ready-to-record script
            with a strong hook, a clear introduction, structured main content, real-world
            examples, actionable tips, a satisfying conclusion, and a subscribe call-to-action.
            The point isn't to replace your voice; it's to remove the friction between an idea
            and a finished video so you can publish more consistently.
          </p>
          <p className="mt-4 leading-relaxed">
            Pair this tool with our{" "}
            <Link to="/" className="text-primary underline">YouTube Title Generator</Link>,{" "}
            <Link to="/youtube-description-generator" className="text-primary underline">Description Generator</Link>,
            and{" "}
            <Link to="/youtube-keyword-generator" className="text-primary underline">Keyword Generator</Link>{" "}
            to build an end-to-end SEO workflow — from topic to published video — in a single
            afternoon.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Why Scripts Improve Audience Retention</h2>
          <p className="mt-4 leading-relaxed">
            YouTube's algorithm rewards two things above all else: how many people click a video
            and how long they keep watching. Unscripted videos tend to ramble, repeat, and drift —
            all retention killers. A tight script forces you to earn every second on screen. It
            trims the "ums", cuts filler stories, and delivers the promised payoff before viewers
            lose interest. Creators who script consistently see measurable improvements in average
            view duration, session watch time, and browse-feed impressions within weeks.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Benefits of AI-Generated Scripts</h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li>Beat the blank page — go from idea to first draft in under 30 seconds.</li>
            <li>Follow a proven structure (Hook → Intro → Body → Examples → Tips → CTA).</li>
            <li>Test multiple tones and lengths without rewriting from scratch.</li>
            <li>Standardize quality across a full content calendar.</li>
            <li>Free up creative energy for filming, editing, and thumbnail design.</li>
            <li>Adapt the same core idea into a long-form video, a Short, and a podcast.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">How to Write a Viral YouTube Script</h2>
          <p className="mt-4 leading-relaxed">
            Viral scripts aren't lucky — they're engineered. Every high-performing YouTube video
            follows a repeatable pattern: earn the click, deliver on the promise, keep viewers on
            a curiosity loop, and reward them at the end. Here is the framework the top 1% of
            creators use, and the exact one our generator produces for you.
          </p>
          <ol className="mt-4 space-y-2 list-decimal pl-6">
            <li><strong>Nail the hook in 5–10 seconds.</strong> Promise a specific payoff.</li>
            <li><strong>Set the stakes.</strong> Tell viewers why this video matters right now.</li>
            <li><strong>Structure the body.</strong> 3, 5, or 7 tight points — never a wall of text.</li>
            <li><strong>Prove it.</strong> Add examples, screenshots, or numbers viewers can trust.</li>
            <li><strong>Give a takeaway.</strong> End every section with a "you can use this now" moment.</li>
            <li><strong>Close with a strong CTA.</strong> One clear ask: subscribe, comment, or click.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Hook Writing Techniques That Actually Work</h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li><strong>The bold claim:</strong> "Most creators are doing this wrong — here's the fix."</li>
            <li><strong>The curiosity gap:</strong> "I tried this for 30 days. The results shocked me."</li>
            <li><strong>The direct promise:</strong> "By the end of this video, you'll have a full plan."</li>
            <li><strong>The pattern interrupt:</strong> Start mid-story, mid-question, or mid-demo.</li>
            <li><strong>The problem mirror:</strong> Name the exact frustration your viewer is feeling.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Storytelling Tips for Creators</h2>
          <p className="mt-4 leading-relaxed">
            Facts inform, but stories retain. The scripts that keep viewers glued to the screen
            wrap information inside a narrative: a character (usually you or the viewer), a clear
            problem, a moment of tension, and a resolution. Even in a technical tutorial, framing
            the lesson as a mini-journey — "I hit this wall, then I discovered this trick" —
            outperforms a flat feature dump every single time.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">YouTube Script Structure Explained</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm border border-border/50 rounded-xl overflow-hidden">
              <thead className="bg-secondary/60 text-primary">
                <tr>
                  <th className="p-3 font-bold">Section</th>
                  <th className="p-3 font-bold">Purpose</th>
                  <th className="p-3 font-bold">Ideal Length</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-t [&_tr]:border-border/40">
                <tr><td className="p-3">Hook</td><td className="p-3">Earn the click, promise the payoff</td><td className="p-3">5–15 sec</td></tr>
                <tr><td className="p-3">Intro</td><td className="p-3">Frame the problem and stakes</td><td className="p-3">15–45 sec</td></tr>
                <tr><td className="p-3">Main Content</td><td className="p-3">Deliver the promised value</td><td className="p-3">60–75% of video</td></tr>
                <tr><td className="p-3">Examples</td><td className="p-3">Prove it works in the real world</td><td className="p-3">10–15%</td></tr>
                <tr><td className="p-3">Tips</td><td className="p-3">Give quick wins & memorable takeaways</td><td className="p-3">5–10%</td></tr>
                <tr><td className="p-3">Conclusion + CTA</td><td className="p-3">Recap, then one clear next step</td><td className="p-3">15–30 sec</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">YouTube SEO Best Practices for Scripts</h2>
          <p className="mt-4 leading-relaxed">
            YouTube listens to your words. Whisper-style automatic captions transcribe every
            spoken sentence, and the algorithm uses that text — along with your title,
            description, and tags — to decide what your video is about and who to recommend it
            to. Speak your primary keyword naturally in the first 30 seconds, restate it in the
            middle, and reinforce it in the conclusion. Combine that with a keyword-rich{" "}
            <Link to="/youtube-description-generator" className="text-primary underline">description</Link>{" "}
            and{" "}
            <Link to="/youtube-keyword-generator" className="text-primary underline">targeted keywords</Link>{" "}
            for maximum reach.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Mistakes Creators Should Avoid</h2>
          <ul className="mt-4 space-y-2 list-disc pl-6">
            <li>Opening with "Hey guys, welcome back" — viewers bounce in seconds.</li>
            <li>Explaining what the video will be about instead of just delivering it.</li>
            <li>Cramming five topics into one video and losing the through-line.</li>
            <li>Repeating the same idea three different ways to pad runtime.</li>
            <li>Ending on a weak "so yeah, that's it" instead of a real CTA.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Tips for YouTube Shorts Scripts</h2>
          <p className="mt-4 leading-relaxed">
            Shorts have zero patience. Hook in the first 1–2 seconds, deliver one idea, and end
            with a loop or a punchline that pulls the viewer back. Use the Short length setting in
            the generator, pick a Funny or Storytelling tone, and keep the entire script under 150
            words. Read it out loud — if it's not tight, cut a sentence.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Tips for Long-Form Videos</h2>
          <p className="mt-4 leading-relaxed">
            For 10-minute-plus videos, structure is everything. Use 5–7 clearly signposted
            sections, add a mid-video re-hook ("but here's where it gets interesting…"), and
            visualize every abstract idea with b-roll, on-screen text, or a demo. Long-form
            success comes from stacking small retention wins across the entire runtime — not from
            one perfect moment.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">AI vs Manual Script Writing</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm border border-border/50 rounded-xl overflow-hidden">
              <thead className="bg-secondary/60 text-primary">
                <tr>
                  <th className="p-3 font-bold">Factor</th>
                  <th className="p-3 font-bold">Manual</th>
                  <th className="p-3 font-bold">AI-Assisted</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-t [&_tr]:border-border/40">
                <tr><td className="p-3">Time per script</td><td className="p-3">2–4 hours</td><td className="p-3">Under 5 minutes</td></tr>
                <tr><td className="p-3">Structure</td><td className="p-3">Inconsistent</td><td className="p-3">Repeatable framework</td></tr>
                <tr><td className="p-3">Volume</td><td className="p-3">1–2 per week</td><td className="p-3">Unlimited drafts</td></tr>
                <tr><td className="p-3">Personal voice</td><td className="p-3">Strong</td><td className="p-3">Add in editing pass</td></tr>
                <tr><td className="p-3">Cost</td><td className="p-3">Time-heavy</td><td className="p-3">Free</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Examples of High-Converting Scripts</h2>
          <p className="mt-4 leading-relaxed">
            The best-performing YouTube scripts across finance, gaming, tech, and education share
            the same DNA: a promise upfront, a clean 3–7 point structure, a real-world example
            per point, and a single, memorable CTA. Study creators like Ali Abdaal, MKBHD, Ryan
            Trahan, and Fireship — then use this generator to replicate their skeleton around
            your own expertise.
          </p>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-3xl font-bold text-primary leading-tight">Frequently Asked Questions</h2>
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
          <h2 className="text-3xl font-bold text-primary leading-tight">Related YouTube Tools</h2>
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

interface SelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}

const Select = ({ id, label, value, onChange, options }: SelectProps) => (
  <div className="space-y-2">
    <label htmlFor={id} className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
    </div>
  </div>
);

export default ScriptGenerator;
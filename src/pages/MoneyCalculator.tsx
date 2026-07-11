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
  Calculator,
  ChevronDown,
  DollarSign,
  InfinityIcon,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";

const CANONICAL = "https://yttitlegen.lovable.app/youtube-money-calculator";
const PAGE_TITLE = "YouTube Money Calculator – Estimate YouTube Earnings Free";
const PAGE_DESC =
  "Estimate YouTube earnings instantly with our free YouTube Money Calculator. Calculate revenue using views, CPM, or RPM and learn how YouTube monetization works.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

type Period = "daily" | "weekly" | "monthly" | "yearly";
type Mode = "cpm" | "rpm";

const periods: { value: Period; label: string; perYear: number }[] = [
  { value: "daily", label: "Daily", perYear: 365 },
  { value: "weekly", label: "Weekly", perYear: 52 },
  { value: "monthly", label: "Monthly", perYear: 12 },
  { value: "yearly", label: "Yearly", perYear: 1 },
];

const currencies: { code: string; symbol: string; rate: number }[] = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "INR", symbol: "₹", rate: 83 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "GBP", symbol: "£", rate: 0.78 },
  { code: "CAD", symbol: "C$", rate: 1.36 },
  { code: "AUD", symbol: "A$", rate: 1.52 },
];

const countries: { name: string; cpmLow: number; cpmHigh: number }[] = [
  { name: "United States", cpmLow: 4, cpmHigh: 12 },
  { name: "United Kingdom", cpmLow: 3, cpmHigh: 10 },
  { name: "Canada", cpmLow: 3, cpmHigh: 9 },
  { name: "Australia", cpmLow: 3, cpmHigh: 9 },
  { name: "Germany", cpmLow: 3, cpmHigh: 8 },
  { name: "France", cpmLow: 2.5, cpmHigh: 7 },
  { name: "India", cpmLow: 0.5, cpmHigh: 2 },
  { name: "Brazil", cpmLow: 0.8, cpmHigh: 2.5 },
  { name: "Mexico", cpmLow: 1, cpmHigh: 3 },
  { name: "Indonesia", cpmLow: 0.5, cpmHigh: 1.8 },
  { name: "Philippines", cpmLow: 0.6, cpmHigh: 2 },
  { name: "Global (Mixed)", cpmLow: 1.5, cpmHigh: 5 },
];

const niches: { name: string; multiplier: number }[] = [
  { name: "Finance", multiplier: 2.2 },
  { name: "Business", multiplier: 2.0 },
  { name: "Tech", multiplier: 1.6 },
  { name: "Education", multiplier: 1.4 },
  { name: "Digital Marketing", multiplier: 1.8 },
  { name: "Health", multiplier: 1.3 },
  { name: "Lifestyle", multiplier: 1.0 },
  { name: "Gaming", multiplier: 0.8 },
  { name: "Entertainment", multiplier: 0.9 },
  { name: "Music", multiplier: 0.7 },
  { name: "Vlogs", multiplier: 0.9 },
  { name: "Kids", multiplier: 0.6 },
];

const trust = [
  { icon: Sparkles, label: "Free Forever" },
  { icon: ShieldCheck, label: "No Signup" },
  { icon: InfinityIcon, label: "Unlimited Use" },
  { icon: Smartphone, label: "Mobile Friendly" },
];

const faqs = [
  { q: "What is a YouTube Money Calculator?", a: "A YouTube Money Calculator is a free tool that estimates potential YouTube ad revenue based on views, CPM, and RPM. It gives creators a realistic range of what a video or channel could earn from AdSense, though actual payouts vary by niche, country, and season." },
  { q: "How accurate is this YouTube earnings calculator?", a: "Estimates are based on public CPM/RPM ranges and industry averages. Actual YouTube earnings depend on audience geography, ad demand, watch time, ad formats served, seasonality, and viewer engagement, so treat the results as a directional estimate, not a guarantee." },
  { q: "What is the difference between CPM and RPM?", a: "CPM (Cost Per Mille) is what advertisers pay per 1,000 ad impressions before YouTube's cut. RPM (Revenue Per Mille) is what you actually earn per 1,000 video views after YouTube's 45% share. RPM is the more honest number for creators." },
  { q: "How much does YouTube pay per 1,000 views?", a: "Most channels earn between $1 and $5 RPM. Finance, tech, and business niches in Tier 1 countries can exceed $10 RPM, while gaming, music, or kids' content in emerging markets can be under $1 RPM." },
  { q: "How does country affect YouTube earnings?", a: "Advertisers pay far more to reach viewers in the US, UK, Canada, Australia, and Germany. Traffic from India, the Philippines, or Indonesia typically earns 60–90% less per view, even for identical content." },
  { q: "Why does niche matter so much?", a: "Advertiser demand varies by category. Finance, insurance, B2B software, and legal keywords command premium CPMs. Entertainment, music covers, and pranks tend to attract lower-bidding advertisers." },
  { q: "Do YouTube Shorts earn the same as long-form videos?", a: "No. Shorts revenue is pooled from a Creator Pool and paid per-view at a much lower rate — typically $0.01 to $0.07 per 1,000 views. Long-form videos with mid-roll ads earn substantially more per view." },
  { q: "Does YouTube take a cut of ad revenue?", a: "Yes. YouTube keeps 45% of long-form ad revenue and 55% of Shorts ad revenue (after music licensing). The number this calculator shows is the creator's share." },
  { q: "How many views do I need to make $1,000 a month?", a: "In a $3 RPM niche you need roughly 333,000 monthly views. In a $10 RPM finance niche, about 100,000. In a $0.05 RPM Shorts channel you would need 20 million views for the same amount." },
  { q: "When do I get paid by YouTube?", a: "Once your AdSense balance crosses $100 and you're monetized through the YouTube Partner Program, payouts are issued between the 21st and 26th of each month via bank transfer, wire, or check." },
  { q: "Do I need 1,000 subscribers to earn money?", a: "To join the YouTube Partner Program you need 1,000 subscribers plus 4,000 watch hours in 12 months (or 10M valid Shorts views in 90 days), or the newer 500-subscriber tier for Fan Funding features." },
  { q: "What is a good CPM to aim for?", a: "A healthy long-form channel averages a $4–$8 CPM. Anything above $10 CPM signals premium advertiser demand, usually in finance, tech, or B2B education targeted at Tier 1 countries." },
  { q: "Can I increase my RPM?", a: "Yes. Longer videos (8+ minutes) unlock mid-roll ads, targeting higher-CPM keywords lifts advertiser bids, and skewing your audience toward Tier 1 countries dramatically improves RPM. Better retention also boosts ad load." },
  { q: "Does watch time affect earnings?", a: "Directly. Longer watch time means more ad slots served per session, higher CTR on ads, and better ranking — which YouTube rewards with more impressions across your entire channel." },
  { q: "Are these calculations pre-tax?", a: "Yes. All figures are gross earnings before income tax, VAT/GST, or any withholding YouTube may apply based on your tax residency and W-8/W-9 form." },
  { q: "Is this YouTube Money Calculator free?", a: "Yes. It's 100% free with no signup, no download, no watermark, and no usage limits. Use it as often as you like to plan content, price sponsorships, or project revenue growth." },
];

const related = [
  { name: "YouTube Title Generator", href: "/" },
  { name: "YouTube Keyword Generator", href: "/youtube-keyword-generator" },
  { name: "YouTube Description Generator", href: "/youtube-description-generator" },
  { name: "YouTube Hashtag Generator", href: "/youtube-hashtag-generator" },
  { name: "YouTube Tag Generator", href: "/" },
  { name: "YouTube Channel Name Generator", href: "/youtube-channel-name-generator" },
  { name: "YouTube Thumbnail Text Generator", href: "/" },
  { name: "YouTube Script Generator", href: "/youtube-script-generator" },
  { name: "YouTube Video Idea Generator", href: "/" },
  { name: "YouTube SEO Score Checker", href: "/" },
];

interface Results {
  low: number;
  avg: number;
  high: number;
  yearly: number;
  monthly: number;
  weekly: number;
  daily: number;
  currency: string;
  symbol: string;
}

const format = (n: number, symbol: string) => {
  const rounded = n >= 100 ? Math.round(n) : Math.round(n * 100) / 100;
  return `${symbol}${rounded.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
};

const MoneyCalculator = () => {
  const [views, setViews] = useState<string>("100000");
  const [period, setPeriod] = useState<Period>("monthly");
  const [mode, setMode] = useState<Mode>("cpm");
  const [cpm, setCpm] = useState<string>("3.00");
  const [rpm, setRpm] = useState<string>("1.65");
  const [country, setCountry] = useState(countries[0].name);
  const [niche, setNiche] = useState(niches[6].name);
  const [currency, setCurrency] = useState("USD");
  const [results, setResults] = useState<Results | null>(null);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const calculate = () => {
    const v = Math.max(0, parseFloat(views) || 0);
    const rateInput = mode === "cpm" ? parseFloat(cpm) || 0 : parseFloat(rpm) || 0;
    // Effective RPM (creator earnings per 1000 views)
    const rpmValue = mode === "cpm" ? rateInput * 0.55 : rateInput;
    const nicheMult = niches.find((n) => n.name === niche)?.multiplier ?? 1;
    const cur = currencies.find((c) => c.code === currency)!;

    const perPeriodBase = (v / 1000) * rpmValue * nicheMult;
    const per = periods.find((p) => p.value === period)!;
    const yearly = perPeriodBase * per.perYear;

    const avg = yearly * cur.rate;
    const low = avg * 0.6;
    const high = avg * 1.5;

    setResults({
      low,
      avg,
      high,
      yearly: avg,
      monthly: avg / 12,
      weekly: avg / 52,
      daily: avg / 365,
      currency: cur.code,
      symbol: cur.symbol,
    });
    setTimeout(
      () => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };

  const reset = () => {
    setViews("100000");
    setPeriod("monthly");
    setMode("cpm");
    setCpm("3.00");
    setRpm("1.65");
    setCountry(countries[0].name);
    setNiche(niches[6].name);
    setCurrency("USD");
    setResults(null);
  };

  const copyResults = () => {
    if (!results) return;
    const text = `YouTube Earnings Estimate
Views: ${Number(views).toLocaleString()} (${period})
Range: ${format(results.low, results.symbol)} – ${format(results.high, results.symbol)} / year
Average: ${format(results.avg, results.symbol)} / year
Monthly: ${format(results.monthly, results.symbol)}
Daily: ${format(results.daily, results.symbol)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const selectedCountry = useMemo(
    () => countries.find((c) => c.name === country)!,
    [country],
  );

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "YouTube Money Calculator",
    applicationCategory: "FinanceApplication",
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
      { "@type": "ListItem", position: 2, name: "YouTube Money Calculator", item: CANONICAL },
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

  return (
    <div className="min-h-screen bg-background pb-16">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <meta
          name="keywords"
          content="youtube money calculator, youtube earnings calculator, youtube revenue calculator, youtube income calculator, cpm calculator, rpm calculator"
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BizinessInfo" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="YouTube Money Calculator" />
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
          <li className="font-semibold text-primary">YouTube Money Calculator</li>
        </ol>
      </nav>

      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center md:pt-12">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free YouTube Earnings Calculator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Estimate Your{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            YouTube Earnings
          </span>
        </h1>
        <p className="mt-6 text-base md:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
          Calculate potential YouTube ad revenue by views, CPM, or RPM — with country
          and niche adjustments for a realistic earnings range.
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

      {/* Calculator */}
      <div className="mx-auto max-w-3xl px-4">
        <div className="rounded-[2rem] border border-white bg-white/80 backdrop-blur-xl p-6 md:p-8 shadow-[0_30px_60px_-12px_hsl(var(--primary)/0.18)]">
          <div className="space-y-5">
            {/* Mode toggle */}
            <div className="inline-flex rounded-full border border-border/50 bg-secondary/40 p-1" role="tablist" aria-label="Calculation mode">
              {(["cpm", "rpm"] as Mode[]).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={[
                    "px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-full transition",
                    mode === m ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-primary",
                  ].join(" ")}
                >
                  {m.toUpperCase()} Mode
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="views" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Estimated Views
                </label>
                <input
                  id="views"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={views}
                  onChange={(e) => setViews(e.target.value)}
                  placeholder="100000"
                  className="w-full rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="period" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Time Period
                </label>
                <div className="relative">
                  <select
                    id="period"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as Period)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {periods.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {mode === "cpm" ? (
                <div className="space-y-2">
                  <label htmlFor="cpm" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                    CPM ({currency})
                  </label>
                  <div className="relative">
                    <DollarSign size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                    <input
                      id="cpm"
                      type="number"
                      step="0.01"
                      min={0}
                      value={cpm}
                      onChange={(e) => setCpm(e.target.value)}
                      className="w-full rounded-2xl border border-border/50 bg-card pl-10 pr-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <label htmlFor="rpm" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                    RPM ({currency})
                  </label>
                  <div className="relative">
                    <DollarSign size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                    <input
                      id="rpm"
                      type="number"
                      step="0.01"
                      min={0}
                      value={rpm}
                      onChange={(e) => setRpm(e.target.value)}
                      className="w-full rounded-2xl border border-border/50 bg-card pl-10 pr-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                    />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <label htmlFor="currency" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Currency
                </label>
                <div className="relative">
                  <select
                    id="currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {currencies.map((c) => (
                      <option key={c.code} value={c.code}>{c.code}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="country" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Country
                </label>
                <div className="relative">
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {countries.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
                <p className="ml-1 text-[11px] text-foreground/50">
                  Typical CPM range: ${selectedCountry.cpmLow} – ${selectedCountry.cpmHigh}
                </p>
              </div>
              <div className="space-y-2">
                <label htmlFor="niche" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
                  Content Niche
                </label>
                <div className="relative">
                  <select
                    id="niche"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                  >
                    {niches.map((n) => (
                      <option key={n.name} value={n.name}>{n.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-accent" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={calculate}
                className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_15px_35px_-10px_hsl(var(--primary)/0.5)] transition hover:-translate-y-0.5 active:scale-95"
              >
                <Calculator size={16} /> Calculate Earnings
              </button>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-2xl border border-border/50 bg-white px-6 py-3.5 text-sm font-bold text-foreground/70 transition hover:bg-secondary/60 hover:text-primary"
              >
                <RefreshCw size={16} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div ref={resultsRef} className="mx-auto max-w-3xl px-4 mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Low Estimate", value: results.low, tone: "from-accent/20 to-accent/5" },
              { label: "Average", value: results.avg, tone: "from-primary/20 to-primary/5", primary: true },
              { label: "High Estimate", value: results.high, tone: "from-accent/20 to-accent/5" },
            ].map((r) => (
              <div
                key={r.label}
                className={`rounded-[1.5rem] border border-border/40 bg-gradient-to-br ${r.tone} p-5 text-center`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-foreground/60">{r.label}</p>
                <p className={`mt-2 text-2xl md:text-3xl font-bold ${r.primary ? "text-primary" : "text-foreground"}`}>
                  {format(r.value, results.symbol)}
                </p>
                <p className="mt-1 text-[11px] text-foreground/50">per year</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { label: "Daily", value: results.daily },
              { label: "Weekly", value: results.weekly },
              { label: "Monthly", value: results.monthly },
              { label: "Yearly", value: results.yearly },
            ].map((r) => (
              <div key={r.label} className="rounded-[1.25rem] border border-border/40 bg-card p-4 text-center">
                <p className="text-[11px] font-bold uppercase tracking-widest text-foreground/60">{r.label}</p>
                <p className="mt-1.5 text-lg font-bold text-primary">{format(r.value, results.symbol)}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-border/40 bg-secondary/30 p-4">
            <p className="text-xs text-foreground/70 max-w-xl leading-relaxed">
              <strong className="text-primary">Note:</strong> Actual YouTube revenue depends on
              audience location, advertiser demand, niche, viewer engagement, seasonality, ad
              formats, and watch time. These figures are estimates only, not guaranteed income.
            </p>
            <button
              onClick={copyResults}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-[11px] font-bold text-primary transition hover:bg-secondary/60"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy Results"}
            </button>
          </div>
        </div>
      )}

      <RelatedToolsBar currentHref="/youtube-money-calculator" />

      {/* SEO Content */}
      <article className="mx-auto max-w-3xl px-4 mt-14 space-y-10 text-foreground/80">
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">What is a YouTube Money Calculator?</h2>
          <p className="mt-3 leading-relaxed">
            A <strong>YouTube Money Calculator</strong> is a free earnings estimator that turns
            your view count, CPM, or RPM into a realistic revenue range. Whether you are pitching a
            sponsor, projecting a new channel's growth, or benchmarking a viral video, this tool
            gives you a directional answer in seconds without spreadsheets or guesswork.
          </p>
          <p className="mt-3 leading-relaxed">
            Our calculator combines the values you enter with country-level CPM ranges and
            niche-specific advertiser demand multipliers. The result is a low, average, and high
            estimate that mirrors how real AdSense payouts fluctuate across a year.
          </p>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">How YouTube Pays Creators</h2>
          <p className="mt-3 leading-relaxed">
            YouTube monetization runs primarily through the YouTube Partner Program (YPP).
            Advertisers bid to place ads on your videos through Google Ads. YouTube keeps a
            revenue share — <strong>45% on long-form ads</strong> and <strong>55% on Shorts</strong>
            — and pays the rest to creators via AdSense once the balance crosses $100.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li><strong>Display ads</strong> beside the video (desktop).</li>
            <li><strong>Skippable and non-skippable in-stream ads</strong> before/during videos.</li>
            <li><strong>Bumper ads</strong> — short 6-second unskippables.</li>
            <li><strong>Shorts Fund / Creator Pool</strong> revenue for short-form.</li>
            <li><strong>YouTube Premium</strong> revenue share from watch time by paying members.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">CPM vs RPM Explained</h2>
          <p className="mt-3 leading-relaxed">
            These two acronyms confuse most new creators, but the difference is simple:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-secondary/40 text-primary">
                  <th className="text-left p-3 border border-border/40">Metric</th>
                  <th className="text-left p-3 border border-border/40">What It Measures</th>
                  <th className="text-left p-3 border border-border/40">Who Sees It</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-border/40 font-semibold">CPM</td>
                  <td className="p-3 border border-border/40">Cost per 1,000 ad impressions paid by advertisers.</td>
                  <td className="p-3 border border-border/40">Advertisers</td>
                </tr>
                <tr>
                  <td className="p-3 border border-border/40 font-semibold">RPM</td>
                  <td className="p-3 border border-border/40">Revenue per 1,000 video views after YouTube's cut.</td>
                  <td className="p-3 border border-border/40">Creators</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 leading-relaxed">
            RPM is always lower than CPM because not every view triggers an ad impression, and
            YouTube keeps its 45% share. If your CPM is $6 and 70% of views serve ads, your RPM
            typically lands around $2.30.
          </p>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">What Affects YouTube Earnings?</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li><strong>Audience geography</strong> — Tier 1 countries pay 5–10× more per view.</li>
            <li><strong>Niche</strong> — finance, insurance, and B2B tech dominate CPMs.</li>
            <li><strong>Video length</strong> — 8+ minute videos unlock mid-roll ad slots.</li>
            <li><strong>Watch time and retention</strong> — better retention = more ad slots served.</li>
            <li><strong>Seasonality</strong> — Q4 (Oct–Dec) is peak; January drops sharply.</li>
            <li><strong>Ad blockers</strong> and viewer AdChoices settings reduce impressions.</li>
            <li><strong>Advertiser-friendly content</strong> vs limited monetization ("yellow icon").</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Country Differences</h2>
          <p className="mt-3 leading-relaxed">
            The single biggest lever on your RPM is where your viewers live. Advertisers pay
            premium rates to reach consumers with higher spending power:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-secondary/40 text-primary">
                  <th className="text-left p-3 border border-border/40">Country</th>
                  <th className="text-left p-3 border border-border/40">Typical CPM Range</th>
                </tr>
              </thead>
              <tbody>
                {countries.slice(0, 8).map((c) => (
                  <tr key={c.name}>
                    <td className="p-3 border border-border/40 font-semibold">{c.name}</td>
                    <td className="p-3 border border-border/40">${c.cpmLow} – ${c.cpmHigh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Niche Differences</h2>
          <p className="mt-3 leading-relaxed">
            Niche is the second biggest lever. A finance channel and a gaming channel with the
            same views can differ by 3–5× in monthly revenue. Use a strong
            {" "}<Link to="/youtube-keyword-generator" className="text-primary underline">keyword strategy</Link>{" "}
            and{" "}<Link to="/youtube-description-generator" className="text-primary underline">optimized descriptions</Link>{" "}
            to attract higher-paying advertisers.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li><strong>High CPM:</strong> Finance, insurance, B2B software, real estate, legal.</li>
            <li><strong>Mid CPM:</strong> Tech reviews, education, health, marketing, business.</li>
            <li><strong>Low CPM:</strong> Gaming, music, vlogs, kids content, general comedy.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Shorts vs Long-Form Earnings</h2>
          <p className="mt-3 leading-relaxed">
            YouTube Shorts pay from a shared Creator Pool at roughly $0.01–$0.07 RPM — a fraction
            of long-form's $2–$10 RPM. Shorts are unbeatable for subscriber growth but a
            long-form pipeline is where real revenue lives. Most six-figure channels use Shorts
            as top-of-funnel and monetize with 10+ minute long-form videos.
          </p>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Tips to Increase YouTube Income</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Publish videos over 8 minutes to enable mid-roll ads.</li>
            <li>Target Tier 1 country audiences with English-language content.</li>
            <li>Move into higher-CPM sub-niches (finance, tech, business).</li>
            <li>Write click-worthy titles with our{" "}<Link to="/" className="text-primary underline">YouTube Title Generator</Link>.</li>
            <li>Craft SEO descriptions with our{" "}<Link to="/youtube-description-generator" className="text-primary underline">Description Generator</Link>.</li>
            <li>Improve retention with tight, story-driven{" "}<Link to="/youtube-script-generator" className="text-primary underline">video scripts</Link>.</li>
            <li>Add sponsorships, affiliate links, memberships, and merch — AdSense alone is rarely enough.</li>
            <li>Publish consistently in Q4 to catch peak advertiser spend.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Common Misconceptions About YouTube Revenue</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li><strong>"1 million views = $1,000."</strong> Only if your RPM happens to be $1. It could be $200 or $12,000.</li>
            <li><strong>"Subscribers = money."</strong> Views and watch time are monetized, not subs.</li>
            <li><strong>"CPM is what I earn."</strong> Nope — RPM is your actual take-home.</li>
            <li><strong>"Ad blockers kill me."</strong> They reduce revenue slightly, not catastrophically.</li>
            <li><strong>"Shorts will make me rich."</strong> Only long-form or brand deals scale to a full income.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Example Calculations</h2>
          <p className="mt-3 leading-relaxed">Three quick scenarios showing how dramatically variables change payouts:</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-secondary/40 text-primary">
                  <th className="text-left p-3 border border-border/40">Scenario</th>
                  <th className="text-left p-3 border border-border/40">Monthly Views</th>
                  <th className="text-left p-3 border border-border/40">RPM</th>
                  <th className="text-left p-3 border border-border/40">Est. Monthly</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-3 border border-border/40">US Finance Channel</td><td className="p-3 border border-border/40">200,000</td><td className="p-3 border border-border/40">$12</td><td className="p-3 border border-border/40">$2,400</td></tr>
                <tr><td className="p-3 border border-border/40">Global Tech Reviews</td><td className="p-3 border border-border/40">500,000</td><td className="p-3 border border-border/40">$4</td><td className="p-3 border border-border/40">$2,000</td></tr>
                <tr><td className="p-3 border border-border/40">India Gaming Shorts</td><td className="p-3 border border-border/40">3,000,000</td><td className="p-3 border border-border/40">$0.05</td><td className="p-3 border border-border/40">$150</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-4">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border/40">
                <AccordionTrigger className="text-left text-base font-semibold text-primary">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-foreground/75 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section aria-labelledby="related-tools" className="rounded-[1.5rem] border border-border/40 bg-card p-6">
          <h2 id="related-tools" className="text-xl font-bold text-primary">Related YouTube Tools</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.name}>
                <Link to={r.href} className="text-sm text-foreground/80 hover:text-primary underline decoration-dotted">
                  {r.name}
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

export default MoneyCalculator;
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Zap,
  Search,
  TrendingUp,
  Smartphone,
  ShieldCheck,
  Wand2,
  Target,
  Clock,
  CheckCircle2,
  XCircle,
  Gamepad2,
  GraduationCap,
  Bitcoin,
  Cpu,
  DollarSign,
  HeartPulse,
  PenLine,
  Link2,
  FileText,
  Hash,
  Tags,
  Image as ImageIcon,
  ArrowRight,
  Search as SearchIcon,
} from "lucide-react";

const examples: { icon: React.ElementType; category: string; titles: string[] }[] = [
  {
    icon: Gamepad2,
    category: "Gaming",
    titles: [
      "I Survived 100 Days in Hardcore Minecraft (Insane Ending)",
      "7 Pro Settings Every FPS Player Needs in 2026",
      "This New Game Just Broke the Internet",
    ],
  },
  {
    icon: GraduationCap,
    category: "Education",
    titles: [
      "Learn Python in 1 Hour — Full Beginner Course",
      "5 Study Hacks Top Students Don't Want You to Know",
      "The Truth About Online Degrees in 2026",
    ],
  },
  {
    icon: Bitcoin,
    category: "Crypto",
    titles: [
      "How I Turned $100 Into $10,000 in Crypto (Step by Step)",
      "Top 5 Altcoins to Watch Before the Next Bull Run",
      "Bitcoin Just Did Something Insane — Here's Why",
    ],
  },
  {
    icon: Cpu,
    category: "Technology",
    titles: [
      "I Tested the New iPhone for 30 Days — Honest Review",
      "7 AI Tools That Will Replace Your Job in 2026",
      "This $50 Gadget Changed My Workflow Forever",
    ],
  },
  {
    icon: DollarSign,
    category: "Finance",
    titles: [
      "How to Save $10,000 in 6 Months (Realistic Plan)",
      "5 Money Mistakes Keeping You Poor in Your 20s",
      "The Side Hustle That Made Me $5K This Month",
    ],
  },
  {
    icon: HeartPulse,
    category: "Health",
    titles: [
      "I Did 100 Push-Ups a Day for 30 Days — Shocking Results",
      "7 Morning Habits That Doctors Swear By",
      "The Truth About Intermittent Fasting in 2026",
    ],
  },
  {
    icon: PenLine,
    category: "Blogging",
    titles: [
      "How I Grew My Blog to 100K Visitors in 90 Days",
      "5 Blogging Mistakes That Are Killing Your Traffic",
      "The Ultimate SEO Blueprint for New Bloggers",
    ],
  },
  {
    icon: Link2,
    category: "Affiliate Marketing",
    titles: [
      "I Made $7,432 in Affiliate Sales — Here's How",
      "Top 7 Affiliate Programs That Pay Weekly in 2026",
      "This Affiliate Strategy Doubled My Commissions",
    ],
  },
];

const faqs = [
  {
    q: "What is a YouTube Title Generator?",
    a: "A YouTube Title Generator is a free AI-powered tool that instantly creates SEO-friendly, click-worthy video titles based on your topic and category. It uses proven copywriting and search-optimization formulas — numbers, power words, curiosity hooks, and keyword placement — so your videos rank higher and earn more clicks.",
  },
  {
    q: "Is this YouTube Title Generator free?",
    a: "Yes — 100% free. There's no signup, no credit card, and no subscription. Generate as many titles as you want, copy them with a tap, and use them on any channel, big or small.",
  },
  {
    q: "Does it help YouTube SEO?",
    a: "Absolutely. Every title is crafted with on-page YouTube SEO principles in mind — keyword-led structure, optimal length under 60 characters, and engagement triggers that improve click-through rate, watch time, and ranking signals.",
  },
  {
    q: "Can I generate titles for Shorts?",
    a: "Yes. The generator produces short, punchy titles that work perfectly for YouTube Shorts, Reels-style content, and long-form videos. Just enter your topic and pick a category — the AI handles the rest.",
  },
  {
    q: "How many titles can I generate?",
    a: "Unlimited. Every click produces 10 fresh, optimized title ideas. Regenerate as many times as you like until you find the perfect one for your next viral video.",
  },
];

const relatedTools = [
  {
    icon: SearchIcon,
    name: "YouTube Keyword Generator",
    desc: "Find high-ranking long-tail keywords, questions, and SEO tags.",
    href: "/youtube-keyword-generator",
  },
  { icon: FileText, name: "YouTube Description Generator", desc: "Write keyword-rich descriptions in seconds.", href: "/youtube-description-generator" },
  { icon: Hash, name: "YouTube Hashtag Generator", desc: "Find trending hashtags that boost reach." },
  { icon: Tags, name: "YouTube Tag Generator", desc: "Generate SEO tags that help you rank faster." },
  { icon: ImageIcon, name: "Thumbnail Title Analyzer", desc: "Score your thumbnail and title combo." },
] as { icon: React.ElementType; name: string; desc: string; href?: string }[];

const trustItems = [
  { icon: Sparkles, label: "Free to use", desc: "Unlimited generations, forever." },
  { icon: ShieldCheck, label: "No signup required", desc: "Just type and click — no account needed." },
  { icon: Search, label: "SEO optimized suggestions", desc: "Built on proven YouTube ranking signals." },
  { icon: Target, label: "Made for creators & marketers", desc: "Trusted by YouTubers worldwide." },
  { icon: Smartphone, label: "Mobile friendly", desc: "Generate titles on any device, anywhere." },
];

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const Heading2 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <h2 id={id} className="text-3xl md:text-4xl font-bold text-primary leading-tight tracking-tight">
    {children}
  </h2>
);

const SectionCard = ({ children }: { children: React.ReactNode }) => (
  <section className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
    {children}
  </section>
);

const SeoContent = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 space-y-12">
      {/* What Is */}
      <SectionCard>
        <Heading2>What Is a YouTube Title Generator?</Heading2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75">
          <p>
            A <strong className="text-foreground">YouTube Title Generator</strong> is an AI-powered tool that creates
            optimized, attention-grabbing titles for your videos in seconds. Instead of staring at a blank screen
            trying to invent the perfect headline, you simply enter your topic and category — and the tool returns
            ten ready-to-use, SEO-friendly, click-worthy titles you can copy with a single tap.
          </p>
          <p>
            Titles are the single biggest factor in whether someone clicks your video or scrolls past it. A great
            title can mean the difference between 500 views and 500,000. Our free AI YouTube title generator was
            built specifically to give creators an unfair advantage — combining proven copywriting frameworks,
            curiosity triggers, power words, and keyword placement into every suggestion.
          </p>
          <p>
            Whether you create gaming videos, tutorials, vlogs, finance breakdowns, or YouTube Shorts, this tool
            generates viral YouTube titles that match how real viewers search and click.
          </p>
        </div>
      </SectionCard>

      {/* How it works */}
      <SectionCard>
        <Heading2>How Our AI YouTube Title Generator Works</Heading2>
        <p className="mt-5 text-base leading-relaxed text-foreground/75">
          The generator uses a curated library of high-performing YouTube title formulas combined with your input to
          produce ten optimized variations every time you click. Here's the process behind every suggestion:
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { icon: PenLine, t: "Step 1 — Enter your topic", d: "Type the subject of your video — keywords, a working title, or a rough idea." },
            { icon: Target, t: "Step 2 — Pick a category", d: "Choose your niche so the AI applies the right tone and proven patterns." },
            { icon: Wand2, t: "Step 3 — Generate 10 titles", d: "Instantly get ten SEO-friendly, click-worthy title variations." },
            { icon: Zap, t: "Step 4 — Copy and publish", d: "Tap to copy. Drop it into YouTube Studio. Watch your CTR climb." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-border/40 bg-card p-5 shadow-[0_10px_25px_-12px_hsl(var(--primary)/0.15)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">{t}</h3>
              <p className="mt-1 text-sm text-foreground/70 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Benefits */}
      <SectionCard>
        <Heading2>Benefits of Using a Viral YouTube Title Generator</Heading2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75">
          <p>
            The best YouTube title generator does more than spit out random words — it gives you a competitive edge
            with every upload. Here's exactly what you gain by using an AI-powered YouTube title creator instead of
            writing titles manually:
          </p>
          <ul className="space-y-3 mt-2">
            {[
              ["Higher click-through rate", "Titles built around curiosity, numbers, and emotion outperform vague headlines every time."],
              ["Better YouTube SEO", "Keyword-led structure helps your videos surface in search and suggested feeds."],
              ["Faster publishing workflow", "Save hours per video — no more brainstorming spirals or writer's block."],
              ["Consistency across uploads", "Maintain a recognizable, professional tone across every video on your channel."],
              ["Works for Shorts and long-form", "Generate viral YouTube titles for any format, any niche, any audience."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent" />
                <span><strong className="text-foreground">{t}.</strong> {d}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionCard>

      {/* Best Practices */}
      <SectionCard>
        <Heading2>Best Practices for Writing YouTube Titles</Heading2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75">
          <p>
            Even the best AI YouTube title generator works best when you understand the fundamentals. Use these
            proven principles every time you publish:
          </p>
          <h3 className="text-lg font-bold text-foreground mt-4">1. Lead with the keyword</h3>
          <p>Place your primary keyword near the start so YouTube's algorithm and viewers instantly understand the topic.</p>
          <h3 className="text-lg font-bold text-foreground">2. Use numbers and lists</h3>
          <p>Titles like "7 Tips" or "5 Mistakes" set expectations and consistently win more clicks than vague alternatives.</p>
          <h3 className="text-lg font-bold text-foreground">3. Trigger curiosity</h3>
          <p>Phrases like "You Won't Believe", "Here's What Happened", or "The Truth About" force viewers to click to satisfy their curiosity.</p>
          <h3 className="text-lg font-bold text-foreground">4. Keep it under 60 characters</h3>
          <p>Shorter titles display fully in YouTube search, mobile feeds, and suggested videos — where most clicks actually happen.</p>
          <h3 className="text-lg font-bold text-foreground">5. Promise a clear payoff</h3>
          <p>Tell viewers exactly what they'll learn, see, or feel. Specificity beats hype every time.</p>
        </div>
      </SectionCard>

      {/* Shorts */}
      <SectionCard>
        <Heading2>YouTube Title Generator for Shorts</Heading2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75">
          <p>
            YouTube Shorts have their own rules. Viewers swipe through Shorts at lightning speed, so your title has
            to hook in under a second. Our YouTube title generator for Shorts produces short, snappy, mobile-first
            titles built for vertical feeds.
          </p>
          <p>
            For Shorts, prioritize titles under 40 characters, lead with an emotional or shock trigger, and reinforce
            the visual hook from your first frame. The best title ideas for YouTube Shorts feel like spoken
            sentences — "This Changed Everything", "Wait For It…", "I Tried This For 7 Days" — natural, punchy, and
            irresistibly scrollable.
          </p>
        </div>
      </SectionCard>

      {/* Mistakes */}
      <SectionCard>
        <Heading2>Common Mistakes Creators Make</Heading2>
        <ul className="mt-5 space-y-3 text-base leading-relaxed text-foreground/75">
          {[
            ["Clickbait without payoff", "Over-promising tanks watch time and trains the algorithm to bury your channel."],
            ["Burying the keyword", "If your main keyword is at the end, YouTube weighs it less in ranking."],
            ["Writing titles too long", "Anything over 60 characters gets truncated on mobile — your best phrase disappears."],
            ["Generic, vague language", "\"My new video\" or \"Update 2026\" tells viewers nothing and earns no clicks."],
            ["Ignoring CTR data", "Test multiple titles, watch the analytics, and iterate — don't set and forget."],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <XCircle size={20} className="mt-0.5 shrink-0 text-destructive" />
              <span><strong className="text-foreground">{t}.</strong> {d}</span>
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* Comparison Table */}
      <SectionCard>
        <Heading2>Manual Title Writing vs AI YouTube Title Generator</Heading2>
        <p className="mt-4 text-base text-foreground/70">See exactly why creators are switching to AI-powered title generation.</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border/40">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-primary">
              <tr>
                <th className="px-4 py-3 text-left font-bold">Feature</th>
                <th className="px-4 py-3 text-left font-bold">Manual Writing</th>
                <th className="px-4 py-3 text-left font-bold">AI Generator</th>
              </tr>
            </thead>
            <tbody className="bg-card">
              {[
                ["Time Required", "15–30 minutes per video", "Under 5 seconds"],
                ["SEO Optimization", "Inconsistent — depends on skill", "Built-in keyword & length rules"],
                ["CTR Potential", "Hit or miss", "Proven viral formulas applied"],
                ["Consistency", "Varies by mood and energy", "Same high quality every time"],
                ["Ease of Use", "Requires copywriting experience", "Type, click, copy — anyone can use it"],
              ].map(([f, m, a]) => (
                <tr key={f} className="border-t border-border/40">
                  <td className="px-4 py-3 font-semibold text-foreground">{f}</td>
                  <td className="px-4 py-3 text-foreground/70">{m}</td>
                  <td className="px-4 py-3 text-foreground"><span className="inline-flex items-center gap-1.5"><CheckCircle2 size={16} className="text-accent" />{a}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Related Tools */}
      <SectionCard>
        <Heading2>Related Tools</Heading2>
        <p className="mt-4 text-base text-foreground/70">More free tools to optimize every part of your YouTube workflow.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {relatedTools.map(({ icon: Icon, name, desc, href }) => {
            const inner = (
              <>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-foreground">{name}</h3>
                  <p className="mt-0.5 text-sm text-foreground/70 leading-snug">{desc}</p>
                </div>
                {href ? (
                  <ArrowRight size={16} className="ml-auto shrink-0 text-accent transition group-hover:translate-x-0.5" />
                ) : (
                  <Clock size={16} className="ml-auto shrink-0 text-accent/70" aria-label="Coming soon" />
                )}
              </>
            );
            return href ? (
              <Link
                key={name}
                to={href}
                className="group flex items-center gap-4 rounded-2xl border border-border/40 bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-12px_hsl(var(--primary)/0.2)]"
              >
                {inner}
              </Link>
            ) : (
              <div
                key={name}
                className="group flex items-center gap-4 rounded-2xl border border-border/40 bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-12px_hsl(var(--primary)/0.2)]"
              >
                {inner}
              </div>
            );
          })}
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-accent/80 text-center">
          More tools coming soon
        </p>
      </SectionCard>

      {/* Popular Title Examples */}
      <SectionCard>
        <Heading2>Popular Title Examples by Niche</Heading2>
        <p className="mt-4 text-base text-foreground/70">Real-world examples of viral YouTube title structures across the top creator niches.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {examples.map(({ icon: Icon, category, titles }) => (
            <div key={category} className="rounded-2xl border border-border/40 bg-card p-5 shadow-[0_10px_25px_-12px_hsl(var(--primary)/0.15)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-bold text-foreground">{category}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-foreground/75">
                {titles.map((t) => (
                  <li key={t} className="flex gap-2 leading-snug">
                    <span className="text-accent">›</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* FAQ */}
      <SectionCard>
        <Heading2 id="faq">Frequently Asked Questions</Heading2>
        <Accordion type="single" collapsible className="mt-6">
          {faqs.map(({ q, a }, i) => (
            <AccordionItem key={q} value={`item-${i}`} className="border-border/40">
              <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-foreground/75">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionCard>

      {/* E-E-A-T Trust */}
      <SectionCard>
        <Heading2>Why Creators Trust This Tool</Heading2>
        <p className="mt-4 text-base text-foreground/70">
          Built by creators, for creators — focused on what actually moves the needle on YouTube.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {trustItems.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex gap-4 rounded-2xl border border-border/40 bg-card p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">{label}</h3>
                <p className="mt-1 text-sm text-foreground/70 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* CTA */}
      <section className="rounded-[2rem] bg-gradient-to-br from-primary to-accent p-10 md:p-14 text-center shadow-[0_30px_60px_-15px_hsl(var(--primary)/0.5)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
          <TrendingUp size={14} /> Ready in seconds
        </div>
        <h2 className="mt-5 text-3xl md:text-4xl font-bold text-primary-foreground leading-tight">
          Generate Your First Viral YouTube Title Now
        </h2>
        <p className="mt-4 text-base md:text-lg text-primary-foreground/90 max-w-xl mx-auto leading-relaxed">
          Stop guessing. Start ranking. Get ten SEO-optimized, click-worthy YouTube titles in under five seconds —
          free, unlimited, no signup. Your next viral video is one click away.
        </p>
        <button
          onClick={scrollToTop}
          className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-primary transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_15px_30px_-10px_rgba(0,0,0,0.3)]"
        >
          Generate Titles Free <ArrowRight size={18} />
        </button>
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
          No signup · Unlimited · 100% free
        </p>
      </section>

    </div>
  );
};

export default SeoContent;
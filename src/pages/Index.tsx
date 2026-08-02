import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import TitleGeneratorWidget from "@/components/TitleGeneratorWidget";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";
import { blogPosts } from "@/data/blogPosts";
import { breadcrumbSchema, canonicalFor, faqSchema, getPageSeo, organizationSchema } from "@/lib/seo";

const tools = [
  { to: "/youtube-title-generator", name: "Title Generator", copy: "Ten high-CTR title options for any topic, built on formulas that survive mobile truncation." },
  { to: "/youtube-keyword-generator", name: "Keyword Generator", copy: "Long-tail, question and Shorts keywords grouped by search intent so you target demand, not guesses." },
  { to: "/youtube-description-generator", name: "Description Generator", copy: "Full descriptions with a hook, value block, chapters, links and tag suggestions." },
  { to: "/youtube-script-generator", name: "Script Generator", copy: "Hook, intro, body beats, examples and outro written for retention and pacing." },
  { to: "/youtube-hashtag-generator", name: "Hashtag Generator", copy: "Trending, niche, broad and Shorts hashtag sets with copy-all output." },
  { to: "/youtube-channel-name-generator", name: "Channel Name Generator", copy: "Brandable channel names and handle ideas across eight naming styles." },
  { to: "/youtube-money-calculator", name: "Money Calculator", copy: "Earnings ranges from views using CPM or RPM, country and niche multipliers." },
];

const homeFaqs = [
  {
    q: "What can I do with these free YouTube AI tools?",
    a: "You can plan a video end to end: research keywords, write the title, script the video, produce the description, pick hashtags, name a new channel and estimate revenue — all in one place.",
  },
  {
    q: "Do I need an account to use the tools?",
    a: "No. Every tool runs in your browser with no signup, no credit card and no usage cap, and none of your topics are stored on our servers.",
  },
  {
    q: "Which tool should I start with?",
    a: "Start with keyword research to confirm demand, then write the title, then the script. Descriptions, hashtags and thumbnails come last, once the angle is locked.",
  },
  {
    q: "Are the tools suitable for Shorts as well as long-form?",
    a: "Yes. The title, hashtag and script tools each produce shorter variants tuned for Shorts, where the first two seconds and the title overlay decide whether viewers stay.",
  },
];

const Index = () => {
  const seo = getPageSeo("/")!;
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    description: seo.description,
    url: canonicalFor("/"),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: "BizinessInfo", url: canonicalFor("/") },
  };
  const latest = blogPosts.slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <Seo
        path="/"
        schemas={[
          webPageSchema,
          organizationSchema,
          faqSchema(homeFaqs),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />
      <div className="mx-auto max-w-2xl px-4 pt-16 pb-12 text-center md:pt-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-[0_4px_12px_hsl(var(--primary)/0.08)]">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free YouTube AI Tools
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          YouTube{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            AI Tools
          </span>{" "}
          for Creators
        </h1>
        <p className="mt-6 text-lg text-foreground/70 max-w-lg mx-auto leading-relaxed">
          Seven free tools that cover a whole upload: keywords, titles, scripts, descriptions, hashtags,
          channel branding and revenue estimates. Start with a title below.
        </p>
      </div>

      <TitleGeneratorWidget idPrefix="home" />

      <RelatedToolsBar currentHref="/" />

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-bold text-primary">Every tool in the suite</h2>
        <p className="mt-3 max-w-2xl text-foreground/70">
          Each tool solves one job in the upload workflow. They share the same category and niche logic, so
          the keywords you research feed straight into your titles, scripts and descriptions.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="group rounded-3xl border border-border/60 bg-white/70 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_hsl(var(--primary)/0.25)]"
            >
              <h3 className="flex items-center gap-2 font-bold text-primary">
                {t.name}
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-3xl font-bold text-primary">A simple workflow for every upload</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="font-bold text-foreground">1. Validate the topic</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Run your idea through the{" "}
              <Link to="/youtube-keyword-generator" className="text-primary underline">
                keyword generator
              </Link>{" "}
              to see which phrasing people actually search, including question and Shorts variants.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-foreground">2. Write the packaging</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Lock a title with the{" "}
              <Link to="/youtube-title-generator" className="text-primary underline">
                title generator
              </Link>
              , then outline the video using the{" "}
              <Link to="/youtube-script-generator" className="text-primary underline">
                script generator
              </Link>{" "}
              so the hook matches the promise.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-foreground">3. Publish and measure</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Finish with a{" "}
              <Link to="/youtube-description-generator" className="text-primary underline">
                description
              </Link>
              ,{" "}
              <Link to="/youtube-hashtag-generator" className="text-primary underline">
                hashtags
              </Link>{" "}
              and an earnings check in the{" "}
              <Link to="/youtube-money-calculator" className="text-primary underline">
                money calculator
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {latest.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 pb-16">
          <h2 className="text-3xl font-bold text-primary">Latest from the growth blog</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {latest.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="rounded-3xl border border-border/60 bg-white/70 p-6 backdrop-blur-xl transition hover:-translate-y-1"
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-accent">{p.category}</p>
                <h3 className="mt-2 font-bold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{p.excerpt}</p>
              </Link>
            ))}
          </div>
          <Link to="/blog" className="mt-6 inline-block text-sm font-bold text-primary underline">
            Read all YouTube growth guides
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="text-3xl font-bold text-primary">Frequently asked questions</h2>
        <div className="mt-6 space-y-5">
          {homeFaqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-border/60 bg-white/70 p-5 backdrop-blur-xl">
              <h3 className="font-bold text-foreground">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
};

export default Index;

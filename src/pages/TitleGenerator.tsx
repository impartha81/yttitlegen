import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import TitleGeneratorWidget from "@/components/TitleGeneratorWidget";
import SeoContent from "@/components/SeoContent";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";
import { breadcrumbSchema, canonicalFor, faqSchema, getPageSeo } from "@/lib/seo";

const PATH = "/youtube-title-generator";

const faqs = [
  {
    q: "What is a YouTube title generator?",
    a: "It is a free tool that turns a short video topic into ten ready-to-use titles built on proven click-through formulas: numbers, curiosity gaps, power words and front-loaded keywords.",
  },
  {
    q: "Is the YouTube title generator really free?",
    a: "Yes. There is no signup, no credit card and no generation limit. You can regenerate as many title sets as you like and copy any result with one tap.",
  },
  {
    q: "How long should a YouTube title be?",
    a: "Aim for 50 to 60 characters so the full title survives truncation on mobile search, home feed and suggested videos. Keep your main keyword inside the first 40 characters.",
  },
  {
    q: "Can I use these titles for YouTube Shorts?",
    a: "Yes. Shorter, punchier variants in each set work well for Shorts, where viewers read the title on a small overlay while the video is already playing.",
  },
  {
    q: "Do generated titles guarantee more views?",
    a: "No tool can guarantee views. A strong title improves click-through rate, but retention, thumbnail quality and topic demand decide how far a video travels.",
  },
];

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "YouTube Title Generator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: canonicalFor(PATH),
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const TitleGenerator = () => {
  const seo = getPageSeo(PATH)!;
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    description: seo.description,
    url: canonicalFor(PATH),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: "BizinessInfo", url: canonicalFor("/") },
  };

  return (
    <main className="min-h-screen bg-background">
      <Seo
        path={PATH}
        schemas={[
          webPageSchema,
          softwareSchema,
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "YouTube Title Generator", path: PATH },
          ]),
        ]}
      />

      <nav className="mx-auto max-w-2xl px-4 pt-8 text-xs text-foreground/60" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">Title Generator</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-2xl px-4 pt-10 pb-12 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-[0_4px_12px_hsl(var(--primary)/0.08)]">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free • Unlimited • No signup
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          YouTube Title Generator
        </h1>
        <p className="mt-6 text-lg text-foreground/70 max-w-lg mx-auto leading-relaxed">
          Paste a topic and get ten SEO-friendly, high-CTR title options built from formulas that already
          work on YouTube search, browse and suggested traffic.
        </p>
      </div>

      <TitleGeneratorWidget idPrefix="tg" />

      <RelatedToolsBar currentHref={PATH} />

      <div className="mt-20">
        <SeoContent />
      </div>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-bold text-primary">YouTube title generator FAQs</h2>
        <div className="mt-6 space-y-5">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-border/60 bg-white/70 p-5 backdrop-blur-xl">
              <h3 className="font-bold text-foreground">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-foreground/70">
          Next step: research demand with the{" "}
          <Link to="/youtube-keyword-generator" className="text-primary underline">
            YouTube keyword generator
          </Link>
          , then write the full description using the{" "}
          <Link to="/youtube-description-generator" className="text-primary underline">
            description generator
          </Link>
          . More tactics live on the{" "}
          <Link to="/blog" className="text-primary underline">
            YouTube growth blog
          </Link>
          .
        </p>
      </section>

      <SiteFooter />
    </main>
  );
};

export default TitleGenerator;
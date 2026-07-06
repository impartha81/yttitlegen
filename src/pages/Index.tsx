import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { generateTitles } from "@/lib/titleGenerator";
import TitleCard from "@/components/TitleCard";
import SeoContent from "@/components/SeoContent";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import SiteFooter from "@/components/SiteFooter";

const categories = ["Education", "Tech", "Vlog", "Finance", "Fitness", "Gaming"];

const Index = () => {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("Education");
  const [titles, setTitles] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setTitles(generateTitles(topic, category));
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "YouTube Title Generator — Free AI Titles That Rank",
          description: "Create click-worthy YouTube titles in seconds with our free YouTube Title Generator. Boost CTR, views, and search rankings — no signup required.",
          url: "https://yttitlegen.lovable.app/",
          inLanguage: "en",
          isPartOf: { "@type": "WebSite", name: "YouTube Title Generator", url: "https://yttitlegen.lovable.app/" },
          publisher: { "@type": "Organization", name: "BizinessInfo", url: "https://yttitlegen.lovable.app/" },
        })}</script>
      </Helmet>
      <div className="mx-auto max-w-2xl px-4 pt-16 pb-12 text-center md:pt-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-[0_4px_12px_hsl(var(--primary)/0.08)]">
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          Free YouTube Title Generator
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-primary md:text-6xl leading-tight">
          Generate{" "}
          <span className="bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            Viral Titles
          </span>{" "}
          in Seconds
        </h1>
        <p className="mt-6 text-lg text-foreground/70 max-w-lg mx-auto leading-relaxed">
          Create SEO-friendly, click-worthy YouTube titles that boost your views. Just enter your topic and let the magic happen.
        </p>
      </div>

      {/* Generator */}
      <div className="mx-auto max-w-2xl px-4">
        <div className="rounded-[2.5rem] border border-white bg-white/80 backdrop-blur-xl p-8 shadow-[0_30px_60px_-12px_hsl(var(--primary)/0.18)] ring-1 ring-border/30">
          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="video-topic" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">Video Topic</label>
              <input
                id="video-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                placeholder="e.g. React Hooks, Morning Routine, Budget Tips..."
                className="w-full rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition shadow-[inset_0_2px_4px_hsl(var(--primary)/0.03)]"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="video-category" className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">Category</label>
              <div className="relative">
                <select
                  id="video-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition appearance-none shadow-[inset_0_2px_4px_hsl(var(--primary)/0.03)]"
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
              className="w-full rounded-2xl bg-primary py-5 text-sm font-bold text-primary-foreground transition-all shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)] hover:shadow-[0_25px_50px_-12px_hsl(var(--primary)/0.5)] hover:bg-[hsl(var(--primary-hover))] active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Generate Titles
            </button>
          </div>
        </div>

        {/* Results */}
        {titles.length > 0 && (
          <div className="mt-10 space-y-4">
            <div className="flex items-center justify-between px-2">
              <p className="text-sm font-bold uppercase tracking-widest text-foreground/60">Generated Ideas</p>
              <span className="text-[10px] font-bold rounded-full bg-accent/10 px-2 py-0.5 text-accent">
                {titles.length} Results
              </span>
            </div>
            {titles.map((t, i) => (
              <TitleCard key={`${t}-${i}`} title={t} index={i} />
            ))}
          </div>
        )}
      </div>

      <RelatedToolsBar currentHref="/" />

      <div className="mt-20">
        <SeoContent />
      </div>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
};

export default Index;

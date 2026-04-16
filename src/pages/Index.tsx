import { useState } from "react";
import { Sparkles } from "lucide-react";
import { generateTitles } from "@/lib/titleGenerator";
import TitleCard from "@/components/TitleCard";
import InfoSection from "@/components/InfoSection";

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
      {/* Hero */}
      <div className="mx-auto max-w-3xl px-4 pt-16 pb-12 text-center md:pt-24">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
          <Sparkles size={14} /> Free YouTube Title Generator
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Generate <span className="text-primary">Viral Titles</span> in Seconds
        </h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Create SEO-friendly, click-worthy YouTube titles that boost your views. Just enter your topic and let the magic happen.
        </p>
      </div>

      {/* Generator */}
      <div className="mx-auto max-w-2xl px-4">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Video Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                placeholder="e.g. React Hooks, Morning Routine, Budget Tips..."
                className="w-full rounded-xl border border-input bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-input bg-secondary px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition appearance-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <button
              onClick={handleGenerate}
              disabled={!topic.trim()}
              className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Generate Titles
            </button>
          </div>
        </div>

        {/* Results */}
        {titles.length > 0 && (
          <div className="mt-8 space-y-3">
            <h2 className="text-lg font-semibold text-foreground">Your Titles</h2>
            {titles.map((t, i) => (
              <TitleCard key={`${t}-${i}`} title={t} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Info Sections */}
      <div className="mx-auto max-w-2xl px-4 py-16 space-y-6">
        <InfoSection title="What is a YouTube Title Generator?">
          <p>A YouTube Title Generator is a tool that creates optimized, attention-grabbing titles for your videos. Great titles are the #1 factor in whether someone clicks on your video or scrolls past it.</p>
          <p>This tool combines proven title formulas — including numbers, power words, and curiosity triggers — with your specific topic to produce titles that are both SEO-friendly and irresistibly clickable.</p>
        </InfoSection>

        <InfoSection title="How to Write Viral YouTube Titles">
          <p><strong className="text-foreground">Use numbers.</strong> Titles like "7 Tips..." or "5 Mistakes..." consistently outperform vague alternatives. Numbers set clear expectations.</p>
          <p><strong className="text-foreground">Add power words.</strong> Words like "Ultimate," "Secret," "Insane," and "Proven" trigger emotional responses and boost click-through rates.</p>
          <p><strong className="text-foreground">Create curiosity gaps.</strong> Phrases like "Here's What Happened" or "You Won't Believe" make viewers need to click to satisfy their curiosity.</p>
          <p><strong className="text-foreground">Keep it under 60 characters.</strong> Shorter titles display fully in search results and are easier to scan on mobile devices.</p>
        </InfoSection>

        <InfoSection title="Tips for Getting More Views on YouTube">
          <p><strong className="text-foreground">Optimize your thumbnail.</strong> Your title and thumbnail work together — a compelling combo dramatically increases your click-through rate.</p>
          <p><strong className="text-foreground">Post consistently.</strong> The algorithm favors channels that upload on a regular schedule. Pick a pace you can maintain.</p>
          <p><strong className="text-foreground">Hook viewers in the first 5 seconds.</strong> Retention is king. Start with the most interesting part of your video to keep people watching.</p>
          <p><strong className="text-foreground">Use keywords naturally.</strong> Include your target keyword in the title, description, and tags — but never stuff them unnaturally.</p>
        </InfoSection>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        YouTube Title Generator — Built to help creators grow.
      </footer>
    </div>
  );
};

export default Index;

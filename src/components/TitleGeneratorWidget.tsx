import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { generateTitles } from "@/lib/titleGenerator";
import TitleCard from "@/components/TitleCard";

const categories = ["Education", "Tech", "Vlog", "Finance", "Fitness", "Gaming"];

interface Props {
  /** Unique id prefix so two widgets never collide on element ids. */
  idPrefix?: string;
}

const TitleGeneratorWidget = ({ idPrefix = "title" }: Props) => {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("Education");
  const [titles, setTitles] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setTitles(generateTitles(topic, category));
  };

  const topicId = `${idPrefix}-video-topic`;
  const categoryId = `${idPrefix}-video-category`;

  return (
    <div className="mx-auto max-w-2xl px-4">
      <div className="rounded-[2.5rem] border border-white bg-white/80 backdrop-blur-xl p-8 shadow-[0_30px_60px_-12px_hsl(var(--primary)/0.18)] ring-1 ring-border/30">
        <div className="space-y-6">
          <div className="space-y-2">
            <label htmlFor={topicId} className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
              Video Topic
            </label>
            <input
              id={topicId}
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="e.g. React Hooks, Morning Routine, Budget Tips..."
              className="w-full rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent transition shadow-[inset_0_2px_4px_hsl(var(--primary)/0.03)]"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor={categoryId} className="ml-1 block text-xs font-bold uppercase tracking-widest text-foreground/60">
              Category
            </label>
            <div className="relative">
              <select
                id={categoryId}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-border/50 bg-card px-5 py-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition appearance-none shadow-[inset_0_2px_4px_hsl(var(--primary)/0.03)]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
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
  );
};

export default TitleGeneratorWidget;
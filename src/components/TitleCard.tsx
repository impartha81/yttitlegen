import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface TitleCardProps {
  title: string;
  index: number;
}

const TitleCard = ({ title, index }: TitleCardProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(title);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="group flex items-center justify-between gap-4 rounded-[1.25rem] border border-white bg-card p-5 transition-all duration-300 shadow-[0_10px_25px_-5px_hsl(var(--primary)/0.10)] hover:shadow-[0_15px_35px_-8px_hsl(var(--primary)/0.18)] hover:-translate-y-1"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-semibold text-primary">
          {index + 1}
        </span>
        <p className="text-sm font-semibold text-foreground leading-snug pr-2">{title}</p>
      </div>
      <button
        onClick={handleCopy}
        aria-label="Copy title"
        className="shrink-0 rounded-xl p-2 text-accent transition-all hover:bg-secondary/60 hover:text-primary"
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
      </button>
    </div>
  );
};

export default TitleCard;

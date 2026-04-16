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
      className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
          {index + 1}
        </span>
        <p className="text-sm font-medium text-foreground leading-snug">{title}</p>
      </div>
      <button
        onClick={handleCopy}
        className="shrink-0 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary"
      >
        {copied ? (
          <span className="flex items-center gap-1"><Check size={12} /> Copied</span>
        ) : (
          <span className="flex items-center gap-1"><Copy size={12} /> Copy</span>
        )}
      </button>
    </div>
  );
};

export default TitleCard;

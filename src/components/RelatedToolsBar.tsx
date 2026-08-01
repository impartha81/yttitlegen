import { Link } from "react-router-dom";
import {
  Sparkles,
  FileText,
  Search,
  Hash,
  DollarSign,
  BookOpen,
  User,
  ScrollText,
} from "lucide-react";

type Tool = {
  name: string;
  short: string;
  href: string;
  icon: React.ElementType;
};

const tools: Tool[] = [
  { name: "YouTube Title Generator", short: "Title Generator", href: "/youtube-title-generator", icon: Sparkles },
  { name: "YouTube Description Generator", short: "Description Generator", href: "/youtube-description-generator", icon: FileText },
  { name: "YouTube Keyword Generator", short: "Keyword Generator", href: "/youtube-keyword-generator", icon: Search },
  { name: "YouTube Hashtag Generator", short: "Hashtag Generator", href: "/youtube-hashtag-generator", icon: Hash },
  { name: "YouTube Channel Name Generator", short: "Channel Name Generator", href: "/youtube-channel-name-generator", icon: User },
  { name: "YouTube Script Generator", short: "Script Generator", href: "/youtube-script-generator", icon: ScrollText },
  { name: "YouTube Money Calculator", short: "Money Calculator", href: "/youtube-money-calculator", icon: DollarSign },
  { name: "YouTube Growth Blog", short: "Growth Blog", href: "/blog", icon: BookOpen },
];

type Props = { currentHref?: string };

const RelatedToolsBar = ({ currentHref }: Props) => {
  return (
    <section
      aria-labelledby="related-youtube-seo-tools"
      className="mx-auto max-w-3xl px-4 mt-10"
    >
      <div className="rounded-[2rem] border border-white bg-white/70 backdrop-blur-xl p-6 md:p-8 shadow-[0_20px_40px_-20px_hsl(var(--primary)/0.18)]">
        <h2
          id="related-youtube-seo-tools"
          className="text-2xl md:text-3xl font-bold text-primary leading-tight tracking-tight"
        >
          Related YouTube SEO Tools
        </h2>
        <p className="mt-3 text-sm md:text-base text-foreground/70 leading-relaxed">
          Explore the rest of the free suite — title, keyword, description, hashtag, channel name and script
          generators plus the earnings calculator — or read the growth blog for the strategy behind them.
        </p>

        <nav aria-label="Related YouTube SEO tools" className="mt-5">
          <ul
            className="flex flex-wrap gap-2.5 px-6 md:px-8 pb-2"
          >
            {tools.map(({ name, short, href, icon: Icon }) => {
              const active = currentHref === href;
              return (
                <li key={name} className="shrink-0">
                  <Link
                    to={href}
                    aria-label={name}
                    aria-current={active ? "page" : undefined}
                    title={name}
                    className={[
                      "inline-flex items-center gap-2 h-11 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-all",
                      active
                        ? "bg-primary text-primary-foreground border-primary shadow-[0_10px_25px_-12px_hsl(var(--primary)/0.5)]"
                        : "bg-card text-foreground border-border/50 hover:bg-secondary hover:text-primary hover:-translate-y-0.5 hover:border-primary/30 active:scale-[0.97]",
                    ].join(" ")}
                  >
                    <Icon size={16} className={active ? "text-primary-foreground" : "text-accent"} />
                    {short}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default RelatedToolsBar;
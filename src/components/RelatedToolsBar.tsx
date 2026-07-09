import { Link } from "react-router-dom";
import {
  Sparkles,
  FileText,
  Search,
  Hash,
  Tags,
  Film,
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
  { name: "YouTube Title Generator", short: "Title Generator", href: "/", icon: Sparkles },
  { name: "YouTube Description Generator", short: "Description Generator", href: "/youtube-description-generator", icon: FileText },
  { name: "YouTube Keyword Generator", short: "Keyword Generator", href: "/youtube-keyword-generator", icon: Search },
  { name: "YouTube Hashtag Generator", short: "Hashtag Generator", href: "/youtube-hashtag-generator", icon: Hash },
  { name: "YouTube Tag Generator", short: "Tag Generator", href: "/", icon: Tags },
  { name: "YouTube Shorts Title Generator", short: "Shorts Title Generator", href: "/", icon: Film },
  { name: "YouTube Channel Name Generator", short: "Channel Name Generator", href: "/youtube-channel-name-generator", icon: User },
  { name: "YouTube Script Generator", short: "Script Generator", href: "/youtube-script-generator", icon: ScrollText },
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
          Explore our free YouTube SEO tools including YouTube Title Generator, YouTube Keyword Generator,
          YouTube Description Generator, YouTube Hashtag Generator, and YouTube Tag Generator to improve
          video rankings and increase views.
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
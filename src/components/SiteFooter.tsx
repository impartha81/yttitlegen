import { Link } from "react-router-dom";

const linkGroups = [
  {
    heading: "Tools",
    links: [
      { to: "/youtube-title-generator", label: "YouTube Title Generator" },
      { to: "/youtube-keyword-generator", label: "YouTube Keyword Generator" },
      { to: "/youtube-description-generator", label: "YouTube Description Generator" },
      { to: "/youtube-script-generator", label: "YouTube Script Generator" },
      { to: "/youtube-hashtag-generator", label: "YouTube Hashtag Generator" },
      { to: "/youtube-channel-name-generator", label: "YouTube Channel Name Generator" },
      { to: "/youtube-money-calculator", label: "YouTube Money Calculator" },
    ],
  },
  {
    heading: "Company",
    links: [
      { to: "/blog", label: "Blog" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/terms-of-service", label: "Terms of Service" },
      { to: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

const SiteFooter = () => {
  return (
    <footer className="mt-16 border-t border-border/40 bg-white/50 backdrop-blur-xl">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="text-base font-bold text-primary">BizinessInfo</h3>
            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
              Free YouTube SEO tools built by BizinessInfo to help creators grow faster with better titles,
              descriptions, and keywords.
            </p>
          </div>
          {linkGroups.map((g) => (
            <nav key={g.heading} aria-label={g.heading}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/60">{g.heading}</h3>
              <ul className="mt-3 space-y-2">
                {g.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="text-sm text-foreground/80 hover:text-primary transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 border-t border-border/40 pt-6 text-center text-xs text-foreground/60">
          © {new Date().getFullYear()} BizinessInfo. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
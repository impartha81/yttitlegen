export const SITE = "https://yttitlegen.lovable.app";
export const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";
export const OG_IMAGE_ALT = "BizinessInfo — free YouTube AI and SEO tools";
export const BRAND = "BizinessInfo";

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: string;
}

/** Single source of truth for every indexable route's head metadata. */
export const pages: PageSeo[] = [
  {
    path: "/",
    title: "YouTube AI Tools — Free Title, Keyword & SEO Suite",
    description:
      "Free YouTube AI tools in one place: generate titles, keywords, descriptions, scripts, hashtags, channel names and earnings estimates. No signup needed.",
    ogTitle: "Free YouTube AI Tools for Creators",
    ogDescription:
      "One free suite of YouTube AI tools — titles, keywords, descriptions, scripts, hashtags and revenue estimates. Built for creators, no signup.",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/youtube-title-generator",
    title: "YouTube Title Generator — Free AI Titles That Rank",
    description:
      "Generate 10 click-worthy YouTube titles per topic with our free AI title generator. Proven CTR formulas, keyword placement and Shorts-ready ideas.",
    ogTitle: "Free AI YouTube Title Generator",
    ogDescription:
      "Turn any video topic into 10 SEO-friendly, high-CTR YouTube titles in one click. Free, unlimited, no account required.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/youtube-keyword-generator",
    title: "YouTube Keyword Generator — Free Long-Tail Research",
    description:
      "Find long-tail, question and trending YouTube keywords for any niche. Free keyword generator with search-intent grouping and Shorts keyword ideas.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/youtube-description-generator",
    title: "YouTube Description Generator — Free SEO Descriptions",
    description:
      "Write full YouTube descriptions with hooks, chapters, links and tags in seconds. Free description generator built for watch time and search rankings.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/youtube-script-generator",
    title: "YouTube Script Generator — Free Retention Scripts",
    description:
      "Generate hook, intro, body, examples and outro scripts for any video topic. Free YouTube script generator tuned for audience retention and pacing.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/youtube-hashtag-generator",
    title: "YouTube Hashtag Generator — Free Trending Hashtags",
    description:
      "Get trending, niche, broad and Shorts hashtags for any video topic. Free YouTube hashtag generator with copy-all output and category targeting.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/youtube-channel-name-generator",
    title: "YouTube Channel Name Generator — Free Brand Ideas",
    description:
      "Generate memorable, brandable YouTube channel names by niche, keyword and style. Free name generator with handle ideas you can claim today.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/youtube-money-calculator",
    title: "YouTube Money Calculator — Free Earnings Estimator",
    description:
      "Estimate YouTube earnings from views using CPM or RPM, country and niche. Free calculator showing low, average and high monthly revenue ranges.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/blog",
    title: "YouTube Growth Blog — SEO Guides for Creators",
    description:
      "Practical YouTube growth guides on titles, keywords, thumbnails, Shorts, retention and monetisation — written for creators who want more views.",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    path: "/about",
    title: "About BizinessInfo — Free YouTube SEO Tools",
    description:
      "Learn who builds the free BizinessInfo YouTube tools, why every tool stays free and signup-free, and the creator-first principles behind the suite.",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/contact",
    title: "Contact BizinessInfo — Support & Partnerships",
    description:
      "Contact the BizinessInfo team for tool support, bug reports, feature requests, partnership ideas or press enquiries about our YouTube SEO tools.",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy — BizinessInfo YouTube Tools",
    description:
      "How BizinessInfo handles data: what analytics we use, what we never store, cookie details, third-party services and how to make a privacy request.",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service — BizinessInfo YouTube Tools",
    description:
      "The terms that govern your use of BizinessInfo YouTube tools, including acceptable use, ownership of generated output, liability limits and changes.",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    path: "/disclaimer",
    title: "Disclaimer — BizinessInfo YouTube Tools",
    description:
      "Our tools give suggestions and estimates only. Read why BizinessInfo makes no guarantee of views, rankings, earnings or monetisation outcomes.",
    changefreq: "yearly",
    priority: "0.3",
  },
];

export const getPageSeo = (path: string) => pages.find((p) => p.path === path);

export const canonicalFor = (path: string) => `${SITE}${path === "/" ? "/" : path}`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BizinessInfo",
  url: `${SITE}/`,
  logo: `${SITE}/favicon.png`,
  description: "Free YouTube AI and SEO tools for creators.",
};

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: canonicalFor(t.path),
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  h1: string;
  description: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  category: string;
  intro: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  conclusion: string[];
  cta: { text: string; label: string; to: string };
  relatedTools: { to: string; label: string }[];
}
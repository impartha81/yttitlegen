import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import SiteFooter from "@/components/SiteFooter";
import RelatedToolsBar from "@/components/RelatedToolsBar";
import { blogPosts } from "@/data/blogPosts";
import { breadcrumbSchema, canonicalFor, getPageSeo } from "@/lib/seo";

const PATH = "/blog";

const Blog = () => {
  const seo = getPageSeo(PATH)!;
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "BizinessInfo YouTube Growth Blog",
    description: seo.description,
    url: canonicalFor(PATH),
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      url: `${canonicalFor(PATH)}/${p.slug}`,
      author: { "@type": "Organization", name: "BizinessInfo" },
    })),
  };

  return (
    <main className="min-h-screen bg-background">
      <Seo
        path={PATH}
        schemas={[
          listSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: PATH },
          ]),
        ]}
      />

      <nav className="mx-auto max-w-5xl px-4 pt-8 text-xs text-foreground/60" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">Blog</li>
        </ol>
      </nav>

      <header className="mx-auto max-w-3xl px-4 pt-10 pb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl leading-tight">
          YouTube Growth Blog
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-foreground/70">
          Deep, practical guides on the parts of YouTube that actually move views: packaging, keyword
          research, retention, Shorts distribution and revenue. No fluff, no recycled advice.
        </p>
      </header>

      <div className="mx-auto max-w-5xl px-4">
        <div className="grid gap-5 md:grid-cols-2">
          {blogPosts.map((p) => (
            <article
              key={p.slug}
              className="rounded-3xl border border-border/60 bg-white/70 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_hsl(var(--primary)/0.22)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
                {p.category} • {p.readMinutes} min read
              </p>
              <h2 className="mt-2 text-xl font-bold leading-snug text-primary">
                <Link to={`/blog/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{p.excerpt}</p>
              <Link to={`/blog/${p.slug}`} className="mt-4 inline-block text-sm font-bold text-primary underline">
                Read the guide
              </Link>
            </article>
          ))}
        </div>
      </div>

      <RelatedToolsBar currentHref={PATH} />
      <SiteFooter />
    </main>
  );
};

export default Blog;
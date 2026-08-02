import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import SiteFooter from "@/components/SiteFooter";
import NotFound from "@/pages/NotFound";
import { blogPosts } from "@/data/blogPosts";
import { OG_IMAGE, breadcrumbSchema, canonicalFor, faqSchema } from "@/lib/seo";

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  const path = `/blog/${post.slug}`;
  const url = canonicalFor(path);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.h1,
    name: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: OG_IMAGE,
    author: { "@type": "Organization", name: "BizinessInfo", url: canonicalFor("/") },
    publisher: {
      "@type": "Organization",
      name: "BizinessInfo",
      url: canonicalFor("/"),
      logo: { "@type": "ImageObject", url: `${canonicalFor("/")}favicon.png` },
    },
    articleSection: post.category,
  };

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <Seo
        path={path}
        title={post.title}
        description={post.description}
        type="article"
        schemas={[
          articleSchema,
          faqSchema(post.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.h1, path },
          ]),
        ]}
      />

      <nav className="mx-auto max-w-3xl px-4 pt-8 text-xs text-foreground/60" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link to="/blog" className="hover:text-primary">
              Blog
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">{post.category}</li>
        </ol>
      </nav>

      <article className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            {post.category} • {post.readMinutes} min read
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-primary md:text-5xl leading-tight">
            {post.h1}
          </h1>
          <p className="mt-3 text-sm text-foreground/60">
            Published{" "}
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </time>
          </p>
        </header>

        <div className="space-y-5 text-base leading-relaxed text-foreground/80">
          {post.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {post.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-bold text-primary">{s.heading}</h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-foreground/80">
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.bullets && (
                <ul className="list-disc space-y-2 pl-6">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <aside className="mt-12 rounded-3xl border border-border/60 bg-white/70 p-6 backdrop-blur-xl">
          <p className="text-base text-foreground/80">{post.cta.text}</p>
          <Link
            to={post.cta.to}
            className="mt-4 inline-block rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:bg-[hsl(var(--primary-hover))]"
          >
            {post.cta.label}
          </Link>
        </aside>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-primary">FAQs</h2>
          <div className="mt-4 space-y-4">
            {post.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-border/60 bg-white/70 p-5 backdrop-blur-xl">
                <h3 className="font-bold text-foreground">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-4 text-base leading-relaxed text-foreground/80">
          <h2 className="text-2xl font-bold text-primary">Wrapping up</h2>
          {post.conclusion.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-primary">Tools mentioned in this guide</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.relatedTools.map((t) => (
              <li key={t.to + t.label}>
                <Link
                  to={t.to}
                  className="inline-block rounded-full border border-border/60 bg-white/70 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-secondary/50"
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-primary">Keep reading</h2>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/blog/${r.slug}`} className="text-primary underline">
                    {r.title}
                  </Link>
                  <span className="block text-sm text-foreground/60">{r.excerpt}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      <SiteFooter />
    </main>
  );
};

export default BlogPost;
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SiteFooter from "./SiteFooter";
import { getPageSeo } from "@/lib/seo";

interface LegalPageProps {
  title: string;
  description: string;
  path: string;
  heading: string;
  breadcrumbLabel: string;
  updated?: string;
  children: React.ReactNode;
  noindex?: boolean;
}

const SITE = "https://yttitlegen.lovable.app";
const OG_IMAGE = "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/1b2a5a94-20e0-4959-ab93-163a3a316a30";

const LegalPage = ({ title, description, path, heading, breadcrumbLabel, updated, children, noindex }: LegalPageProps) => {
  const registry = getPageSeo(path);
  const pageTitle = registry?.title ?? title;
  const pageDescription = registry?.description ?? description;
  const canonical = `${SITE}${path}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: breadcrumbLabel, item: canonical },
    ],
  };
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageTitle,
    description: pageDescription,
    url: canonical,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: "YouTube Title Generator", url: `${SITE}/` },
    breadcrumb: breadcrumbSchema,
  };

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonical} />
        <meta
          name="robots"
          content={noindex ? "noindex,follow" : "index,follow,max-snippet:-1,max-image-preview:large"}
        />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="BizinessInfo" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:alt" content="BizinessInfo — free YouTube SEO tools" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
      </Helmet>

      <nav className="mx-auto max-w-3xl px-4 pt-8 text-xs text-foreground/60" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-primary">{breadcrumbLabel}</li>
        </ol>
      </nav>

      <article className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl leading-tight">{heading}</h1>
          {updated && (
            <p className="mt-3 text-sm text-foreground/60">Last updated: {updated}</p>
          )}
        </header>
        <div className="prose-legal space-y-5 text-base leading-relaxed text-foreground/80 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mt-8 [&_h2]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-4 [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
          {children}
        </div>
      </article>

      <SiteFooter />
    </main>
  );
};

export default LegalPage;
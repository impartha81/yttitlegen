import { Link } from "react-router-dom";
import RelatedToolsBar from "./RelatedToolsBar";
import SiteFooter from "./SiteFooter";
import Seo from "./Seo";
import { canonicalFor, getPageSeo } from "@/lib/seo";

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

const LegalPage = ({ title, description, path, heading, breadcrumbLabel, updated, children, noindex }: LegalPageProps) => {
  const registry = getPageSeo(path);
  const pageTitle = registry?.title ?? title;
  const pageDescription = registry?.description ?? description;
  const canonical = canonicalFor(path);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalFor("/") },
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
    isPartOf: { "@type": "WebSite", name: "BizinessInfo", url: canonicalFor("/") },
    breadcrumb: breadcrumbSchema,
  };

  return (
    <main className="min-h-screen bg-background">
      <Seo
        path={path}
        title={pageTitle}
        description={pageDescription}
        type="article"
        noindex={noindex}
        schemas={[webPageSchema, breadcrumbSchema]}
      />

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

      <RelatedToolsBar currentHref={path} />

      <SiteFooter />
    </main>
  );
};

export default LegalPage;
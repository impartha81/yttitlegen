import { Helmet } from "react-helmet-async";
import { OG_IMAGE, OG_IMAGE_ALT, canonicalFor, getPageSeo } from "@/lib/seo";

interface SeoProps {
  /** Route path, used for the self-referencing canonical + og:url. */
  path: string;
  /** Overrides for routes that are not in the static registry (e.g. blog posts). */
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  noindex?: boolean;
  schemas?: unknown[];
  children?: React.ReactNode;
}

/**
 * The single head-metadata component for every page: exactly one title,
 * one meta description and one self-referencing canonical per route.
 */
const Seo = ({
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  type = "website",
  noindex,
  schemas = [],
  children,
}: SeoProps) => {
  const registry = getPageSeo(path);
  const finalTitle = title ?? registry?.title ?? "BizinessInfo — Free YouTube AI Tools";
  const finalDesc = description ?? registry?.description ?? "";
  const canonical = canonicalFor(path);
  const socialTitle = ogTitle ?? registry?.ogTitle ?? finalTitle;
  const socialDesc = ogDescription ?? registry?.ogDescription ?? finalDesc;

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDesc} />
      <link rel="canonical" href={canonical} />
      <meta
        name="robots"
        content={noindex ? "noindex,follow" : "index,follow,max-snippet:-1,max-image-preview:large"}
      />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={socialDesc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="BizinessInfo" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:alt" content={OG_IMAGE_ALT} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={socialTitle} />
      <meta name="twitter:description" content={socialDesc} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content={OG_IMAGE_ALT} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
      {children}
    </Helmet>
  );
};

export default Seo;
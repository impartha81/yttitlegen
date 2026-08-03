import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import type { Plugin } from "vite";
import { BRAND, OG_IMAGE, OG_IMAGE_ALT, SITE, canonicalFor, pages } from "../src/lib/seo";

interface BlogEntry {
  slug: string;
  title: string;
  description: string;
  date: string;
  ogTitle?: string;
  ogDescription?: string;
}

async function loadBlog(): Promise<BlogEntry[]> {
  try {
    const mod = (await import("../src/data/blogPosts")) as { blogPosts?: BlogEntry[] };
    return mod.blogPosts ?? [];
  } catch {
    return [];
  }
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function rewriteHead(
  html: string,
  seo: { path: string; title: string; description: string; ogTitle?: string; ogDescription?: string },
) {
  const canonical = canonicalFor(seo.path);
  const social = seo.ogTitle ?? seo.title;
  const socialDesc = seo.ogDescription ?? seo.description;
  const tags = [
    `<title data-rh="true">${esc(seo.title)}</title>`,
    `<meta data-rh="true" name="description" content="${esc(seo.description)}">`,
    `<link data-rh="true" rel="canonical" href="${canonical}">`,
    `<meta data-rh="true" name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">`,
    `<meta data-rh="true" property="og:title" content="${esc(social)}">`,
    `<meta data-rh="true" property="og:description" content="${esc(socialDesc)}">`,
    `<meta data-rh="true" property="og:url" content="${canonical}">`,
    `<meta data-rh="true" property="og:type" content="website">`,
    `<meta data-rh="true" property="og:site_name" content="${BRAND}">`,
    `<meta data-rh="true" property="og:image" content="${OG_IMAGE}">`,
    `<meta data-rh="true" property="og:image:alt" content="${esc(OG_IMAGE_ALT)}">`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image">`,
    `<meta data-rh="true" name="twitter:title" content="${esc(social)}">`,
    `<meta data-rh="true" name="twitter:description" content="${esc(socialDesc)}">`,
    `<meta data-rh="true" name="twitter:image" content="${OG_IMAGE}">`,
    `<meta data-rh="true" name="twitter:image:alt" content="${esc(OG_IMAGE_ALT)}">`,
  ].join("\n    ");

  return html.replace("<!-- route-seo -->", tags);
}

function buildSitemap(blog: BlogEntry[]) {
  const staticEntries = pages.map((p) => ({
    loc: canonicalFor(p.path),
    lastmod: undefined as string | undefined,
    changefreq: p.changefreq ?? "monthly",
    priority: p.priority ?? "0.5",
  }));
  const blogEntries = blog.map((b) => ({
    loc: `${SITE}/blog/${b.slug}`,
    lastmod: b.date,
    changefreq: "monthly" as const,
    priority: "0.7",
  }));
  const urls = [...staticEntries, ...blogEntries].map((e) =>
    [
      "  <url>",
      `    <loc>${e.loc}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      `    <changefreq>${e.changefreq}</changefreq>`,
      `    <priority>${e.priority}</priority>`,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

/**
 * Writes a per-route HTML file with route-specific head tags (title,
 * description, canonical, OG/Twitter) so crawlers that do not execute
 * JavaScript see unique, self-referencing metadata for every URL.
 * Also regenerates sitemap.xml from the same registry.
 */
export function seoPlugin(): Plugin {
  return {
    name: "seo-prerender-heads",
    apply: "build",
    async writeBundle(options) {
      const outDir = options.dir ?? resolve("dist");
      const indexPath = resolve(outDir, "index.html");
      let baseHtml = "";
      try {
        baseHtml = readFileSync(indexPath, "utf8");
      } catch {
        return;
      }
      const blog = await loadBlog();

      const routes = [
        ...pages,
        ...blog.map((b) => ({
          path: `/blog/${b.slug}`,
          title: b.title,
          description: b.description,
        })),
      ];

      for (const seo of routes) {
        const html = rewriteHead(baseHtml, seo);
        if (seo.path === "/") {
          writeFileSync(indexPath, html);
          continue;
        }
        const target = resolve(outDir, `.${seo.path}/index.html`);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, html);
      }

      const sitemap = buildSitemap(blog);
      writeFileSync(resolve(outDir, "sitemap.xml"), sitemap);
      try {
        writeFileSync(resolve("public/sitemap.xml"), sitemap);
      } catch {
        /* public/ may be read-only in some environments */
      }
      console.log(`[seo] wrote ${routes.length} prerendered heads + sitemap.xml`);
    },
  };
}
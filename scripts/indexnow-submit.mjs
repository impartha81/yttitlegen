#!/usr/bin/env node
/**
 * IndexNow submitter — pings Bing, Yandex, and all IndexNow-compatible
 * search engines (api.indexnow.org fans out to every participating engine).
 * Spec: https://www.indexnow.org/documentation
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs                # submit every URL from sitemap.xml
 *   node scripts/indexnow-submit.mjs <url> [<url>]  # submit specific URLs
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "yttitlegen.lovable.app";
const KEY = "4d6864fcc878c7482ed848bc03b84a34";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/IndexNow";

const __dirname = dirname(fileURLToPath(import.meta.url));

function urlsFromSitemap() {
  const sitemapPath = resolve(__dirname, "..", "public", "sitemap.xml");
  const xml = readFileSync(sitemapPath, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].trim())
    .filter((u) => u.includes(HOST));
}

async function submit(urls) {
  if (!urls.length) {
    console.log("[IndexNow] No URLs to submit.");
    return;
  }
  const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };
  console.log(`[IndexNow] Submitting ${urls.length} URL(s) to ${ENDPOINT}`);
  urls.forEach((u) => console.log(`  • ${u}`));

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = await res.text().catch(() => "");
  if (res.status === 200 || res.status === 202) {
    console.log(`[IndexNow] ✓ Success (HTTP ${res.status}) ${text}`);
  } else {
    console.error(`[IndexNow] ✗ Failed (HTTP ${res.status}): ${text}`);
    process.exitCode = 1;
  }
}

const cliUrls = process.argv.slice(2);
await submit(cliUrls.length ? cliUrls : urlsFromSitemap());

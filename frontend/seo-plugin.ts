// Build-time SEO files: sitemap.xml and robots.txt, generated from the real list of pages and
// services so they never go out of date. Also fills the site address into index.html (__SITE_URL__).
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

const STATIC_PAGES = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/products", priority: "0.9", changefreq: "monthly" },
  { path: "/about", priority: "0.7", changefreq: "monthly" },
  { path: "/contact", priority: "0.8", changefreq: "yearly" },
];

function serviceSlugs(root: string): string[] {
  const src = fs.readFileSync(path.join(root, "src/data/services.ts"), "utf8");
  return [...src.matchAll(/^\s*slug:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1]!);
}

function sitemap(siteUrl: string, root: string) {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    ...STATIC_PAGES,
    ...serviceSlugs(root).map((slug) => ({ path: `/services/${slug}`, priority: "0.8", changefreq: "monthly" })),
  ];
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${siteUrl}${p.path === "/" ? "/" : p.path}</loc>\n    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function robots(siteUrl: string) {
  return `# Mind3.ai Solutions\nUser-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

export function seoFiles(): Plugin {
  let siteUrl = "https://mind3.ai";
  let root = process.cwd();
  return {
    name: "mind3-seo-files",
    configResolved(config) {
      root = config.root;
      siteUrl = (config.env["VITE_SITE_URL"] || process.env["VITE_SITE_URL"] || siteUrl).replace(/\/+$/, "");
    },
    // "pre": fill in the address before Vite processes links in index.html.
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.replaceAll("__SITE_URL__", siteUrl),
    },
    // During `npm run dev`
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === "/sitemap.xml") {
          res.setHeader("content-type", "application/xml; charset=utf-8");
          res.end(sitemap(siteUrl, root));
        } else if (req.url === "/robots.txt") {
          res.setHeader("content-type", "text/plain; charset=utf-8");
          res.end(robots(siteUrl));
        } else next();
      });
    },
    // In the production build (dist/)
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap(siteUrl, root) });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots(siteUrl) });
    },
  };
}

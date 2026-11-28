// Search-engine and social-share tags for every page.
// The site's public address: set VITE_SITE_URL (e.g. on Vercel) if it is not https://mind3.ai.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://mind3.ai").replace(/\/+$/, "");
export const SITE_NAME = "Mind3.ai Solutions";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

type SeoInput = {
  /** Page title (the site name is added automatically). */
  title: string;
  /** 140–160 characters: what the page offers, written for people searching. */
  description: string;
  /** Path of the page, e.g. "/about". */
  path: string;
  keywords?: string;
};

/** Builds `head()` content for a route: title, description, canonical URL, Open Graph and Twitter tags. */
export function seo({ title, description, path, keywords }: SeoInput) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

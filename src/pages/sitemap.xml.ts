import type { APIRoute } from "astro";
import { sitePages } from "../constants/site-pages";
import { getSortedPostsList } from "../utils/content-utils";
import { getPostUrl } from "../utils/url-utils";
import { escapeXml } from "../utils/xml-utils";

export const GET: APIRoute = async ({ site, url }) => {
  const posts = await getSortedPostsList();
  const paths = [...sitePages.map(({ href }) => href), ...posts.map(getPostUrl)];
  const entries = paths.map((path) => `<url><loc>${escapeXml(new URL(path, site ?? url).href)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};

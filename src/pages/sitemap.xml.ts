import type { APIRoute } from 'astro';
import { escapeXml, getPosts, sitePages } from '../lib/blog';

export const GET: APIRoute = async ({ site, url }) => {
  const paths = [...sitePages.map(({ href }) => href), ...(await getPosts()).map(({ data }) => data.path)];
  const entries = paths.map((path) => `<url><loc>${escapeXml(new URL(path, site ?? url).href)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};

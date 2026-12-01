import type { APIRoute } from "astro";
import { profileConfig, siteConfig } from "../config";
import { getSortedPostsList } from "../utils/content-utils";
import { getPostUrl } from "../utils/url-utils";
import { escapeXml } from "../utils/xml-utils";

const atomDate = (date: Date) => `${date.toISOString().slice(0, 10)}T00:00:00+08:00`;

export const GET: APIRoute = async ({ site, url }) => {
  const posts = await getSortedPostsList();
  const home = new URL("/", site ?? url).href;
  const feed = new URL("feed.xml", home).href;
  const subtitle = profileConfig.bio ?? siteConfig.subtitle ?? "";
  const entries = posts.map((post) => {
    const href = new URL(getPostUrl(post), home).href;
    const id = href.slice(0, -1);
    const { title, published, description } = post.data;
    const summary = description ? `<summary>${escapeXml(description)}</summary>` : "";
    return `<entry><id>${escapeXml(id)}</id><title>${escapeXml(title)}</title><link href="${escapeXml(href)}"/><updated>${atomDate(published)}</updated>${summary}</entry>`;
  });
  const updated = posts[0] ? atomDate(posts[0].data.published) : "1970-01-01T00:00:00Z";
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN"><id>${feed}</id><title>${escapeXml(siteConfig.title)}</title><subtitle>${escapeXml(subtitle)}</subtitle><link rel="self" href="${feed}"/><link href="${home}"/><author><name>${escapeXml(profileConfig.name)}</name></author><updated>${updated}</updated>${entries.join("")}</feed>`,
    { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } },
  );
};

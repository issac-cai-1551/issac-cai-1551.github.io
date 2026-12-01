import type { APIRoute } from 'astro';
import { blog, escapeXml, getPosts } from '../lib/blog';

export const GET: APIRoute = async ({ site, url }) => {
  const posts = await getPosts();
  const home = new URL('/', site ?? url).href;
  const feed = new URL('feed.xml', home).href;
  const entries = posts.map(({ data }) => {
    const href = new URL(data.path, home).href;
    const id = href.slice(0, -1);
    const updated = `${data.date}T00:00:00+08:00`;
    const summary = data.description ? `<summary>${escapeXml(data.description)}</summary>` : '';
    return `<entry><id>${escapeXml(id)}</id><title>${escapeXml(data.title)}</title><link href="${escapeXml(href)}"/><updated>${updated}</updated>${summary}</entry>`;
  });
  const updated = posts[0] ? `${posts[0].data.date}T00:00:00+08:00` : '1970-01-01T00:00:00Z';
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN"><id>${feed}</id><title>${escapeXml(blog.title)}</title><subtitle>${escapeXml(blog.description)}</subtitle><link rel="self" href="${feed}"/><link href="${home}"/><author><name>${escapeXml(blog.author)}</name></author><updated>${updated}</updated>${entries.join('')}</feed>`,
    { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } },
  );
};

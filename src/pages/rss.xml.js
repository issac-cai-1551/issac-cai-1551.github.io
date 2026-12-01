import rss from '@astrojs/rss';
import { blog, getPosts } from '../lib/blog';

export async function GET({ site }) {
  const posts = await getPosts();
  return rss({
    title: blog.title,
    description: blog.description,
    site,
    items: posts.map(({ data }) => ({
      title: data.title,
      description: data.description,
      pubDate: new Date(data.date),
      link: data.path,
    })),
  });
}

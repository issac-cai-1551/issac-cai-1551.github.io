import { getCollection } from 'astro:content';

export const blog = {
  title: 'Czp 个人网站',
  description: '本人的个人博客，看了也没有意义的.',
  tagline: '.....',
  author: '蔡泽平',
  avatar: '/assets/images/OIP.jpg',
};

export const navigation = [
  { href: '/', label: '首页' },
  { href: '/blog/', label: '博客' },
  { href: '/year-archive/', label: '归档' },
  { href: '/categories/', label: '分类' },
  { href: '/tags/', label: '标签' },
  { href: '/app/', label: 'Apps' },
  { href: '/about/', label: '关于' },
];

export const sitePages = [
  ...navigation,
  { href: '/abc/de/', label: '测试' },
  { href: '/sitemap/', label: '站点地图' },
];

export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) =>
    b.data.date.localeCompare(a.data.date) || a.data.path.localeCompare(b.data.path, 'zh-CN')
  );
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('zh-CN', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}

export function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

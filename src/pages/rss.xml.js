import rss from '@astrojs/rss';
import content from '../data/content.json';
import { CATEGORY_LABELS } from '../data/categories';
import { getPublishedPosts } from '../utils/blog';

export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: content.meta.title,
    description: content.meta.description,
    site: new URL('/', context.site).href,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/${p.id}/`,
      categories: [CATEGORY_LABELS[p.data.category], ...p.data.tags],
    })),
    customData: '<language>en</language>',
  });
}

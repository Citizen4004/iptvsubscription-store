import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { ACTIVE_MAX_WAVE, WAVE_1_SLUGS } from '../data/indexing-waves';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const included =
    ACTIVE_MAX_WAVE >= 4
      ? posts
      : posts.filter((p) => WAVE_1_SLUGS.has(p.id));

  const urls = included
    .sort((a, b) => a.id.localeCompare(b.id))
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE.domain}/blog/${p.id}/</loc>\n    <lastmod>${p.data.dateModified}</lastmod>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

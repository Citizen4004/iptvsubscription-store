import type { APIRoute } from 'astro';
import { BLOG_CATEGORIES, SITE } from '../data/site';

const CORE_PATHS = [
  '/',
  '/pricing/',
  '/standard/',
  '/premium/',
  '/compare/',
  '/product/',
  '/apps/',
  '/watch-iptv-together/',
  '/about-us/',
  '/refund-policy/',
  '/chat/',
  '/signup/',
  '/search/',
  '/affiliate/',
  '/ai/',
  '/blog/',
  ...BLOG_CATEGORIES.map((c) => `/blog/category/${c.slug}/`),
];

export const GET: APIRoute = () => {
  const urls = CORE_PATHS.map(
    (p) => `  <url>\n    <loc>${SITE.domain}${p}</loc>\n    <lastmod>${SITE.lastUpdated}</lastmod>\n  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

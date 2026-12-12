import type { APIRoute } from 'astro';
import { POSTS } from '../config';

const pages = [
  '/', '/services/ai-agent-development', '/solutions/travel-booking-automation', '/book-audit',
  '/tools/travel-booking-roi-calculator', '/about', '/blog',
  ...POSTS.filter((p) => p.live).map((p) => `/blog/${p.slug}`),
];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages
      .map((p) => `<url><loc>${site!.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}${p}</loc></url>`)
      .join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );

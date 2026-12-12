import { defineMiddleware } from 'astro:middleware';

// Pages link to "/about" and "/logo.svg". When the site is served from a sub-folder
// (BASE_PATH, e.g. a github.io review copy), prefix those links at build time.
// With no sub-folder, for example on the real domain, this changes nothing.
const prefix = import.meta.env.BASE_URL.replace(/\/$/, '');

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!prefix || !response.headers.get('content-type')?.includes('text/html')) return response;

  const html = (await response.text()).replace(/\b(href|src|action)="(\/(?!\/)[^"]*)"/g, (match, attr, url) =>
    url === prefix || url.startsWith(`${prefix}/`) ? match : `${attr}="${prefix}${url}"`,
  );
  return new Response(html, { status: response.status, headers: response.headers });
});

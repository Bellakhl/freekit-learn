import type { APIRoute } from 'astro';
import { languages } from '../i18n/utils';
import { tutorials } from '../data/tutorials';

const origin = (import.meta.env.SITE ?? 'https://freekit.example.com').replace(/\/+$/, '');

/** Paths that exist in both languages, with the trailing slash Astro outputs. */
const sharedPaths = ['/', '/tutorials/', '/templates/', '/about/'];

const alternates = (sub: string) =>
  languages
    .map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${origin}/${lang}${sub}" />`)
    .join('\n');

function urlEntry(loc: string, sub: string, priority: string, changefreq = 'monthly') {
  return `  <url>
    <loc>${origin}${loc}</loc>
${alternates(sub)}
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/en${sub}" />
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export const GET: APIRoute = () => {
  const entries: string[] = [];

  entries.push(urlEntry('/', '/', '1.0', 'weekly'));

  for (const lang of languages) {
    for (const sub of sharedPaths) {
      entries.push(urlEntry(`/${lang}${sub}`, sub, sub === '/' ? '1.0' : '0.8', 'weekly'));
    }
    for (const tutorial of tutorials) {
      const sub = `/tutorials/${tutorial.slug}/`;
      entries.push(urlEntry(`/${lang}${sub}`, sub, '0.7'));
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

import type { APIRoute } from 'astro';

// Generated at build time so the sitemap URL always matches `site`
// in astro.config.mjs — one value to change, not two.
const origin = (import.meta.env.SITE ?? 'https://freekit.example.com').replace(/\/+$/, '');

export const GET: APIRoute = () =>
  new Response(
    `# ${origin}
User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );

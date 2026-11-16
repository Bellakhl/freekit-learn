# FreeKit — free tutorials & free templates

A bilingual (Arabic / English) static website for free video tutorials and
downloadable templates. No accounts, no backend, no tracking, no cost to host.

Built with **Astro 7** + **Tailwind CSS 4**. Output is plain HTML/CSS with a few
kilobytes of JavaScript for search and the mobile menu.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in ./dist
npm run preview    # serve the built output locally
```

Requires Node 20+ (built and tested on Node 24).

---

## How the site is organised

```
src/
  data/
    site.ts            name, email, licence, repo link
    categories.ts      the six tracks
    tutorials.ts       ← all lesson content
    templates.ts       ← all template metadata
    types.ts           shared TypeScript types
  i18n/
    ui.ts              every interface string (EN + AR)
    utils.ts           path helpers, translator, date formatting
  layouts/BaseLayout.astro
  components/          Header, Footer, cards, filter bar, logo
  pages/
    index.astro        language chooser (/)
    [lang]/index.astro
    [lang]/tutorials/index.astro
    [lang]/tutorials/[slug].astro
    [lang]/templates/index.astro
    [lang]/about.astro
    sitemap.xml.ts     generated at build time
public/
  templates/           the actual downloadable files
```

Everything under `[lang]` is generated twice — once for `en`, once for `ar` —
so the two languages can never drift out of sync structurally.

---

## Add or edit a tutorial

Open `src/data/tutorials.ts` and add an object:

```ts
{
  slug: 'my-lesson',              // becomes /en/tutorials/my-lesson/
  category: 'code',               // design | code | video | ai | productivity | marketing
  level: 'beginner',              // beginner | intermediate | advanced
  minutes: 30,
  date: '2026-11-20',             // ISO date, used for sorting
  featured: false,                // shows on the homepage "Start here" row
  youtubeId: 'dQw4w9WgXcQ',       // optional, see below
  title: { en: '…', ar: '…' },
  summary: { en: '…', ar: '…' },
  learn: { en: ['…'], ar: ['…'] },
  steps: { en: ['…'], ar: ['…'] },
  resources: ['landing-page'],    // template slugs used in the lesson
  keywords: ['css', 'تنسيق'],     // extra search terms
}
```

### Adding the video

Leave `youtubeId` out and the lesson page shows a "video coming soon" panel with
a YouTube search link. When the video is uploaded, copy the id from
`https://www.youtube.com/watch?v=XXXXXXXXXXX` and add:

```ts
youtubeId: 'XXXXXXXXXXX',
```

The page then embeds `youtube-nocookie.com` (no cookies until play, no tracking
until interaction).

---

## Add a template

1. Drop the file into `public/templates/` — it is served at `/templates/<name>`.
2. Register it in `src/data/templates.ts`:

```ts
{
  slug: 'my-template',
  category: 'design',
  format: 'HTML',                 // HTML | Markdown | CSV | PDF | ZIP
  file: '/templates/my-template.html',
  tutorial: 'figma-ui-kit',       // optional: links the two pages
  title: { en: '…', ar: '…' },
  summary: { en: '…', ar: '…' },
  includes: { en: ['…'], ar: ['…'] },
  keywords: ['…'],
}
```

Downloads are plain `<a download>` links, so any static host works and there is
nothing to break.

---

## Change the wording

All UI copy lives in `src/i18n/ui.ts`. English is the source of truth: TypeScript
will fail if the Arabic object is missing a key, so the two languages stay
complete.

---

## Before you deploy

1. Set your real domain in `astro.config.mjs` (`site: 'https://your-domain.com'`)
   and in `public/robots.txt`.
2. Replace `hello@freekit.example.com` in `src/data/site.ts`.
3. Optionally set `repo` in `src/data/site.ts` to show a GitHub link.
4. If you deploy under a sub-path (e.g. `user.github.io/freekit`), set
   `base: '/freekit'` in `astro.config.mjs` — note that internal links in the
   components are root-relative, so a sub-path deploy needs those links adjusted
   too. Simplest: deploy at the root of a domain.

## Free hosting

See **[LAUNCH.md](./LAUNCH.md)** for the step-by-step checklist. In short, the
site is fully static, so every free tier works:

| Host | Setup |
| --- | --- |
| **Netlify** | `netlify.toml` included — build `npm run build`, publish `dist` |
| **Vercel** | `vercel.json` included — framework preset Astro, zero config |
| **Cloudflare Pages** | Build `npm run build`, output `dist` |
| **GitHub Pages** | Root domain only; see the caveat in LAUNCH.md |

No environment variables, database or API keys are required.

---

## Design notes

- **Colour and type** are defined once in `src/styles/global.css` (`@theme`).
- **Dark mode** follows the operating system (`prefers-color-scheme`); there is
  no toggle and therefore no flash of the wrong theme.
- **RTL** is handled with logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`,
  `start-*`, `end-*`), never `left`/`right`.
- **Search** normalises Arabic (diacritics, alef/yaa/taa-marbuta variants) on
  both the build side and the browser side, in `src/lib/search.ts`.
- **Fonts**: Inter for Latin, IBM Plex Sans Arabic for Arabic, loaded from
  Google Fonts with `display=swap`. Self-host them if you need offline builds.

## Licence

Template files and lesson text are released under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — free for personal and
commercial use, credit appreciated. The site code is yours to do with as you like.

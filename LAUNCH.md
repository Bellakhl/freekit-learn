# Launch checklist

Four values to change, then pick a host. The build already works —
`npm run build` produces 34 pages in `dist/`.

---

## 1. Change the four values

| # | Where | What | Search for |
| --- | --- | --- | --- |
| 1 | `astro.config.mjs` | your domain | `site:` |
| 2 | `src/data/site.ts` | contact email | `hello@freekit.example.com` |
| 3 | `src/data/site.ts` | site name (EN + AR) | `FreeKit` |
| 4 | `src/data/tutorials.ts` | first video | `youtubeId` |

Changing `site:` is enough for the canonical URLs, `hreflang` links, the
sitemap and `robots.txt` — they are all generated from that one value.

If you rename the site, also update `aria-label="FreeKit"` in
`src/components/Logo.astro` and the `<title>` in `src/pages/index.astro`.

---

## 2. Deploy (pick one)

All three are free, need no credit card, and require no environment variables.

### Netlify — simplest

```bash
npm install -g netlify-cli
netlify login
netlify init            # or: netlify deploy --build --prod
```

Or via the web UI: **Add new site → Import from Git**, build command
`npm run build`, publish directory `dist`. `netlify.toml` already sets both.

### Vercel

```bash
npx vercel --prod
```

Or import the repo in the dashboard; the Astro preset is detected automatically
and `vercel.json` sets the output directory and trailing-slash behaviour.

### Cloudflare Pages

Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
Framework preset: **Astro**. Build command `npm run build`, output `dist`.

Both Netlify and Cloudflare read `public/_headers`, so security and cache
headers are already configured.

> **GitHub Pages** works too, but only at the *root* of a domain —
> either a custom domain or a `<user>.github.io` repo. A project page
> (`user.github.io/repo`) would need every root-relative link rewritten, because
> the site assumes it is served from `/`. Use one of the three hosts above and
> save yourself the afternoon.

---

## 3. Verify after the first deploy

- [ ] `/` shows the language chooser, `/en/` and `/ar/` both load
- [ ] Arabic pages switch to RTL and use the Arabic font
- [ ] The language switcher keeps you on the same page, not the homepage
- [ ] `/en/tutorials/` — search box filters, track chips filter, counter updates
- [ ] `/templates/landing-page.html` downloads and opens in a browser
- [ ] `/sitemap.xml` and `/robots.txt` show your real domain, not `freekit.example.com`
- [ ] A made-up URL returns the styled 404 page
- [ ] Share a link in WhatsApp/Telegram — the preview card shows the right title
- [ ] Check on a phone, in both languages

## 4. Then, in order

1. **Google Search Console** (or Bing) → add the domain → submit `/sitemap.xml`.
   Nothing else in SEO matters until this is done.
2. **Add the first real video** and remove its "coming soon" panel.
3. **Watch the first week of traffic** before writing more lessons — the site is
   small enough that you can read every visit.
4. Optional: privacy-friendly analytics (Plausible, Umami, or Cloudflare Web
   Analytics — all have free tiers and need no cookie banner).

---

## Things deliberately left out

- **No contact form.** A `mailto:` link cannot break and needs no spam
  protection. Add a form only when someone asks for one.
- **No CSP header.** A Content-Security-Policy would need allow-listing Google
  Fonts and the YouTube iframe domain. Worth doing once you add the first video;
  add it to `public/_headers`, not before.
- **No cookie banner.** The site sets no cookies. Keep it that way and you never
  need one.
- **No base-path support.** Deploy at the root of a domain (see the GitHub Pages
  note above).

# SEO audit checklist / قائمة تدقيق SEO

Priority key: **NOW** = today · **SOON** = this week · **LATER** = this month

---

## A. Can it be crawled? / هل يمكن الزحف إلى الموقع؟

| # | Check | Priority |
| --- | --- | --- |
| 1 | `robots.txt` exists and does not block the whole site | NOW |
| 2 | `sitemap.xml` exists, is valid XML, and is linked from `robots.txt` | NOW |
| 3 | No important page returns a 4xx/5xx status | NOW |
| 4 | `noindex` tag is not left over from staging | NOW |
| 5 | One canonical URL per page; `www` and non-`www` do not both serve content | SOON |
| 6 | Internal links use `<a href>`, not JavaScript-only handlers | SOON |
| 7 | Pagination pages are reachable by links, not only by infinite scroll | LATER |

## B. Page basics / أساسيات الصفحة

| # | Check | Priority |
| --- | --- | --- |
| 8 | Unique `<title>`, under ~60 characters, key phrase near the front | NOW |
| 9 | Unique meta description, 120–158 characters, written to be clicked | NOW |
| 10 | Exactly one `<h1>` per page | NOW |
| 11 | Headings form a real outline (no skipped levels for styling) | NOW |
| 12 | Descriptive `alt` on meaningful images; empty `alt` on decorative ones | NOW |
| 13 | Descriptive link text — no "click here" | SOON |
| 14 | Language attribute set (`<html lang>`), `dir="rtl"` where relevant | SOON |

## C. Content / المحتوى

| # | Check | Priority |
| --- | --- | --- |
| 15 | Each page answers one real question someone typed | NOW |
| 16 | The answer appears in the first 100 words, not after the backstory | NOW |
| 17 | Related pages are linked from within the text | SOON |
| 18 | Duplicate or near-duplicate pages merged | SOON |
| 19 | One page per topic — no two pages competing for the same phrase | SOON |
| 20 | Dates and numbers are current | LATER |

## D. Speed & rendering / السرعة والعرض

| # | Check | Priority |
| --- | --- | --- |
| 21 | Page weight under ~500 KB (excluding video) | NOW |
| 22 | Images compressed and sized correctly; no 4000px file in a 400px slot | NOW |
| 23 | Fonts: max two families, `display=swap` | NOW |
| 24 | No layout shift from images without width/height | SOON |
| 25 | Critical content renders without JavaScript | SOON |
| 26 | Third-party scripts: remove, defer, or justify each one | SOON |

## E. Structured data / البيانات المنظّمة

| # | Check | Priority |
| --- | --- | --- |
| 27 | `Article` or `FAQPage` schema where it genuinely applies | SOON |
| 28 | `Organization` / `Person` with the same name used everywhere | LATER |
| 29 | No schema claiming ratings or prices that do not exist | NOW |

## F. Measurement / القياس

| # | Check | Priority |
| --- | --- | --- |
| 30 | Search console (or equivalent) verified | NOW |
| 31 | Sitemap submitted | NOW |
| 32 | One metric per page type: impressions, clicks, or conversion | SOON |
| 33 | Baseline recorded before changes, so you can compare in 4 weeks | NOW |

---

## What to ignore

- Keyword density targets. Write for the reader.
- Meta keywords tag. Dead since 2009.
- Buying links. It works until it doesn't, then it is expensive.
- Chasing a "perfect" score on an audit tool. Fix what blocks users first.

---

*Template by FreeKit — CC BY 4.0.*

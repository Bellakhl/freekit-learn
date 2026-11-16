import { ui, languages, defaultLang, dirOf, htmlLang, type Lang, type UIKey } from './ui';

export type { Lang, UIKey };
export { languages, defaultLang, dirOf, htmlLang };

/** Narrow an arbitrary route param down to a supported language. */
export function isLang(value: string | undefined | null): value is Lang {
  return !!value && (languages as string[]).includes(value);
}

/** Fall back to the default language instead of throwing. */
export function toLang(value: string | undefined | null): Lang {
  return isLang(value) ? value : defaultLang;
}

/** Build a site path for a language, e.g. path('ar', '/tutorials') -> '/ar/tutorials' */
export function path(lang: Lang, sub = '/'): string {
  const clean = sub === '/' ? '' : sub.replace(/^\/+/, '');
  return `/${lang}${clean ? `/${clean}` : ''}`;
}

/** Translator with simple `{placeholder}` interpolation. */
export function useTranslations(lang: Lang) {
  const dict = ui[lang];
  return (key: UIKey, vars?: Record<string, string | number>): string => {
    const value = dict[key] ?? ui[defaultLang][key] ?? key;
    if (!vars) return value;
    return Object.entries(vars).reduce(
      (acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)),
      value,
    );
  };
}

export function otherLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}

/** Swap the language segment of a pathname: /en/tutorials -> /ar/tutorials */
export function switchLangPath(pathname: string, to: Lang): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return path(to);
  if (isLang(parts[0])) {
    parts[0] = to;
    return `/${parts.join('/')}`;
  }
  return path(to);
}

/** Locale code used for <html lang> and date formatting. */
export function localeOf(lang: Lang): string {
  return lang === 'ar' ? 'ar-DZ' : 'en-GB';
}

export function formatDate(date: string, lang: Lang): string {
  const d = new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat(localeOf(lang), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

import type { Lang } from '../i18n/ui';

/** A string that exists in every supported language. */
export type Localized = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export type Level = 'beginner' | 'intermediate' | 'advanced';

export type CategoryKey = 'design' | 'code' | 'video' | 'ai' | 'productivity' | 'marketing';

export interface Category {
  key: CategoryKey;
  label: Localized;
  blurb: Localized;
  emoji: string;
  /** Tailwind gradient classes for the category tile. */
  tint: string;
}

export interface TutorialLink {
  label: Localized;
  /** Absolute URL — opens in a new tab. */
  href: string;
}

export interface Tutorial {
  slug: string;
  category: CategoryKey;
  level: Level;
  /** Estimated time to follow along, in minutes. */
  minutes: number;
  /** ISO date (yyyy-mm-dd) of the last meaningful update. */
  date: string;
  featured?: boolean;
  /**
   * YouTube video id (the part after `watch?v=`).
   * Leave undefined until the lesson is recorded — the page then shows
   * a short "video coming soon" note instead of a player.
   */
  youtubeId?: string;
  /**
   * Poster shown in the click-to-play player, relative to /public.
   * Keep it self-hosted so no request reaches YouTube before the click.
   */
  videoPoster?: string;
  title: Localized;
  summary: Localized;
  learn: LocalizedList;
  steps: LocalizedList;
  /** Slugs of templates used in the lesson. */
  resources?: string[];
  /** Official documentation or download links shown in the sidebar. */
  links?: TutorialLink[];
  /** Extra words that should match in search, in any language. */
  keywords?: string[];
}

export type TemplateFormat = 'HTML' | 'Markdown' | 'CSV' | 'PDF' | 'ZIP';

export interface Template {
  slug: string;
  category: CategoryKey;
  format: TemplateFormat;
  /** Public URL of the download. Files live in /public/templates. */
  file: string;
  /** Optional: a tutorial this template belongs to. */
  tutorial?: string;
  title: Localized;
  summary: Localized;
  includes: LocalizedList;
  keywords?: string[];
}

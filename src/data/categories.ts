import type { Category, CategoryKey } from './types';

export const categories: Category[] = [
  {
    key: 'design',
    label: { en: 'Design', ar: 'التصميم' },
    blurb: {
      en: 'Layouts, type and colour that look intentional.',
      ar: 'تنسيقات وخطوط وألوان تبدو مقصودة لا عشوائية.',
    },
    emoji: '🎨',
    tint: 'from-fuchsia-500 to-pink-500',
  },
  {
    key: 'code',
    label: { en: 'Code', ar: 'البرمجة' },
    blurb: {
      en: 'Websites, developer tools and the terminal commands behind them.',
      ar: 'مواقع وأدوات للمطوّرين وأوامر الطرفية التي تقف خلفها.',
    },
    emoji: '💻',
    tint: 'from-sky-500 to-indigo-500',
  },
  {
    key: 'video',
    label: { en: 'Video', ar: 'الفيديو' },
    blurb: {
      en: 'Shoot, cut and publish without buying gear.',
      ar: 'صوّر وحرّر وانشر دون شراء معدّات.',
    },
    emoji: '🎬',
    tint: 'from-amber-500 to-orange-500',
  },
  {
    key: 'ai',
    label: { en: 'AI tools', ar: 'أدوات الذكاء الاصطناعي' },
    blurb: {
      en: 'Use free tiers well, skip the hype.',
      ar: 'استخدم الخطط المجانية بذكاء وتجاهل الضجيج.',
    },
    emoji: '🤖',
    tint: 'from-violet-500 to-purple-500',
  },
  {
    key: 'productivity',
    label: { en: 'Productivity', ar: 'الإنتاجية' },
    blurb: {
      en: 'Systems simple enough to keep using.',
      ar: 'أنظمة بسيطة بما يكفي للاستمرار عليها.',
    },
    emoji: '⚡',
    tint: 'from-emerald-500 to-teal-500',
  },
  {
    key: 'marketing',
    label: { en: 'Marketing', ar: 'التسويق' },
    blurb: {
      en: 'Words and structure that get you found.',
      ar: 'كلمات وبنية تجعل الناس يجدونك.',
    },
    emoji: '📈',
    tint: 'from-rose-500 to-red-500',
  },
];

export const categoryMap = new Map<CategoryKey, Category>(categories.map((c) => [c.key, c]));

export function getCategory(key: CategoryKey): Category {
  const found = categoryMap.get(key);
  if (!found) throw new Error(`Unknown category: ${key}`);
  return found;
}

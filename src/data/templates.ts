import type { Template } from './types';

/**
 * Downloadable templates.
 *
 * The actual files live in `public/templates/` and are served as-is,
 * so you can drop in a new file and reference it here.
 */
export const templates: Template[] = [
  {
    slug: 'content-calendar',
    category: 'productivity',
    format: 'CSV',
    file: '/templates/content-calendar.csv',
    tutorial: 'content-batching',
    title: { en: 'Content calendar (CSV)', ar: 'تقويم المحتوى (CSV)' },
    summary: {
      en: 'A four-week calendar with columns for channel, format, hook, status and publish date. Opens in Excel, Numbers, LibreOffice or Google Sheets.',
      ar: 'تقويم لأربعة أسابيع بأعمدة للقناة والصيغة والجاذب والحالة وتاريخ النشر. يفتح في Excel أو Numbers أو LibreOffice أو Google Sheets.',
    },
    includes: {
      en: [
        '36 pre-filled rows to edit or delete',
        'A status column with the four states that matter',
        'Arabic and English headers side by side',
      ],
      ar: [
        '36 صفًا جاهزًا للتعديل أو الحذف',
        'عمود حالة بأربع حالات عملية',
        'عناوين الأعمدة بالعربية والإنجليزية',
      ],
    },
    keywords: ['calendar', 'content', 'planning', 'تقويم', 'محتوى', 'تخطيط'],
  },
  {
    slug: 'lesson-plan',
    category: 'productivity',
    format: 'Markdown',
    file: '/templates/lesson-plan.md',
    tutorial: 'notion-life-system',
    title: { en: 'Lesson plan template', ar: 'قالب خطة الدرس' },
    summary: {
      en: 'Plan a 30–60 minute lesson: objective, prerequisites, three teaching blocks, one exercise and a way to check it worked.',
      ar: 'خطّط لدرس من 30 إلى 60 دقيقة: الهدف والمتطلّبات وثلاث كتل تعليمية وتمرين واحد وطريقة للتحقّق من النتيجة.',
    },
    includes: {
      en: [
        'Objective written as an observable outcome',
        'Timing column for every block',
        'A five-minute check for understanding',
      ],
      ar: [
        'هدف مكتوب كنتيجة قابلة للملاحظة',
        'عمود توقيت لكل كتلة',
        'اختبار فهم من خمس دقائق',
      ],
    },
    keywords: ['teaching', 'lesson', 'education', 'درس', 'تعليم'],
  },
  {
    slug: 'video-script',
    category: 'video',
    format: 'Markdown',
    file: '/templates/video-script.md',
    tutorial: 'capcut-edit',
    title: { en: 'Video script outline', ar: 'مخطط نص الفيديو' },
    summary: {
      en: 'A two-column script outline: what is said, and what is on screen. Includes the first-30-seconds checklist that decides whether anyone keeps watching.',
      ar: 'مخطط نص بعمودين: ما يُقال وما يظهر على الشاشة. يشمل قائمة الثلاثين ثانية الأولى التي تحدّد استمرار المشاهد.',
    },
    includes: {
      en: [
        'Hook / promise / proof opening structure',
        'Spoken text next to on-screen action',
        'B-roll and caption notes per section',
      ],
      ar: [
        'بنية افتتاحية: جاذب ثم وعد ثم دليل',
        'النص المنطوق بجانب الحركة على الشاشة',
        'ملاحظات مقاطع مساندة وترجمة لكل قسم',
      ],
    },
    keywords: ['script', 'youtube', 'video', 'نص', 'فيديو', 'يوتيوب'],
  },
  {
    slug: 'brand-kit-checklist',
    category: 'design',
    format: 'Markdown',
    file: '/templates/brand-kit-checklist.md',
    tutorial: 'figma-ui-kit',
    title: { en: 'Brand kit checklist', ar: 'قائمة تحقّق الهوية البصرية' },
    summary: {
      en: 'Everything a brand needs before you design anything: colours with hex values, type scale, spacing rules, logo files and contrast checks.',
      ar: 'كل ما تحتاجه الهوية قبل البدء بالتصميم: ألوان بقيمها، وسلّم خطوط، وقواعد مسافات، وملفات الشعار، وفحص التباين.',
    },
    includes: {
      en: [
        'Colour ramp with contrast pass/fail column',
        'Type scale from caption to display',
        'A file naming convention for logo exports',
      ],
      ar: [
        'تدرّج لوني مع عمود نجاح/فشل التباين',
        'سلّم خطوط من التعليق إلى العنوان الكبير',
        'قاعدة تسمية لملفات تصدير الشعار',
      ],
    },
    keywords: ['brand', 'branding', 'colours', 'هوية', 'ألوان', 'شعار'],
  },
  {
    slug: 'landing-page',
    category: 'marketing',
    format: 'HTML',
    file: '/templates/landing-page.html',
    tutorial: 'landing-copy',
    title: { en: 'Landing page starter', ar: 'صفحة هبوط جاهزة' },
    summary: {
      en: 'A single self-contained HTML file: hero, three benefits, social proof, pricing placeholder, FAQ and footer. No framework, no build step, no tracking.',
      ar: 'ملف HTML واحد مكتفٍ بذاته: واجهة وثلاث ميزات ودليل اجتماعي ومكان للتسعير وأسئلة شائعة وتذييل. بلا إطار عمل ولا بناء ولا تتبّع.',
    },
    includes: {
      en: [
        'Responsive layout with no dependencies',
        'Semantic headings you can keep for SEO',
        'Inline CSS variables for quick re-branding',
      ],
      ar: [
        'تنسيق متجاوب بلا أي اعتماديات',
        'عناوين دلالية تحافظ عليها لأجل SEO',
        'متغيّرات CSS داخلية لتغيير الهوية بسرعة',
      ],
    },
    keywords: ['landing', 'html', 'template', 'website', 'هبوط', 'موقع'],
  },
  {
    slug: 'portfolio',
    category: 'design',
    format: 'HTML',
    file: '/templates/portfolio.html',
    tutorial: 'figma-ui-kit',
    title: { en: 'One-page portfolio', ar: 'ملف أعمال من صفحة واحدة' },
    summary: {
      en: 'A quiet, fast portfolio page: name, one-line positioning, four project cards, contact link. Built to be edited in ten minutes.',
      ar: 'صفحة أعمال هادئة وسريعة: الاسم، تعريف من سطر، أربع بطاقات مشاريع، ورابط تواصل. مصمّمة للتعديل في عشر دقائق.',
    },
    includes: {
      en: [
        'Four project slots with placeholder copy',
        'Print-friendly styles for a PDF CV',
        'No external fonts or images required',
      ],
      ar: [
        'أربع خانات مشاريع بنصوص مؤقّتة',
        'تنسيق مناسب للطباعة كسيرة ذاتية PDF',
        'بلا خطوط أو صور خارجية',
      ],
    },
    keywords: ['portfolio', 'cv', 'resume', 'أعمال', 'سيرة', 'ملف'],
  },
  {
    slug: 'prompt-library',
    category: 'ai',
    format: 'Markdown',
    file: '/templates/prompt-library.md',
    tutorial: 'prompt-writing',
    title: { en: 'Prompt library', ar: 'مكتبة الأوامر' },
    summary: {
      en: 'Twelve reusable prompt patterns — summarise, critique, rewrite, extract, plan, translate — each with a fill-in-the-blank structure and a failure mode to watch for.',
      ar: 'اثنا عشر نمط أمر قابلًا لإعادة الاستخدام: تلخيص ونقد وإعادة كتابة واستخراج وتخطيط وترجمة، كل نمط ببنية فراغات وأخطاء شائعة يجب الحذر منها.',
    },
    includes: {
      en: [
        'Twelve patterns, each in four parts',
        'A “when this fails” note per pattern',
        'Bilingual prompt examples',
      ],
      ar: [
        'اثنا عشر نمطًا كل واحد بأربعة أجزاء',
        'ملاحظة «حين يفشل هذا» لكل نمط',
        'أمثلة أوامر بالعربية والإنجليزية',
      ],
    },
    keywords: ['prompt', 'ai', 'llm', 'أوامر', 'ذكاء اصطناعي'],
  },
  {
    slug: 'seo-audit',
    category: 'marketing',
    format: 'Markdown',
    file: '/templates/seo-audit.md',
    tutorial: 'seo-basics',
    title: { en: 'SEO audit checklist', ar: 'قائمة تدقيق SEO' },
    summary: {
      en: 'Forty checks grouped by what you can fix today, this week and this month. No paid tools required for the first thirty.',
      ar: 'أربعون فحصًا مصنّفة بحسب ما يمكن إصلاحه اليوم وهذا الأسبوع وهذا الشهر. أول ثلاثين فحصًا لا تحتاج أدوات مدفوعة.',
    },
    includes: {
      en: [
        'Technical, content and on-page sections',
        'A priority column (now / soon / later)',
        'The one metric worth tracking per section',
      ],
      ar: [
        'أقسام تقنية ومحتوى وتحسين داخلي',
        'عمود أولوية (الآن / قريبًا / لاحقًا)',
        'المؤشّر الوحيد المستحق للمتابعة لكل قسم',
      ],
    },
    keywords: ['seo', 'audit', 'checklist', 'تدقيق', 'بحث'],
  },
  {
    slug: 'onboarding-form',
    category: 'productivity',
    format: 'HTML',
    file: '/templates/onboarding-form.html',
    tutorial: 'landing-copy',
    title: { en: 'Client onboarding form', ar: 'نموذج استقبال العملاء' },
    summary: {
      en: 'Ask everything you need before a project starts: goals, audience, deadlines, access, budget range. Works with any form endpoint or as a printable page.',
      ar: 'اسأل كل ما تحتاجه قبل بدء المشروع: الأهداف والجمهور والمواعيد والصلاحيات ونطاق الميزانية. يعمل مع أي خدمة نماذج أو كصفحة قابلة للطباعة.',
    },
    includes: {
      en: [
        'Twelve questions, no fluff',
        'Native HTML validation, no JavaScript',
        'A mailto fallback for static hosting',
      ],
      ar: [
        'اثنا عشر سؤالًا بلا حشو',
        'تحقّق HTML أصلي بلا JavaScript',
        'بديل بريد إلكتروني للاستضافة الثابتة',
      ],
    },
    keywords: ['form', 'client', 'freelance', 'نموذج', 'عملاء', 'فريلانس'],
  },
  {
    slug: 'opencode-cheatsheet',
    category: 'ai',
    format: 'Markdown',
    file: '/templates/opencode-cheatsheet.md',
    tutorial: 'opencode-basics',
    title: { en: 'OpenCode starter cheat sheet', ar: 'ورقة غش OpenCode للبداية' },
    summary: {
      en: 'One page with the install commands, a five-minute first session, the key bindings worth memorising, config paths and a map of the documentation — including which page answers which question.',
      ar: 'صفحة واحدة تجمع أوامر التثبيت وأول جلسة في خمس دقائق واختصارات لوحة المفاتيح التي تستحق الحفظ ومسارات الإعدادات وخريطة التوثيق، مع بيان أي صفحة تجيب عن أي سؤال.',
    },
    includes: {
      en: [
        'Install commands for Windows, macOS and Linux',
        'The ten documentation pages you will actually open',
        'A first-week checklist to tick off',
      ],
      ar: [
        'أوامر التثبيت لويندوز وماك ولينكس',
        'صفحات التوثيق العشر التي ستفتحها فعلًا',
        'قائمة أول أسبوع لتأشير ما أنجزته',
      ],
    },
    keywords: ['opencode', 'cheat sheet', 'cli', 'documentation', 'ورقة غش', 'توثيق'],
  },
  {
    slug: 'opencode-windows-setup',
    category: 'code',
    format: 'Markdown',
    file: '/templates/opencode-windows-setup.md',
    tutorial: 'opencode-windows-install',
    title: { en: 'OpenCode Windows setup sheet', ar: 'ورقة إعداد OpenCode على ويندوز' },
    summary: {
      en: 'Pre-flight checks, both install routes, a table of the four Windows error messages with the one-line fix for each, and a ten-minute checklist.',
      ar: 'فحوصات قبل البدء، وطريقتا التثبيت، وجدول برسائل الخطأ الأربع في ويندوز مع الحلّ المختصر لكل واحدة، وقائمة تحقّق من عشر دقائق.',
    },
    includes: {
      en: [
        'npm and standalone-zip install routes, side by side',
        'Error → cause → fix table for the four common failures',
        'PATH and PowerShell guidance that does not require guesswork',
      ],
      ar: [
        'طريقتا التثبيت جنبًا إلى جنب: npm والملف المضغوط',
        'جدول: رسالة الخطأ ثم السبب ثم الحلّ لأشهر أربعة أعطال',
        'إرشاد PATH وPowerShell دون تخمين',
      ],
    },
    keywords: ['opencode', 'windows', 'install', 'setup', 'تثبيت', 'ويندوز'],
  },
];

export const templateMap = new Map(templates.map((t) => [t.slug, t]));

export function getTemplate(slug: string): Template | undefined {
  return templateMap.get(slug);
}

export function templatesForTutorial(tutorialSlug: string): Template[] {
  return templates.filter((t) => t.tutorial === tutorialSlug);
}

export function templatesInCategory(key: string): Template[] {
  return templates.filter((t) => t.category === key);
}

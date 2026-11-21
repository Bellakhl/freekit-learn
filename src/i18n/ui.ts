/**
 * All user-facing interface strings live here.
 * English is the source of truth; TypeScript forces the Arabic object
 * to declare exactly the same keys.
 */

const en = {
  'site.name': 'FreeKit',
  'site.tagline': 'Free tutorials. Free templates. No paywalls, ever.',
  'site.description':
    'Free, practical tutorials and ready-to-use templates for design, code, video, AI and marketing. No account, no email, no upsell.',

  'nav.home': 'Home',
  'nav.tutorials': 'Tutorials',
  'nav.templates': 'Templates',
  'nav.about': 'About',
  'nav.menu': 'Open menu',
  'nav.close': 'Close menu',
  'nav.skip': 'Skip to content',

  'lang.switch': 'العربية',
  'lang.switchLabel': 'Switch language',

  'hero.badge': '100% free · no signup',
  'hero.title1': 'Learn it today.',
  'hero.title2': 'Use it tonight.',
  'hero.lead':
    'Short, practical video tutorials paired with templates you can download and edit straight away. Built for people who learn by doing — not by watching ads.',
  'hero.cta1': 'Browse tutorials',
  'hero.cta2': 'Get the templates',
  'hero.stat1': 'tutorials',
  'hero.stat2': 'templates',
  'hero.stat3': 'languages',
  'hero.stat4': 'signups needed',

  'values.free.title': 'Genuinely free',
  'values.free.body': 'Every tutorial and every template is free. No trial, no credit card, no “pro” wall.',
  'values.nosignup.title': 'No account',
  'values.nosignup.body': 'Nothing to log in to, nothing tracking you. Open a page and start learning.',
  'values.offline.title': 'Download once',
  'values.offline.body': 'Templates are plain files you keep forever — HTML, Markdown and CSV, not locked app formats.',
  'values.bilingual.title': 'Arabic and English',
  'values.bilingual.body': 'Every page, tutorial and template is available in both languages, with proper right-to-left layout.',

  'home.categories.title': 'Pick a track',
  'home.categories.lead': 'Six short tracks. Each one gets you a finished thing by the end.',
  'home.featured.title': 'Start here',
  'home.featured.lead': 'The three tutorials most people should do first.',
  'home.latest.title': 'Latest tutorials',
  'home.latest.lead': 'New lessons, roughly every week.',
  'home.templates.title': 'Templates you can use today',
  'home.templates.lead': 'Download, open, edit. No attribution required.',
  'home.how.title': 'How this works',
  'home.how.lead': 'Three steps, no ceremony.',
  'home.how.step1.title': 'Watch the short version',
  'home.how.step1.body': 'Each lesson is cut into a handful of steps, so you can stop and come back without losing your place.',
  'home.how.step2.title': 'Open the template',
  'home.how.step2.body': 'Every tutorial ships with the exact file used in the video. Download it and follow along in your own copy.',
  'home.how.step3.title': 'Ship the thing',
  'home.how.step3.body': 'You finish with a page, a video or a document — not a certificate nobody asked for.',

  'home.faq.title': 'Fair questions',
  'home.faq.q1': 'Is this really free?',
  'home.faq.a1':
    'Yes. The site is a static site hosted for free, so there is no server bill to pay for. There are no ads, no affiliate links and no paid tier.',
  'home.faq.q2': 'Do I need an account?',
  'home.faq.a2': 'No. There is no login system at all. Templates download directly from this site.',
  'home.faq.q3': 'Can I use the templates for client work?',
  'home.faq.a3':
    'Yes. Templates are released under CC BY 4.0, which allows commercial use. A link back is appreciated but never required by us.',
  'home.faq.q4': 'Can I translate or republish a lesson?',
  'home.faq.a4':
    'Please do, as long as you credit the source and keep the same licence. Send a link and we will list it.',

  'tutorials.title': 'Tutorials',
  'tutorials.lead': 'Practical, step-by-step lessons. Pick a track or search for what you need right now.',
  'tutorials.searchPlaceholder': 'Search tutorials…',
  'tutorials.allCategories': 'All tracks',
  'tutorials.allLevels': 'All levels',
  'tutorials.empty': 'Nothing matches that yet. Try a shorter search or another track.',
  'tutorials.showing': 'Showing {shown} of {total} tutorials',

  'tutorial.learn': "What you'll be able to do",
  'tutorial.steps': 'Step by step',
  'tutorial.resources': 'Templates used in this lesson',
  'tutorial.links': 'Official links',
  'tutorial.watch': 'Watch the lesson',
  'tutorial.videoPending':
    'The video for this lesson is being recorded. In the meantime, the outline below is the full lesson content — and YouTube has related walkthroughs.',
  'tutorial.searchOnYoutube': 'Find related videos on YouTube',
  'tutorial.related': 'Next up',
  'tutorial.prev': 'Previous lesson',
  'tutorial.next': 'Next lesson',
  'tutorial.minutes': 'min',
  'tutorial.updated': 'Updated',
  'tutorial.backToAll': 'All tutorials',

  'templates.title': 'Templates',
  'templates.lead': 'Editable files, not PDF screenshots. Download, open in any editor, make it yours.',
  'templates.empty': 'No templates match that filter yet.',
  'templates.includes': "What's inside",
  'templates.download': 'Download',
  'templates.count': '{count} templates',
  'templates.usedIn': 'Used in',
  'templates.licenseNote': 'Released under CC BY 4.0 — free for personal and commercial use.',

  'about.title': 'About FreeKit',
  'about.lead': 'A small, deliberately boring website with one job: help you finish something.',
  'about.missionTitle': 'Why this exists',
  'about.missionBody':
    'Most “free” courses are funnels: a free lesson, then a paid course. Most template sites want your email before they show you a file. FreeKit inverts that. The lesson and the file are the product, and they are both free.',
  'about.freeTitle': 'How it stays free',
  'about.freeBody':
    'The site is fully static. There is no database, no user accounts and no server to rent, so hosting is free on any static host. Content is written and recorded by volunteers.',
  'about.licenseTitle': 'Licensing',
  'about.licenseBody':
    'Tutorial text and templates are released under Creative Commons Attribution 4.0 (CC BY 4.0). You can reuse, remix and sell your own work based on them. Credit the source and keep the same licence.',
  'about.contributeTitle': 'Contribute',
  'about.contributeBody':
    'Found a mistake? Have a lesson worth recording? Content lives in plain TypeScript data files, so a correction is a small pull request — no CMS to learn.',
  'about.contactTitle': 'Contact',
  'about.contactBody': 'For corrections, licensing questions or a link to your translation:',
  'contact.emailLink': 'Send an email',
  'contact.note': 'The address stays hidden from spam bots — clicking opens your email app.',

  'footer.built': 'Built as a static site with Astro. Hosted for free.',
  'footer.license': 'Content licensed under CC BY 4.0',
  'footer.colLearn': 'Learn',
  'footer.colTemplates': 'Templates',
  'footer.colSite': 'Site',
  'footer.rights': 'Free to use, free to share.',
  'footer.top': 'Back to top',

  'levels.beginner': 'Beginner',
  'levels.intermediate': 'Intermediate',
  'levels.advanced': 'Advanced',

  'filter.category': 'Track',
  'filter.level': 'Level',
  'filter.reset': 'Reset filters',

  'notfound.title': 'Page not found',
  'notfound.body': 'That link does not exist — it may have been renamed. Start from the homepage instead.',
  'notfound.cta': 'Go to homepage',

  'root.title': 'Choose your language',
  'root.lead': 'Free tutorials and templates, in the language you prefer.',
  'root.en': 'Continue in English',
  'root.ar': 'تابع بالعربية',

  'a11y.newTab': '(opens in a new tab)',
} as const;

export type UIKey = keyof typeof en;

const ar: Record<UIKey, string> = {
  'site.name': 'فري كِت',
  'site.tagline': 'دروس مجانية. قوالب مجانية. بلا اشتراكات، دائمًا.',
  'site.description':
    'دروس عملية مجانية وقوالب جاهزة للاستخدام في التصميم والبرمجة والفيديو والذكاء الاصطناعي والتسويق. بلا حساب، بلا بريد إلكتروني، بلا عروض مدفوعة.',

  'nav.home': 'الرئيسية',
  'nav.tutorials': 'الدروس',
  'nav.templates': 'القوالب',
  'nav.about': 'حول الموقع',
  'nav.menu': 'فتح القائمة',
  'nav.close': 'إغلاق القائمة',
  'nav.skip': 'الانتقال إلى المحتوى',

  'lang.switch': 'English',
  'lang.switchLabel': 'تغيير اللغة',

  'hero.badge': 'مجاني تمامًا · بلا تسجيل',
  'hero.title1': 'تعلّمها اليوم.',
  'hero.title2': 'استخدمها الليلة.',
  'hero.lead':
    'دروس فيديو قصيرة وعملية، مرفقة بقوالب يمكنك تنزيلها وتعديلها فورًا. مصمّمة لمن يتعلّم بالتطبيق لا بالمشاهدة.',
  'hero.cta1': 'تصفّح الدروس',
  'hero.cta2': 'احصل على القوالب',
  'hero.stat1': 'درسًا',
  'hero.stat2': 'قالبًا',
  'hero.stat3': 'لغتان',
  'hero.stat4': 'تسجيل مطلوب',

  'values.free.title': 'مجاني بصدق',
  'values.free.body': 'كل درس وكل قالب مجاني. بلا فترة تجريبية، بلا بطاقة بنكية، بلا جدار «احترافي».',
  'values.nosignup.title': 'بلا حساب',
  'values.nosignup.body': 'لا تسجيل دخول ولا تتبّع. افتح الصفحة وابدأ التعلّم مباشرة.',
  'values.offline.title': 'نزّل مرة واحدة',
  'values.offline.body': 'القوالب ملفات عادية تبقى معك: HTML وMarkdown وCSV، لا صيغ تطبيقات مغلقة.',
  'values.bilingual.title': 'عربي وإنجليزي',
  'values.bilingual.body': 'كل صفحة ودرس وقالب متوفّر باللغتين، مع تنسيق صحيح من اليمين إلى اليسار.',

  'home.categories.title': 'اختر مسارك',
  'home.categories.lead': 'ستة مسارات قصيرة، كل واحد ينتهي بشيء مكتمل.',
  'home.featured.title': 'ابدأ من هنا',
  'home.featured.lead': 'الدروس الثلاثة التي يُنصح بها أولًا.',
  'home.latest.title': 'أحدث الدروس',
  'home.latest.lead': 'دروس جديدة كل أسبوع تقريبًا.',
  'home.templates.title': 'قوالب جاهزة اليوم',
  'home.templates.lead': 'نزّل، افتح، عدّل. دون الحاجة لذكر المصدر.',
  'home.how.title': 'كيف يعمل الموقع',
  'home.how.lead': 'ثلاث خطوات، بلا تعقيد.',
  'home.how.step1.title': 'شاهد النسخة القصيرة',
  'home.how.step1.body': 'كل درس مقسّم إلى خطوات قليلة، فتستطيع التوقّف والعودة دون أن تفقد مكانك.',
  'home.how.step2.title': 'افتح القالب',
  'home.how.step2.body': 'كل درس مرفق بالملف المستخدم في الفيديو. نزّله وطبّق على نسختك الخاصة.',
  'home.how.step3.title': 'أنجز العمل',
  'home.how.step3.body': 'تنتهي بصفحة أو فيديو أو مستند جاهز، لا بشهادة لا يحتاجها أحد.',

  'home.faq.title': 'أسئلة منطقية',
  'home.faq.q1': 'هل الموقع مجاني فعلًا؟',
  'home.faq.a1':
    'نعم. الموقع ثابت يُستضاف مجانًا، فلا توجد فاتورة خادم. لا إعلانات ولا روابط تسويق بالعمولة ولا نسخة مدفوعة.',
  'home.faq.q2': 'هل أحتاج إلى حساب؟',
  'home.faq.a2': 'لا. لا يوجد نظام تسجيل دخول إطلاقًا، والقوالب تُنزّل مباشرة من الموقع.',
  'home.faq.q3': 'هل أستطيع استخدام القوالب في أعمال العملاء؟',
  'home.faq.a3':
    'نعم. القوالب منشورة برخصة CC BY 4.0 التي تسمح بالاستخدام التجاري. نقدّر وجود رابط للمصدر لكننا لا نطلبه.',
  'home.faq.q4': 'هل يمكنني ترجمة درس أو إعادة نشره؟',
  'home.faq.a4': 'بكل تأكيد، بشرط ذكر المصدر والالتزام بالرخصة نفسها. أرسل لنا الرابط وسنضيفه.',

  'tutorials.title': 'الدروس',
  'tutorials.lead': 'دروس خطوة بخطوة. اختر مسارًا أو ابحث عمّا تحتاجه الآن.',
  'tutorials.searchPlaceholder': 'ابحث في الدروس…',
  'tutorials.allCategories': 'كل المسارات',
  'tutorials.allLevels': 'كل المستويات',
  'tutorials.empty': 'لا نتائج مطابقة. جرّب كلمة أقصر أو مسارًا آخر.',
  'tutorials.showing': 'عرض {shown} من {total} درسًا',

  'tutorial.learn': 'ما ستتمكّن منه بعد الدرس',
  'tutorial.steps': 'الخطوات',
  'tutorial.resources': 'قوالب مستخدمة في هذا الدرس',
  'tutorial.links': 'روابط رسمية',
  'tutorial.watch': 'شاهد الدرس',
  'tutorial.videoPending':
    'فيديو هذا الدرس قيد التسجيل. في الأثناء، مخطط الدرس أدناه يحتوي المحتوى الكامل، ويوتيوب فيه شروحات مشابهة.',
  'tutorial.searchOnYoutube': 'ابحث عن فيديوهات مشابهة على يوتيوب',
  'tutorial.related': 'التالي',
  'tutorial.prev': 'الدرس السابق',
  'tutorial.next': 'الدرس التالي',
  'tutorial.minutes': 'دقيقة',
  'tutorial.updated': 'آخر تحديث',
  'tutorial.backToAll': 'كل الدروس',

  'templates.title': 'القوالب',
  'templates.lead': 'ملفات قابلة للتعديل، لا صور PDF. نزّل، افتح في أي محرّر، واجعلها لك.',
  'templates.empty': 'لا قوالب مطابقة لهذا التصفية.',
  'templates.includes': 'ما يحتويه',
  'templates.download': 'تنزيل',
  'templates.count': '{count} قالبًا',
  'templates.usedIn': 'يُستخدم في',
  'templates.licenseNote': 'منشور برخصة CC BY 4.0 — مجاني للاستخدام الشخصي والتجاري.',

  'about.title': 'حول فري كِت',
  'about.lead': 'موقع صغير ومتواضع عن قصد، له هدف واحد: مساعدتك على إنجاز شيء ما.',
  'about.missionTitle': 'لماذا وُجد الموقع',
  'about.missionBody':
    'معظم الدورات «المجانية» هي قنوات بيع: درس مجاني ثم دورة مدفوعة. ومعظم مواقع القوالب تطلب بريدك قبل أن تعرض الملف. فري كِت يعكس ذلك: الدرس والملف هما المنتج، وكلاهما مجاني.',
  'about.freeTitle': 'كيف يبقى مجانيًا',
  'about.freeBody':
    'الموقع ثابت بالكامل: لا قاعدة بيانات ولا حسابات ولا خادم مستأجر، لذا الاستضافة مجانية على أي منصّة ثابتة. المحتوى يُكتب ويُسجّل بواسطة متطوّعين.',
  'about.licenseTitle': 'الرخصة',
  'about.licenseBody':
    'نصوص الدروس والقوالب منشورة برخصة المشاع الإبداعي نَسب المُصنَّف 4.0 (CC BY 4.0). يمكنك إعادة الاستخدام والدمج والبيع لأعمالك المبنية عليها، مع ذكر المصدر والالتزام بالرخصة نفسها.',
  'about.contributeTitle': 'ساهم',
  'about.contributeBody':
    'وجدت خطأ؟ لديك درس يستحق التسجيل؟ المحتوى محفوظ في ملفات TypeScript بسيطة، فالتصحيح طلب دمج صغير بلا حاجة لتعلّم نظام إدارة محتوى.',
  'about.contactTitle': 'التواصل',
  'about.contactBody': 'للتصحيحات أو أسئلة الترخيص أو إرسال رابط ترجمتك:',
  'contact.emailLink': 'أرسل بريدًا إلكترونيًا',
  'contact.note': 'يبقى العنوان مخفيًا عن روبوتات البريد المزعج — النقر يفتح تطبيق بريدك.',

  'footer.built': 'موقع ثابت مبني بـ Astro ومُستضاف مجانًا.',
  'footer.license': 'المحتوى منشور برخصة CC BY 4.0',
  'footer.colLearn': 'تعلّم',
  'footer.colTemplates': 'القوالب',
  'footer.colSite': 'الموقع',
  'footer.rights': 'مجاني للاستخدام ومجاني للمشاركة.',
  'footer.top': 'إلى الأعلى',

  'levels.beginner': 'مبتدئ',
  'levels.intermediate': 'متوسّط',
  'levels.advanced': 'متقدّم',

  'filter.category': 'المسار',
  'filter.level': 'المستوى',
  'filter.reset': 'إعادة التصفية',

  'notfound.title': 'الصفحة غير موجودة',
  'notfound.body': 'هذا الرابط غير موجود، ربما تغيّر اسمه. ابدأ من الصفحة الرئيسية.',
  'notfound.cta': 'إلى الصفحة الرئيسية',

  'root.title': 'اختر لغتك',
  'root.lead': 'دروس وقوالب مجانية، باللغة التي تفضّلها.',
  'root.en': 'تابع بالإنجليزية',
  'root.ar': 'تابع بالعربية',

  'a11y.newTab': '(يفتح في تبويب جديد)',
};

export const ui = { en, ar };

export type Lang = keyof typeof ui;

export const languages: Lang[] = ['en', 'ar'];

export const defaultLang: Lang = 'en';

export const dirOf = (lang: Lang): 'ltr' | 'rtl' => (lang === 'ar' ? 'rtl' : 'ltr');

export const htmlLang = (lang: Lang): string => (lang === 'ar' ? 'ar' : 'en');

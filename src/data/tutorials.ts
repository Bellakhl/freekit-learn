import type { Tutorial } from './types';

/**
 * Tutorial content.
 *
 * To publish the video for a lesson: copy the id from
 * https://www.youtube.com/watch?v=XXXXXXXXXXX  and add it as `youtubeId`.
 */
export const tutorials: Tutorial[] = [
  {
    slug: 'first-web-page',
    category: 'code',
    level: 'beginner',
    minutes: 55,
    date: '2026-12-11',
    youtubeId: 'p0c2VM2IOjc',
    videoPoster: '/videos/first-web-page-en.jpg',
    featured: true,
    title: {
      en: 'Your first web page: HTML and CSS without the jargon',
      ar: 'صفحتك الأولى: HTML وCSS بدون تعقيد',
    },
    summary: {
      en: 'One file, one browser, one finished page. You will learn the ten HTML elements that do 90% of the work and just enough CSS to make them look deliberate.',
      ar: 'ملف واحد، متصفّح واحد، صفحة مكتملة. ستتعلّم عشرة عناصر HTML تكفي لأغلب العمل، وقدرًا من CSS يجعل النتيجة تبدو مقصودة.',
    },
    learn: {
      en: [
        'Structure a page with headings, paragraphs, links and images',
        'Use a CSS file instead of styling every element by hand',
        'Make a layout that works on a phone and a laptop',
        'Publish the page for free with a static host',
      ],
      ar: [
        'بناء صفحة بالعناوين والفقرات والروابط والصور',
        'استخدام ملف CSS بدل تنسيق كل عنصر يدويًا',
        'إعداد تنسيق يعمل على الهاتف والحاسوب',
        'نشر الصفحة مجانًا على استضافة ثابتة',
      ],
    },
    steps: {
      en: [
        'Create index.html and open it in the browser — no build tools, no install.',
        'Add the page skeleton: doctype, html, head, body. Explain what each line is for.',
        'Write the content first, unstyled. Headings, paragraphs, one list, two links.',
        'Link a style.css file and set the type scale, colours and max-width.',
        'Finish with one flexbox row for the header and one media query for small screens.',
        'Drop the folder on a free static host and share the URL with someone.',
      ],
      ar: [
        'أنشئ ملف index.html وافتحه في المتصفّح: بلا أدوات بناء ولا تثبيت.',
        'أضف هيكل الصفحة: doctype وhtml وhead وbody، مع شرح دور كل سطر.',
        'اكتب المحتوى أولًا دون تنسيق: عناوين وفقرات وقائمة وروابط.',
        'اربط ملف style.css واضبط أحجام الخطوط والألوان وأقصى عرض.',
        'أكمل بصف واحد بـ flexbox للترويسة واستعلام وسائط واحد للشاشات الصغيرة.',
        'ارفع المجلّد على استضافة ثابتة مجانية وشارك الرابط مع أحدهم.',
      ],
    },
    resources: ['landing-page'],
    keywords: ['html', 'css', 'website', 'frontend', 'موقع', 'صفحة', 'برمجة'],
  },
  {
    slug: 'prompt-writing',
    category: 'ai',
    level: 'beginner',
    minutes: 25,
    date: '2026-11-01',
    featured: true,
    title: {
      en: 'Prompt writing that actually works: context, constraints, examples',
      ar: 'كتابة الأوامر التي تعمل فعلًا: السياق والقيود والأمثلة',
    },
    summary: {
      en: 'Most bad AI output is a bad brief, not a bad model. Learn the four-part prompt structure that turns vague requests into usable drafts on any free model.',
      ar: 'أغلب النتائج السيئة سببها طلب سيئ لا نموذج ضعيف. تعلّم بنية الأمر من أربعة أجزاء التي تحوّل الطلبات الغامضة إلى مسوّدات قابلة للاستخدام على أي نموذج مجاني.',
    },
    learn: {
      en: [
        'Write a prompt with role, context, constraints and an example',
        'Ask for a specific format instead of hoping for one',
        'Iterate with corrections instead of starting over',
        'Spot the tasks a free model is genuinely good at',
      ],
      ar: [
        'كتابة أمر يحدّد الدور والسياق والقيود ويقدّم مثالًا',
        'طلب صيغة محدّدة بدل انتظار الصيغة المناسبة',
        'التحسين بالتصحيح المتدرّج بدل البدء من الصفر',
        'تمييز المهام التي يتفوّق فيها النموذج المجاني فعلًا',
      ],
    },
    steps: {
      en: [
        'Take a task you did this week and write the laziest possible prompt for it.',
        'Add the missing context: who reads the output, what they already know, what they must not see.',
        'Add three constraints: length, tone, and one thing the model is not allowed to do.',
        'Give one short example of a good output — even a rough one beats no example.',
        'Run it three times and note which part of the prompt caused the biggest change.',
        'Save the winning prompt in a personal library file (the template below).',
      ],
      ar: [
        'خُذ مهمة أنجزتها هذا الأسبوع واكتب لها أكثر أمر ممكن كسلًا.',
        'أضف السياق الناقص: من يقرأ النتيجة، وما يعرفه، وما يجب ألا يراه.',
        'أضف ثلاثة قيود: الطول والنبرة وشيء واحد ممنوع على النموذج فعله.',
        'أعطِ مثالًا قصيرًا لمخرَج جيد، فالمثال الخشن أفضل من غياب المثال.',
        'نفّذ الأمر ثلاث مرات ولاحظ أي جزء أحدث أكبر فرق.',
        'احفظ الأمر الناجح في ملف مكتبة شخصية (القالب أدناه).',
      ],
    },
    resources: ['prompt-library'],
    keywords: ['prompt', 'chatgpt', 'llm', 'ai', 'أوامر', 'ذكاء اصطناعي'],
  },
  {
    slug: 'figma-ui-kit',
    category: 'design',
    level: 'beginner',
    minutes: 42,
    date: '2026-09-12',
    featured: true,
    title: {
      en: 'Build a reusable UI kit in Figma (free plan)',
      ar: 'ابنِ مكتبة واجهات قابلة لإعادة الاستخدام في Figma (الخطة المجانية)',
    },
    summary: {
      en: 'Turn a messy Figma file into a tidy component library: colour styles, text styles, auto layout, variants and a naming system you will not regret in six months.',
      ar: 'حوّل ملف Figma الفوضوي إلى مكتبة مكوّنات منظّمة: أنماط ألوان ونصوص، وتخطيط تلقائي، ومتغيّرات، ونظام تسمية لن تندم عليه بعد ستة أشهر.',
    },
    learn: {
      en: [
        'Set up colour and text styles that scale',
        'Use auto layout for cards, buttons and lists',
        'Create variants instead of duplicating frames',
        'Name components so teammates can actually find them',
      ],
      ar: [
        'إنشاء أنماط ألوان ونصوص قابلة للتوسّع',
        'استخدام التخطيط التلقائي للبطاقات والأزرار والقوائم',
        'إنشاء المتغيّرات بدل تكرار الإطارات',
        'تسمية المكوّنات ليجدها فريقك بسهولة',
      ],
    },
    steps: {
      en: [
        'Audit the file: count how many slightly different greys you are really using.',
        'Build a nine-step colour ramp and save it as colour styles.',
        'Do the same for type: one family, five sizes, two weights.',
        'Rebuild the button as a component with auto layout, then add size and state variants.',
        'Do the same for a card and a list row — those two cover most screens.',
        'Write a one-page naming rule, stick it at the top of the file, and follow it.',
      ],
      ar: [
        'راجع الملف: كم درجة رمادية متشابهة تستخدمها فعلًا؟',
        'ابنِ تدرّجًا لونيًا من تسع درجات واحفظه كأنماط ألوان.',
        'افعل الشيء نفسه للخطوط: عائلة واحدة وخمسة أحجام ووزنان.',
        'أعد بناء الزر كمكوّن بتخطيط تلقائي، ثم أضف متغيّرات الحجم والحالة.',
        'كرّر مع بطاقة وصف قائمة، فهما يغطّيان أغلب الشاشات.',
        'اكتب قاعدة تسمية من صفحة واحدة وضعها في أعلى الملف والتزم بها.',
      ],
    },
    resources: ['brand-kit-checklist', 'portfolio'],
    keywords: ['figma', 'ui', 'design system', 'components', 'تصميم', 'واجهات'],
  },
  {
    slug: 'astro-blog',
    category: 'code',
    level: 'intermediate',
    minutes: 90,
    date: '2026-10-18',
    title: {
      en: 'Ship a fast blog with Astro and zero hosting fees',
      ar: 'أطلق مدوّنة سريعة بـ Astro وبلا تكاليف استضافة',
    },
    summary: {
      en: 'A blog that scores well on performance because it ships no JavaScript. Markdown files in, static HTML out, deployed on a free host in under an hour.',
      ar: 'مدوّنة تحقّق أداءً عاليًا لأنها لا ترسل أي JavaScript. ملفات Markdown تدخل، HTML ثابت يخرج، وتُنشر على استضافة مجانية في أقل من ساعة.',
    },
    learn: {
      en: [
        'Create an Astro project and understand its folder structure',
        'Write posts in Markdown with frontmatter',
        'Generate post pages automatically from content',
        'Deploy the built site to a free static host',
      ],
      ar: [
        'إنشاء مشروع Astro وفهم بنية مجلّداته',
        'كتابة المقالات بصيغة Markdown مع البيانات الأمامية',
        'توليد صفحات المقالات تلقائيًا من المحتوى',
        'نشر الموقع المبنى على استضافة ثابتة مجانية',
      ],
    },
    steps: {
      en: [
        'Scaffold the project and delete everything you do not need — start from empty pages.',
        'Write the layout once: head, header, footer. No component library.',
        'Add a content collection for posts and one sample post.',
        'Create the dynamic post route and render the Markdown body.',
        'Add an RSS feed and a sitemap so the site is discoverable.',
        'Run the build, check the output size, then deploy.',
      ],
      ar: [
        'أنشئ المشروع واحذف كل ما لا تحتاجه، وابدأ بصفحات فارغة.',
        'اكتب التنسيق (layout) مرة واحدة: head وترويسة وتذييل، بلا مكتبة مكوّنات.',
        'أضف مجموعة محتوى للمقالات ومقالًا تجريبيًا واحدًا.',
        'أنشئ المسار الديناميكي للمقال واعرض نص Markdown.',
        'أضف خلاصة RSS وخريطة موقع ليكون المحتوى قابلًا للاكتشاف.',
        'نفّذ البناء، تحقّق من حجم الناتج، ثم انشر.',
      ],
    },
    resources: ['seo-audit'],
    keywords: ['astro', 'blog', 'static site', 'jamstack', 'مدونة', 'موقع'],
  },
  {
    slug: 'canva-social-post',
    category: 'design',
    level: 'beginner',
    minutes: 20,
    date: '2026-10-02',
    title: {
      en: 'Design a scroll-stopping social post in 20 minutes',
      ar: 'صمّم منشورًا اجتماعيًا لافتًا في 20 دقيقة',
    },
    summary: {
      en: 'A repeatable recipe for square posts: one idea, one focal point, two fonts maximum. Works in Canva’s free plan and in any editor.',
      ar: 'وصفة قابلة للتكرار للمنشورات المربّعة: فكرة واحدة، نقطة تركيز واحدة، وخطّان كأقصى حد. تعمل على خطة Canva المجانية وفي أي محرّر.',
    },
    learn: {
      en: [
        'Choose one message per post and cut the rest',
        'Build contrast with size and weight, not more colours',
        'Set a safe margin so nothing gets cropped',
        'Save a reusable template for the next ten posts',
      ],
      ar: [
        'اختيار رسالة واحدة لكل منشور وحذف الباقي',
        'صناعة التباين بالحجم والوزن لا بمزيد من الألوان',
        'ضبط هامش آمن كي لا يُقتطع أي عنصر',
        'حفظ قالب قابل لإعادة الاستخدام للمنشورات العشر القادمة',
      ],
    },
    steps: {
      en: [
        'Write the one sentence the post is about. If you need two, make two posts.',
        'Set a 1080×1080 canvas and place a 64px safe margin.',
        'Pick a background: flat colour or one image. Not both.',
        'Set the headline at a size where it occupies about a third of the width.',
        'Add one accent element — a line, a shape, a number. Then stop.',
        'Duplicate the frame and swap content for the next three posts.',
      ],
      ar: [
        'اكتب الجملة الواحدة التي يتحدّث عنها المنشور، وإن احتجت جملتين فاصنع منشورين.',
        'اضبط لوحة 1080×1080 وضع هامشًا آمنًا 64 بكسل.',
        'اختر خلفية: لون مسطّح أو صورة واحدة، لا الاثنين.',
        'اضبط حجم العنوان ليحتل نحو ثلث العرض.',
        'أضف عنصرًا مميزًا واحدًا: خط أو شكل أو رقم. ثم توقّف.',
        'انسخ الإطار وبدّل المحتوى لثلاثة منشورات قادمة.',
      ],
    },
    resources: ['brand-kit-checklist', 'content-calendar'],
    keywords: ['canva', 'social media', 'instagram', 'poster', 'تصميم', 'منشور'],
  },
  {
    slug: 'capcut-edit',
    category: 'video',
    level: 'beginner',
    minutes: 35,
    date: '2026-09-28',
    title: {
      en: 'Edit your first YouTube video in CapCut',
      ar: 'مونتاج أول فيديو يوتيوب لك باستخدام CapCut',
    },
    summary: {
      en: 'From raw screen recording to a published video: cut the dead air, fix the audio, add two captions, export with the right settings.',
      ar: 'من تسجيل الشاشة الخام إلى فيديو منشور: اقطع الوقت الميت، وأصلح الصوت، وأضف ترجمتين، وصدّر بالإعدادات الصحيحة.',
    },
    learn: {
      en: [
        'Cut on the pause to remove hesitation without jump cuts',
        'Normalise loudness so viewers never touch the volume',
        'Burn in captions for viewers watching without sound',
        'Export a file YouTube will not re-compress into mush',
      ],
      ar: [
        'القطع عند الصمت لإزالة التردّد دون قطعات مزعجة',
        'توحيد مستوى الصوت كي لا يضطر المشاهد لتغيير الصوت',
        'إضافة ترجمة مرئية لمن يشاهد دون صوت',
        'تصدير ملف لا يعيد يوتيوب ضغطه إلى جودة رديئة',
      ],
    },
    steps: {
      en: [
        'Import the recording and set the timeline to show waveforms.',
        'Rough cut: delete every pause longer than half a second.',
        'Run the audio through a free compressor and normalise to about -14 LUFS.',
        'Add auto captions, then correct the names and numbers by hand.',
        'Add a title card and one end card. Two graphics, total.',
        'Export at 1080p, H.264, and upload to a private link for review.',
      ],
      ar: [
        'استورد التسجيل واضبط الجدول الزمني لإظهار موجات الصوت.',
        'القطع الخشن: احذف كل صمت أطول من نصف ثانية.',
        'مرّر الصوت على ضاغط مجاني ووحّده عند نحو ‎-14 LUFS‎.',
        'أضف ترجمة تلقائية ثم صحّح الأسماء والأرقام يدويًا.',
        'أضف بطاقة بداية وبطاقة نهاية: رسمان فقط.',
        'صدّر بدقّة 1080p بصيغة H.264 وارفع على رابط خاص للمراجعة.',
      ],
    },
    resources: ['video-script'],
    keywords: ['capcut', 'editing', 'youtube', 'montage', 'مونتاج', 'فيديو'],
  },
  {
    slug: 'clean-audio',
    category: 'video',
    level: 'intermediate',
    minutes: 28,
    date: '2026-10-09',
    title: {
      en: 'Rescue bad audio with free tools (no studio needed)',
      ar: 'أنقذ صوتك الرديء بأدوات مجانية (بدون استوديو)',
    },
    summary: {
      en: 'Room echo, hum and traffic noise are fixable. A free editor, three effects and the right order of operations recover most recordings.',
      ar: 'صدى الغرفة والطنين وضجيج الشارع كلها قابلة للإصلاح. محرّر مجاني وثلاثة مؤثّرات وترتيب صحيح للخطوات تُنقذ أغلب التسجيلات.',
    },
    learn: {
      en: [
        'Identify echo versus hum versus background noise by ear',
        'Apply repair effects in the correct order',
        'Set noise reduction without the underwater robot sound',
        'Judge the result on phone speakers, not studio headphones',
      ],
      ar: [
        'التمييز بين الصدى والطنين وضجيج الخلفية بالأذن',
        'تطبيق مؤثّرات الإصلاح بالترتيب الصحيح',
        'ضبط تقليل الضجيج دون صوت «الروبوت الغارق»',
        'تقييم النتيجة على سماعات الهاتف لا سماعات الاستوديو',
      ],
    },
    steps: {
      en: [
        'Record 5 seconds of room tone for the noise profile — always.',
        'Treat in this order: cut noise, remove hum, then fix echo, then equalise.',
        'Take a noise sample from the silent part and subtract it, not more than needed.',
        'Add a gentle high-pass at 80Hz and a small boost around 3kHz for clarity.',
        'Check on a phone speaker at 50% volume. If it survives that, ship it.',
      ],
      ar: [
        'سجّل خمس ثوانٍ من صمت الغرفة لبناء بصمة الضجيج، دائمًا.',
        'عالج بهذا الترتيب: إزالة الضجيج، ثم الطنين، ثم الصدى، ثم المعادلة.',
        'خُذ عيّنة ضجيج من الجزء الصامت واطرحها، بأقل قدر يكفي.',
        'أضف مرشّحًا عاليًا خفيفًا عند 80 هرتز ورفعًا صغيرًا عند 3 كيلوهرتز للوضوح.',
        'اختبر على سماعة هاتف بمستوى 50٪. إن نجح هناك، فهو جاهز.',
      ],
    },
    resources: ['video-script'],
    keywords: ['audio', 'noise', 'audacity', 'podcast', 'صوت', 'تسجيل'],
  },
  {
    slug: 'ai-brand-kit',
    category: 'ai',
    level: 'intermediate',
    minutes: 40,
    date: '2026-10-25',
    title: {
      en: 'Generate a brand kit with free AI tools',
      ar: 'ولّد هوية بصرية كاملة بأدوات ذكاء اصطناعي مجانية',
    },
    summary: {
      en: 'Use free AI for the parts it is genuinely good at — naming, tone of voice, colour exploration, mockups — and keep human judgement for the final lockup.',
      ar: 'استخدم الذكاء الاصطناعي المجاني فيما يتفوّق فيه فعلًا: التسمية ونبرة الخطاب واستكشاف الألوان والنماذج، واحفظ الحكم البشري للشكل النهائي.',
    },
    learn: {
      en: [
        'Brief a model so its brand ideas are not generic',
        'Generate and test a colour palette for contrast',
        'Write a tone-of-voice guide from your own samples',
        'Assemble the final files so a printer can use them',
      ],
      ar: [
        'إعداد طلب يجعل أفكار النموذج غير تقليدية',
        'توليد لوحة ألوان واختبار تباينها',
        'كتابة دليل نبرة خطاب من نماذجك الخاصة',
        'تجميع الملفات النهائية ليستخدمها المطبعي',
      ],
    },
    steps: {
      en: [
        'Collect five brands you admire and describe what they share — feed that to the model as context.',
        'Generate 20 name candidates in one run, then shortlist five by hand.',
        'Ask for palette options tied to a mood, not to a colour name.',
        'Check each pair against WCAG contrast before committing.',
        'Write three sample paragraphs with the model, then rewrite them in your own voice.',
        'Export the checklist below and fill in the real values.',
      ],
      ar: [
        'اجمع خمس علامات تُعجبك ووصف ما تشترك فيه، وقدّم ذلك سياقًا للنموذج.',
        'ولّد عشرين اسمًا في جلسة واحدة ثم اختر خمسة يدويًا.',
        'اطلب خيارات لونية مرتبطة بإحساس لا باسم لون.',
        'تحقّق من تباين كل زوج وفق WCAG قبل الاعتماد.',
        'اكتب ثلاثة مقاطع نموذجية بالنموذج ثم أعد كتابتها بصوتك.',
        'صدّر قائمة التحقّق أدناه واملأ القيم الحقيقية.',
      ],
    },
    resources: ['brand-kit-checklist', 'prompt-library'],
    keywords: ['branding', 'logo', 'palette', 'هوية', 'شعار', 'ألوان'],
  },
  {
    slug: 'notion-life-system',
    category: 'productivity',
    level: 'beginner',
    minutes: 30,
    date: '2026-08-30',
    title: {
      en: 'A Notion system you will actually keep using',
      ar: 'نظام Notion ستستمر في استخدامه فعلًا',
    },
    summary: {
      en: 'Four databases, three views, one weekly review. The goal is not a beautiful dashboard — it is that you open it on Monday.',
      ar: 'أربع قواعد بيانات وثلاثة عروض ومراجعة أسبوعية واحدة. الهدف ليس لوحة جميلة، بل أن تفتحه يوم الاثنين.',
    },
    learn: {
      en: [
        'Pick the four lists that cover almost everything',
        'Link notes to projects with relations, not folders',
        'Build one weekly review that takes ten minutes',
        'Delete the system you will not maintain',
      ],
      ar: [
        'اختيار القوائم الأربع التي تغطّي أغلب الأشياء',
        'ربط الملاحظات بالمشاريع بعلاقات لا بمجلّدات',
        'بناء مراجعة أسبوعية تستغرق عشر دقائق',
        'حذف النظام الذي لن تستمر في صيانته',
      ],
    },
    steps: {
      en: [
        'Start with one database: Tasks. Nothing else for a week.',
        'Add Projects and relate tasks to a project. Stop building.',
        'Add a Resources database for reference material you keep re-finding.',
        'Create two views: "This week" and "Waiting on someone". Those are the only ones you need.',
        'Schedule a ten-minute Friday review: clear inbox, set next week, archive.',
        'Use it for 14 days before changing anything else.',
      ],
      ar: [
        'ابدأ بقاعدة واحدة: المهام. لا شيء غيرها لأسبوع.',
        'أضف المشاريع واربط المهام بها. توقّف عن البناء.',
        'أضف قاعدة «مراجع» للمواد التي تعيد البحث عنها.',
        'أنشئ عرضين: «هذا الأسبوع» و«بانتظار أحد». لا تحتاج غيرهما.',
        'خصّص مراجعة عشر دقائق يوم الجمعة: تفريغ الوارد وتحديد الأسبوع القادم والأرشفة.',
        'استخدمه أربعة عشر يومًا قبل تغيير أي شيء آخر.',
      ],
    },
    resources: ['content-calendar', 'lesson-plan'],
    keywords: ['notion', 'productivity', 'tasks', 'إنتاجية', 'مهام', 'تنظيم'],
  },
  {
    slug: 'content-batching',
    category: 'productivity',
    level: 'intermediate',
    minutes: 45,
    date: '2026-09-19',
    title: {
      en: 'Batch a month of content in one afternoon',
      ar: 'جهّز محتوى شهر كامل في أمسية واحدة',
    },
    summary: {
      en: 'Switching between writing, filming and publishing destroys momentum. Group identical tasks, prepare one setup, and leave with twelve finished pieces.',
      ar: 'التنقّل بين الكتابة والتصوير والنشر يقتل الإيقاع. اجمع المهام المتشابهة، حضّر إعدادًا واحدًا، واخرج باثني عشر عملًا مكتملًا.',
    },
    learn: {
      en: [
        'Split content work into four distinct task types',
        'Prepare a single recording setup that never changes',
        'Write twelve outlines before filming anything',
        'Schedule publication instead of publishing manually',
      ],
      ar: [
        'تقسيم عمل المحتوى إلى أربعة أنواع مهام مختلفة',
        'تحضير إعداد تصوير ثابت لا يتغيّر',
        'كتابة اثني عشر مخططًا قبل تصوير أي شيء',
        'جدولة النشر بدل النشر اليدوي',
      ],
    },
    steps: {
      en: [
        'Block one afternoon and put four sessions in the calendar, not one.',
        'Session 1 — ideas: write twelve one-line promises on separate notes.',
        'Session 2 — scripts: expand each line into five bullets. Do not film yet.',
        'Session 3 — record: same desk, same light, same mic, all twelve in one sitting.',
        'Session 4 — edit in a batch: trim, caption, export, upload as scheduled drafts.',
        'Schedule the twelve pieces across four weeks and close the laptop.',
      ],
      ar: [
        'احجز أمسية واحدة وضع أربع جلسات في التقويم لا جلسة واحدة.',
        'الجلسة 1 — الأفكار: اكتب اثني عشر وعدًا من سطر واحد على ملاحظات منفصلة.',
        'الجلسة 2 — النصوص: وسّع كل سطر إلى خمس نقاط. لا تصوّر بعد.',
        'الجلسة 3 — التصوير: المكتب نفسه والإضاءة والميكروفون، اثنا عشر تسجيلًا في جلسة واحدة.',
        'الجلسة 4 — المونتاج: قص وترجمة وتصدير ورفع كمسوّدات مجدولة.',
        'وزّع الاثني عشر عملًا على أربعة أسابيع وأغلق الحاسوب.',
      ],
    },
    resources: ['content-calendar', 'video-script'],
    keywords: ['batching', 'content', 'calendar', 'محتوى', 'تقويم', 'تخطيط'],
  },
  {
    slug: 'landing-copy',
    category: 'marketing',
    level: 'beginner',
    minutes: 32,
    date: '2026-10-12',
    title: {
      en: 'Write landing page copy that converts (template included)',
      ar: 'اكتب نصوص صفحة هبوط تُقنع الزائر (مع قالب جاهز)',
    },
    summary: {
      en: 'Nine blocks in a fixed order, one promise, one proof, one action. You can write the whole page in an hour with the template.',
      ar: 'تسع كتل بترتيب ثابت، وعد واحد، دليل واحد، وإجراء واحد. يمكنك كتابة الصفحة كاملة في ساعة باستخدام القالب.',
    },
    learn: {
      en: [
        'Write a headline that names the outcome, not the feature',
        'Order sections so objections are answered as they appear',
        'Replace adjectives with numbers',
        'Cut the page by a third without losing the argument',
      ],
      ar: [
        'كتابة عنوان يذكر النتيجة لا الميزة',
        'ترتيب الأقسام بحيث يُجاب على الاعتراضات عند ظهورها',
        'استبدال الصفات بالأرقام',
        'تقليص الصفحة بالثلث دون فقدان الحجّة',
      ],
    },
    steps: {
      en: [
        'Write the promise in one sentence, in the words your customer uses.',
        'Write the subheadline as the proof: a number, a time saved, a name.',
        'Fill the three objection blocks: does it work, is it hard, what does it cost.',
        'Write one call to action and repeat the exact same words in every button.',
        'Read it aloud and delete every adjective you cannot defend.',
        'Ship the page, then come back in a week and cut another third.',
      ],
      ar: [
        'اكتب الوعد في جملة واحدة بكلمات يستخدمها عميلك.',
        'اكتب العنوان الفرعي كدليل: رقم أو وقت موفّر أو اسم.',
        'املأ كتل الاعتراضات الثلاث: هل يعمل؟ هل هو صعب؟ كم يكلّف؟',
        'اكتب إجراءً واحدًا وكرّر الكلمات نفسها في كل زر.',
        'اقرأ النص بصوت مرتفع واحذف كل صفة لا تستطيع الدفاع عنها.',
        'انشر الصفحة، ثم عُد بعد أسبوع واحذف ثلثًا آخر.',
      ],
    },
    resources: ['landing-page', 'seo-audit'],
    keywords: ['copywriting', 'landing page', 'conversion', 'نصوص', 'تسويق', 'هبوط'],
  },
  {
    slug: 'seo-basics',
    category: 'marketing',
    level: 'beginner',
    minutes: 38,
    date: '2026-11-08',
    title: {
      en: 'SEO basics: get found without ads',
      ar: 'أساسيات SEO: اظهر في نتائج البحث دون إعلانات',
    },
    summary: {
      en: 'Search engines reward clear pages. Titles, headings, internal links, page speed and one honest article beat most “SEO tricks”.',
      ar: 'محرّكات البحث تكافئ الصفحات الواضحة. العناوين والترويسات والروابط الداخلية وسرعة الصفحة ومقال صادق واحد تتفوّق على معظم «حيل SEO».',
    },
    learn: {
      en: [
        'Write titles and descriptions people actually click',
        'Structure a page with one clear heading hierarchy',
        'Link related pages so crawlers find everything',
        'Measure what matters without paid tools',
      ],
      ar: [
        'كتابة عناوين وأوصاف ينقر عليها الناس فعلًا',
        'بناء صفحة بتدرّج عناوين واضح واحد',
        'ربط الصفحات المترابطة ليجد الزاحف كل شيء',
        'قياس ما يهم دون أدوات مدفوعة',
      ],
    },
    steps: {
      en: [
        'Pick one page and one search phrase a real person would type.',
        'Rewrite the title tag under 60 characters, with the phrase near the front.',
        'Make sure one h1 exists, and that h2s read like a table of contents.',
        'Add three internal links to related pages, with descriptive link text.',
        'Compress images and check the page weight — under 500KB if possible.',
        'Submit the sitemap and wait four weeks before judging anything.',
      ],
      ar: [
        'اختر صفحة واحدة وعبارة بحث يكتبها شخص حقيقي.',
        'أعد كتابة وسم العنوان بأقل من 60 حرفًا مع العبارة في البداية.',
        'تأكّد من وجود h1 واحد، وأن عناوين h2 تُقرأ كفهرس.',
        'أضف ثلاثة روابط داخلية لصفحات مترابطة بنص رابط وصفي.',
        'اضغط الصور وتحقّق من وزن الصفحة، أقل من 500 كيلوبايت إن أمكن.',
        'أرسل خريطة الموقع وانتظر أربعة أسابيع قبل الحكم.',
      ],
    },
    resources: ['seo-audit', 'landing-page'],
    keywords: ['seo', 'search', 'google', 'traffic', 'بحث', 'ظهور'],
  },
  {
    slug: 'opencode-basics',
    category: 'code',
    level: 'beginner',
    minutes: 30,
    date: '2026-12-11',
    youtubeId: 'lovT5-sNxFw',
    videoPoster: '/videos/opencode-basics-en.jpg',
    title: {
      en: 'OpenCode from zero: install it, run it, and find the docs',
      ar: 'OpenCode من الصفر: ثبّته، شغّله، واعرف أين تجد التوثيق',
    },
    summary: {
      en: 'An open-source coding agent that runs in your terminal and works on your own files. In half an hour you install it, start a first session, and learn where the documentation lives — so you stop guessing and start asking.',
      ar: 'وكيل برمجة مفتوح المصدر يعمل في الطرفية على ملفاتك أنت. في نصف ساعة تثبّته وتبدأ أول جلسة وتتعلّم أين يعيش التوثيق، لتتوقّف عن التخمين وتبدأ بالسؤال.',
    },
    learn: {
      en: [
        'Install OpenCode on Windows, macOS or Linux and start it inside any project folder',
        'Connect a model provider and switch models without leaving the keyboard',
        'Attach files with @, run shell commands with !, and undo a bad change',
        'Find the exact documentation page for any feature in under a minute',
      ],
      ar: [
        'تثبيت OpenCode على ويندوز أو ماك أو لينكس وتشغيله داخل أي مجلّد مشروع',
        'ربط مزوّد نموذج والتبديل بين النماذج دون مغادرة لوحة المفاتيح',
        'إرفاق الملفات بـ @ وتنفيذ أوامر الطرفية بـ ! والتراجع عن تغيير سيئ',
        'الوصول إلى صفحة التوثيق الدقيقة لأي ميزة في أقل من دقيقة',
      ],
    },
    steps: {
      en: [
        'Install it. On Windows, open PowerShell and run npm install -g @opencode/cli; on macOS or Linux the fastest route is curl -fsSL https://opencode.ai/v2/install | bash. No package manager? Download the standalone binary for your platform from the docs.',
        'Make a throwaway folder, open a terminal in it and run opencode. The full-screen interface opens in that folder — a directory is all it needs to start.',
        'Connect a model before you type anything. Press / and choose /connect, then sign in to a provider you already use, or a free tier. Nothing works until one model is connected.',
        'Ask one small question you can check: “what does this folder contain?” Small first prompts teach you what the agent can actually see.',
        'Attach a file with @. Type @ and the file list appears; keep typing to narrow it. @src/index.js attaches the file, @src/index.js#10-40 attaches only lines 10 to 40.',
        'Run a command with !. Start an empty prompt with ! and the line becomes a shell command — !git status — and the output stays in the conversation.',
        'Learn four keys: / for the command list, Ctrl+X then M for models, Shift+Tab to cycle agents, and Ctrl+P for every action on the current screen.',
        'Try something risky, then undo it. Ctrl+X then U reverts the last message and all the work after it; Ctrl+X then R brings it back. That is your safety net while learning.',
        'Open the config file. Global settings live in ~/.config/opencode/opencode.json, per-project settings in opencode.json next to your code. Run opencode debug paths to print the exact location on your machine. Changes apply on save, without a restart.',
        'Bookmark two pages: opencode.ai/docs for the guide, and opencode.ai/docs/llms.txt for a plain-text map of every page. The cheat sheet below lists the eight pages worth reading first.',
      ],
      ar: [
        'ثبّته. في ويندوز افتح PowerShell ونفّذ ‎npm install -g @opencode/cli‎، وفي ماك أو لينكس أسرع طريق هو ‎curl -fsSL https://opencode.ai/v2/install | bash‎. لا تستخدم مدير حزم؟ نزّل الملف التنفيذي المستقل لنظامك من صفحة التوثيق.',
        'أنشئ مجلّدًا للتجربة، وافتح طرفية فيه، ونفّذ opencode. تُفتح الواجهة الكاملة داخل ذلك المجلّد — مجلّد واحد يكفي للبدء.',
        'اربط نموذجًا قبل أن تكتب. اضغط / واختر ‎/connect‎، ثم سجّل الدخول إلى مزوّد تستخدمه أصلًا أو إلى خطة مجانية. لا شيء يعمل قبل ربط نموذج واحد.',
        'اسأل سؤالًا صغيرًا قابلًا للتحقّق: «ماذا يحتوي هذا المجلّد؟» الأسئلة الأولى الصغيرة تعلّمك ما يراه الوكيل فعلًا.',
        'أرفق ملفًا بـ @. اكتب @ فتظهر قائمة الملفات، وواصل الكتابة لتضييقها. ‎@src/index.js‎ يرفق الملف، و‎@src/index.js#10-40‎ يرفق الأسطر من 10 إلى 40 فقط.',
        'نفّذ أمرًا بـ !. ابدأ سطرًا فارغًا بـ ! فيتحوّل إلى أمر طرفية — !git status — ويبقى الناتج في المحادثة.',
        'احفظ أربعة اختصارات: / لقائمة الأوامر، وCtrl+X ثم M للنماذج، وShift+Tab للتنقّل بين الوكلاء، وCtrl+P لكل إجراء متاح في الشاشة الحالية.',
        'جرّب شيئًا خطِرًا ثم تراجع عنه. Ctrl+X ثم U يلغي آخر رسالة وكل ما جرى بعدها، وCtrl+X ثم R يعيده. هذه شبكة أمانك أثناء التعلّم.',
        'افتح ملف الإعدادات. الإعدادات العامة في ‎~/.config/opencode/opencode.json‎، وإعدادات المشروع في opencode.json بجانب الكود. نفّذ opencode debug paths لطباعة المسار الدقيق على جهازك. التغييرات تُطبَّق عند الحفظ دون إعادة تشغيل.',
        'احفظ صفحتين في المفضّلة: opencode.ai/docs للدليل، وopencode.ai/docs/llms.txt لخريطة نصية لكل الصفحات. ورقة الغش أدناه تسرد الصفحات الثماني التي تستحق القراءة أولًا.',
      ],
    },
    resources: ['opencode-cheatsheet'],
    links: [
      { label: { en: 'Documentation home', ar: 'الصفحة الرئيسية للتوثيق' }, href: 'https://opencode.ai/docs/' },
      { label: { en: 'Terminal interface and keys', ar: 'واجهة الطرفية والاختصارات' }, href: 'https://opencode.ai/docs/cli/tui/' },
      { label: { en: 'Configuration reference', ar: 'مرجع الإعدادات' }, href: 'https://opencode.ai/docs/config/' },
      { label: { en: 'Plain-text index of all docs', ar: 'فهرس نصي لكل صفحات التوثيق' }, href: 'https://opencode.ai/docs/llms.txt' },
    ],
    keywords: ['opencode', 'ai coding', 'terminal', 'cli', 'agent', 'documentation', 'أوبن كود', 'طرفية', 'وكيل', 'توثيق'],
  },
  {
    slug: 'opencode-windows-install',
    category: 'code',
    level: 'beginner',
    minutes: 20,
    date: '2026-11-26',
    youtubeId: 'LLkdf4W_uJM',
    videoPoster: '/videos/opencode-windows-en.jpg',
    title: {
      en: 'Install OpenCode on Windows: a setup that survives a reboot',
      ar: 'تثبيت OpenCode على ويندوز: إعداد يبقى صالحًا بعد إعادة التشغيل',
    },
    summary: {
      en: 'Two supported ways to install it, the four Windows messages that stop most people, and how to prove it works before you point it at a real project.',
      ar: 'طريقتان مدعومتان للتثبيت، وأربع رسائل من ويندوز توقف أغلب الناس، وطريقة للتأكّد من نجاح التثبيت قبل أن توجّهه إلى مشروع حقيقي.',
    },
    learn: {
      en: [
        'Install with npm and confirm the right version is the one on your PATH',
        'Fix “not recognized” and the blocked-script error without breaking your system',
        'Choose between the npm package and the standalone zip',
        'Update it, and remove it cleanly when you stop using it',
      ],
      ar: [
        'التثبيت عبر npm والتأكّد من أن النسخة الصحيحة هي التي في PATH',
        'إصلاح خطأ «not recognized» وخطأ منع تشغيل السكربتات دون إفساد النظام',
        'الاختيار بين حزمة npm والملف المضغوط المستقل',
        'التحديث والإزالة النظيفة عند التوقّف عن الاستخدام',
      ],
    },
    steps: {
      en: [
        'Check what you already have. In Windows Terminal with PowerShell, run node -v and npm -v. If either is missing, install Node.js LTS from nodejs.org first — the npm route needs it, the standalone route does not.',
        'Install with one command: npm install -g @opencode/cli.',
        'If PowerShell answers “npm.ps1 cannot be loaded because running scripts is disabled”, do not change the system policy unless you understand it. Run npm.cmd install -g @opencode/cli instead; the .cmd shim is not affected by that restriction.',
        'Prove it: opencode --version. You want a 2.x number. A 1.x number means an older copy is still first on your PATH.',
        'If PowerShell says “opencode is not recognized”, run npm config get prefix. You get a path ending in \\npm — add that folder to your user PATH, then close and reopen the terminal. PATH changes never apply to a window that is already open.',
        'Do not want Node.js at all? Download the Windows x64 zip from opencode.ai/docs, unzip it to a folder you will not move, and add that folder to PATH. Same result with one dependency fewer.',
        'Skip winget, Scoop and Chocolatey. Windows package managers are not supported — npm and the standalone zip are the only two documented routes.',
        'Make a scratch folder and start: mkdir C:\\code\\scratch, then cd C:\\code\\scratch, then opencode. It only needs a folder to open in.',
        'Connect a model before you ask anything: press / and choose /connect. Your files stay on your machine, but without a model there are no answers.',
        'Update the same way you installed: npm install -g @opencode/cli. To remove it, run opencode uninstall --dry-run first, read the list, then opencode uninstall.',
        'Keep the setup sheet below. It lists the four error messages and the one-line fix for each, so the next machine takes five minutes instead of an evening.',
      ],
      ar: [
        'تحقّق مما لديك أصلًا. في Windows Terminal مع PowerShell نفّذ ‎node -v‎ و‎npm -v‎. إن كان أحدهما غائبًا فثبّت Node.js LTS من nodejs.org أولًا: مسار npm يحتاجه، والمسار المستقل لا يحتاجه.',
        'ثبّت بأمر واحد: ‎npm install -g @opencode/cli‎.',
        'إن ردّ PowerShell بـ «npm.ps1 cannot be loaded because running scripts is disabled»، فلا تغيّر سياسة النظام إن لم تكن تفهمها. نفّذ ‎npm.cmd install -g @opencode/cli‎ بدلًا منها، فملف .cmd لا يتأثّر بهذا القيد.',
        'تأكّد: ‎opencode --version‎. المطلوب رقم يبدأ بـ 2، أما 1 فيعني أن نسخة قديمة ما زالت أسبق في PATH.',
        'إن قال PowerShell «opencode is not recognized»، نفّذ ‎npm config get prefix‎. ستحصل على مسار ينتهي بمجلّد npm؛ أضف ذلك المجلّد إلى PATH الخاص بالمستخدم، ثم أغلق الطرفية وافتحها من جديد، فتغييرات PATH لا تسري على نافذة مفتوحة.',
        'لا تريد Node.js إطلاقًا؟ نزّل ملف ويندوز x64 المضغوط من ‎opencode.ai/docs‎، وفكّ ضغطه في مجلّد لن تنقله، وأضف المجلّد إلى PATH. النتيجة نفسها باعتماد أقل.',
        'تجاهل winget وScoop وChocolatey: مديرو حزم ويندوز غير مدعومين، والمسارَان الموثّقان هما npm والملف المضغوط المستقل فقط.',
        'أنشئ مجلّد تجربة وابدأ: ‎mkdir C:\\code\\scratch‎ ثم ‎cd C:\\code\\scratch‎ ثم ‎opencode‎. لا يحتاج إلا مجلّدًا يفتح فيه.',
        'اربط نموذجًا قبل أن تسأل أي شيء: اضغط / واختر ‎/connect‎. الملفات تبقى على جهازك، لكن بلا نموذج لا توجد إجابات.',
        'حدّث بالطريقة نفسها: ‎npm install -g @opencode/cli‎. وللإزالة نفّذ ‎opencode uninstall --dry-run‎ أولًا واقرأ القائمة، ثم ‎opencode uninstall‎.',
        'احتفظ بورقة الإعداد أدناه: تسرد رسائل الخطأ الأربع والحلّ المختصر لكل واحدة، ليستغرق الجهاز التالي خمس دقائق لا أمسية كاملة.',
      ],
    },
    resources: ['opencode-windows-setup'],
    links: [
      { label: { en: 'Downloads for every platform', ar: 'التنزيلات لكل الأنظمة' }, href: 'https://opencode.ai/docs/' },
      { label: { en: 'Troubleshooting guide', ar: 'دليل حلّ المشكلات' }, href: 'https://opencode.ai/docs/troubleshooting/' },
      { label: { en: 'Command line reference', ar: 'مرجع أوامر الطرفية' }, href: 'https://opencode.ai/docs/cli/' },
    ],
    keywords: ['opencode', 'windows', 'install', 'npm', 'powershell', 'path', 'تثبيت', 'ويندوز', 'طرفية'],
  },
];

export const tutorialMap = new Map(tutorials.map((t) => [t.slug, t]));

export function getTutorial(slug: string): Tutorial | undefined {
  return tutorialMap.get(slug);
}

/** Newest first. */
export const tutorialsByDate = [...tutorials].sort((a, b) => b.date.localeCompare(a.date));

export const featuredTutorials = tutorials.filter((t) => t.featured);

export function tutorialsInCategory(key: string): Tutorial[] {
  return tutorialsByDate.filter((t) => t.category === key);
}

/** Previous / next in the chronological reading order. */
export function tutorialNeighbours(slug: string): {
  prev?: Tutorial;
  next?: Tutorial;
} {
  const ordered = [...tutorials].sort((a, b) => a.date.localeCompare(b.date));
  const index = ordered.findIndex((t) => t.slug === slug);
  if (index === -1) return {};
  return { prev: ordered[index - 1], next: ordered[index + 1] };
}

import type { Localized } from '.'

const l = (en: string, ar: string): Localized => ({ en, ar })

export const ui = {
  name: l('Belal Raed', 'بلال رائد'),

  nav: {
    services: l('Services', 'الخدمات'),
    work: l('Projects', 'المشاريع'),
    about: l('About', 'عنّي'),
    contact: l('Contact', 'تواصل'),
    cta: l('Get in touch', 'تواصل معي'),
    menu: l('Menu', 'القائمة'),
    theme: l('Toggle dark mode', 'تبديل الوضع الليلي'),
    lightMode: l('Light mode', 'الوضع الفاتح'),
    darkMode: l('Dark mode', 'الوضع الداكن'),
    lang: l('العربية', 'English'),
  },

  hero: {
    intro: l('Belal Raed · Laravel Backend Developer · Gaza', 'بلال رائد · مطوّر باك-إند (Laravel) · غزة'),
    title: l(
      'I build WhatsApp ordering, AI agents and management systems that businesses use every day.',
      'أبني أنظمة طلبات عبر واتساب، ووكلاء ذكاء اصطناعي، وأنظمة إدارة تستخدمها الشركات كل يوم.',
    ),
    subtitle: l(
      'Laravel developer since 2022 and co-founder of ROOT. I design the database, build the APIs, queues and real-time features, and connect it all to WhatsApp and AI.',
      'أعمل بـ Laravel منذ 2022، وأنا شريك مؤسس في ROOT. أصمّم قاعدة البيانات، وأبني الـ APIs والمهام الخلفية والميزات اللحظية، وأربطها بواتساب والذكاء الاصطناعي.',
    ),
    available: l('Available for remote work and freelance projects.', 'متاح للعمل عن بُعد وللمشاريع الحرة.'),
    primary: l('See my work', 'شاهد أعمالي'),
    cv: l('Download CV', 'تحميل السيرة الذاتية'),
    photoAlt: l('Belal Raed', 'بلال رائد'),
  },

  services: {
    title: l('What I work on', 'ما أعمل عليه'),
  },

  work: {
    title: l('Projects', 'المشاريع'),
    subtitle: l(
      'Real systems used by real businesses — not mockups.',
      'أنظمة حقيقية تستخدمها شركات حقيقية، وليست مجرد تصاميم.',
    ),
    live: l('In use', 'قيد الاستخدام'),
    ready: l('Ready to launch', 'جاهز للإطلاق'),
  },

  process: {
    title: l('How a project goes', 'كيف يسير المشروع'),
  },

  about: {
    title: l('About', 'عنّي'),
    body1: l(
      "I'm a software developer from Gaza. I've been building business systems with Laravel since 2022, and I co-founded ROOT, where we make Arabic-first software for companies across the Middle East and North Africa.",
      'أنا مطوّر برمجيات من غزة. أبني أنظمة للشركات بـ Laravel منذ 2022، وشاركت في تأسيس ROOT، حيث نصنع برامج عربية أولاً لشركات في الشرق الأوسط وشمال أفريقيا.',
    ),
    body2: l(
      'I usually handle a project from the first conversation through to launch, and I keep maintaining it afterwards.',
      'عادةً أتولّى المشروع من أول حديث حتى الإطلاق، وأواصل متابعته وتطويره بعد ذلك.',
    ),
    journey: l('Experience', 'الخبرة'),
    present: l('Present', 'الآن'),
    education: l('Education', 'التعليم'),
    degree: l("Bachelor's in Web Computing", 'بكالوريوس حوسبة الويب'),
    university: l('Islamic University of Gaza · Expected 2026', 'الجامعة الإسلامية بغزة · التخرج 2026'),
    grade: l('Grade: Very Good', 'التقدير: جيد جداً'),
    languages: l('Languages', 'اللغات'),
    langs: l('Arabic (native) · English (professional)', 'العربية (اللغة الأم) · الإنجليزية (احترافية)'),
    downloadCv: l('Download CV', 'تحميل السيرة الذاتية'),
  },

  contact: {
    title: l("Let's talk about your project", 'لنتحدث عن مشروعك'),
    subtitle: l(
      'Message me on WhatsApp or send an email, and tell me a bit about what you need.',
      'راسلني عبر واتساب أو البريد الإلكتروني، وأخبرني باختصار عمّا تحتاجه.',
    ),
    whatsapp: l('WhatsApp', 'واتساب'),
    email: l('Email', 'البريد الإلكتروني'),
    name: l('Your name', 'اسمك'),
    contactField: l('Email or phone', 'البريد الإلكتروني أو رقم الهاتف'),
    message: l('What do you need?', 'ماذا تحتاج؟'),
    messagePh: l('e.g. A WhatsApp ordering system for my restaurant', 'مثلاً: نظام طلبات واتساب لمطعمي'),
    send: l('Send by email', 'أرسل بالبريد الإلكتروني'),
    sendWa: l('Send on WhatsApp', 'أرسل عبر واتساب'),
    sending: l('Sending…', 'جارٍ الإرسال…'),
    ok: l("Thanks, your message arrived. I'll get back to you soon.", 'شكراً، وصلتني رسالتك وسأرد عليك قريباً.'),
    mailOpened: l('Opening your email app with the message ready…', 'جارٍ فتح تطبيق البريد والرسالة جاهزة…'),
    failed: l("Couldn't send right now — please try WhatsApp.", 'تعذّر الإرسال الآن، يرجى المحاولة عبر واتساب.'),
    required: l('Please fill in your name and message.', 'يرجى كتابة اسمك ورسالتك.'),
    badContact: l('Please add a valid email or phone number.', 'يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.'),
  },

  footer: {
    place: l('Gaza, Palestine', 'غزة، فلسطين'),
    top: l('Back to top', 'للأعلى'),
  },
}

import type { Localized } from '@/i18n'
import type { IconName } from '@/components/AppIcon.vue'

export const services: { icon: IconName; title: Localized; body: Localized }[] = [
  {
    icon: 'chat',
    title: { en: 'WhatsApp & AI ordering', ar: 'طلبات واتساب بالذكاء الاصطناعي' },
    body: {
      en: 'Your customers order through WhatsApp, Instagram or Messenger. An AI assistant takes the order, confirms it and sends it to your dashboard.',
      ar: 'يطلب عملاؤك عبر واتساب أو إنستغرام أو ماسنجر، فيستلم مساعد ذكي الطلب ويؤكده ويرسله إلى لوحة التحكم.',
    },
  },
  {
    icon: 'layout',
    title: { en: 'Business management systems', ar: 'أنظمة إدارة للشركات' },
    body: {
      en: 'Clinics, schools, restaurants, multi-branch companies — one system to run everything, fully in Arabic.',
      ar: 'عيادات ومدارس ومطاعم وشركات متعددة الفروع: نظام واحد يدير كل شيء، وبالعربية بالكامل.',
    },
  },
  {
    icon: 'bolt',
    title: { en: 'Automation & integrations', ar: 'أتمتة وربط الأنظمة' },
    body: {
      en: 'Connect your tools, messaging and AI so repetitive work happens on its own.',
      ar: 'أربط أدواتك والرسائل والذكاء الاصطناعي، ليُنجَز العمل المتكرر تلقائياً.',
    },
  },
  {
    icon: 'wrench',
    title: { en: 'Support & new features', ar: 'دعم وتطوير مستمر' },
    body: {
      en: 'Already have a system? I fix problems, add features and improve it.',
      ar: 'لديك نظام قائم؟ أصلح مشاكله، وأضيف ميزات جديدة، وأحسّنه.',
    },
  },
]

export const process: { title: Localized; body: Localized }[] = [
  {
    title: { en: 'We talk', ar: 'نتحدث' },
    body: {
      en: 'You tell me about your business and the problem. I listen and ask the right questions.',
      ar: 'تحدثني عن عملك والمشكلة، وأنا أستمع وأطرح الأسئلة الصحيحة.',
    },
  },
  {
    title: { en: 'I plan it', ar: 'أخطط' },
    body: {
      en: 'A clear plan: what we build, how it works, and when it’s ready.',
      ar: 'خطة واضحة: ماذا سنبني، وكيف سيعمل، ومتى سيكون جاهزاً.',
    },
  },
  {
    title: { en: 'I build it', ar: 'أبني' },
    body: {
      en: 'You see progress along the way and give feedback before anything is final.',
      ar: 'تتابع العمل أثناء تنفيذه، وتبدي رأيك قبل أن يصبح أي شيء نهائياً.',
    },
  },
  {
    title: { en: 'Launch & support', ar: 'إطلاق ودعم' },
    body: {
      en: 'We go live together, and I keep it running smoothly after launch.',
      ar: 'نطلق النظام معاً، وأبقى متابعاً ليستمر كل شيء في العمل بسلاسة.',
    },
  },
]

export const journey: { role: Localized; org: Localized; from: string; to: string }[] = [
  {
    role: { en: 'Co-founder & Full-stack Developer', ar: 'شريك مؤسس ومطوّر' },
    org: { en: 'ROOT · rootps.com', ar: 'ROOT · rootps.com' },
    from: '2026',
    to: '',
  },
  {
    role: { en: 'Backend Developer', ar: 'مطوّر أنظمة' },
    org: { en: 'MuscatApps', ar: 'MuscatApps' },
    from: '2025',
    to: '',
  },
  {
    role: { en: 'Freelance Developer', ar: 'مطوّر مستقل' },
    org: { en: 'Independent', ar: 'عمل حر' },
    from: '2024',
    to: '',
  },
  {
    role: { en: 'Started building with Laravel', ar: 'بداية البرمجة بـ Laravel' },
    org: { en: 'Gaza, Palestine', ar: 'غزة، فلسطين' },
    from: '2022',
    to: '2022',
  },
]

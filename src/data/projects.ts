import type { Localized } from '@/i18n'

export type CoverKind = 'chat' | 'chart' | 'table' | 'orders' | 'translate'

export interface Project {
  id: string
  name: string
  status: 'live' | 'ready'
  /** Where it was built and my role there. */
  context?: Localized
  industry: Localized
  title: Localized
  description: Localized
  /** "How it works" bullets. */
  points?: Localized[]
  highlights: Localized[]
  stack?: string[]
  /** Illustrated cover shown until real screenshots are added. */
  cover: CoverKind
  /** Paths under /public, e.g. '/projects/chatcore/1.webp'. First one replaces the cover. */
  images: string[]
}

const root: Localized = { en: 'ROOT · co-founder, full-stack', ar: 'ROOT · شريك مؤسس ومطوّر' }
const muscat: Localized = { en: 'MuscatApps · backend developer', ar: 'MuscatApps · مطوّر باك-إند' }

export const projects: Project[] = [
  {
    id: 'chatcore',
    name: 'ChatCore',
    status: 'live',
    context: root,
    industry: { en: 'Restaurants & shops', ar: 'مطاعم ومتاجر' },
    title: {
      en: 'An AI agent that takes orders inside WhatsApp, Instagram and Messenger',
      ar: 'وكيل ذكاء اصطناعي يستقبل الطلبات داخل واتساب وإنستغرام وماسنجر',
    },
    description: {
      en: 'For businesses that sell through chat. Customers write the way they normally do, and a confirmed order reaches the dashboard without anyone sitting on the chats all day.',
      ar: 'لمن يبيع عبر المحادثات. يكتب العميل بطريقته المعتادة، فيصل الطلب مؤكَّداً إلى لوحة التحكم دون أن يتابع أحد المحادثات طوال اليوم.',
    },
    points: [
      {
        en: 'Messages from all three channels arrive in one inbox and one order flow.',
        ar: 'تصل رسائل واتساب وإنستغرام وماسنجر إلى صندوق واحد ومسار طلبات واحد.',
      },
      {
        en: 'The agent turns free-text messages into structured orders, asks for missing details and confirms the price.',
        ar: 'يحوّل الوكيل الرسائل الحرة إلى طلبات منظّمة، ويسأل عن التفاصيل الناقصة، ويؤكد السعر.',
      },
      {
        en: 'Every order is filed to a single dashboard for the team.',
        ar: 'يُسجَّل كل طلب في لوحة تحكم موحّدة للفريق.',
      },
    ],
    highlights: [
      { en: 'Works 24/7', ar: 'يعمل على مدار الساعة' },
      { en: '3 channels, 1 inbox', ar: '3 قنوات في صندوق واحد' },
      { en: 'Unified dashboard', ar: 'لوحة تحكم موحّدة' },
    ],
    stack: ['Laravel', 'MySQL', 'Meta APIs', 'OpenAI'],
    cover: 'chat',
    images: [],
  },
  {
    id: 'dentalcore',
    name: 'DentalCore',
    status: 'live',
    context: root,
    industry: { en: 'Dental clinics', ar: 'عيادات أسنان' },
    title: {
      en: 'Run every branch of your dental clinic from one place',
      ar: 'أدِر كل فروع عيادة الأسنان من مكان واحد',
    },
    description: {
      en: 'Patients, appointments and staff across all branches in one system, with live numbers so the owner always knows how each branch is doing.',
      ar: 'المرضى والمواعيد والطاقم في كل الفروع ضمن نظام واحد، مع أرقام لحظية ليعرف صاحب العيادة وضع كل فرع أولاً بأول.',
    },
    points: [
      {
        en: 'Each branch runs its own day, while the owner sees all branches together.',
        ar: 'يدير كل فرع يومه باستقلالية، ويرى المالك الفروع كلها معاً.',
      },
      {
        en: 'Real-time analytics per branch and for the whole practice.',
        ar: 'تحليلات لحظية لكل فرع وللعيادة ككل.',
      },
      {
        en: 'Arabic, right-to-left interface throughout.',
        ar: 'واجهة عربية من اليمين إلى اليسار بالكامل.',
      },
    ],
    highlights: [
      { en: 'Multi-branch', ar: 'متعدد الفروع' },
      { en: 'Live reports', ar: 'تقارير لحظية' },
      { en: 'Fully Arabic', ar: 'عربي بالكامل' },
    ],
    stack: ['Laravel', 'MySQL', 'Vue.js', 'Inertia.js'],
    cover: 'chart',
    images: [],
  },
  {
    id: 'madrasacore',
    name: 'MadrasaCore',
    status: 'live',
    context: root,
    industry: { en: 'Schools', ar: 'مدارس' },
    title: {
      en: 'A school management system where everyone sees exactly what they need',
      ar: 'نظام إدارة مدارس يرى فيه كل شخص ما يخصّه بالضبط',
    },
    description: {
      en: 'Admins, teachers and staff each get their own view and permissions, with ready Excel and PDF reports in one click.',
      ar: 'لكلٍّ من الإدارة والمعلمين والموظفين صلاحياته وواجهته الخاصة، مع تقارير Excel وPDF جاهزة بنقرة واحدة.',
    },
    points: [
      {
        en: 'Role-based permissions: each role gets its own screens and only the data it should see.',
        ar: 'صلاحيات حسب الدور: لكل دور شاشاته، ولا يرى إلا البيانات المسموح له بها.',
      },
      {
        en: 'Excel and PDF reports in one click.',
        ar: 'تقارير Excel وPDF بنقرة واحدة.',
      },
      {
        en: 'Arabic, right-to-left interface throughout.',
        ar: 'واجهة عربية من اليمين إلى اليسار بالكامل.',
      },
    ],
    highlights: [
      { en: 'Role permissions', ar: 'صلاحيات حسب الدور' },
      { en: 'Excel & PDF reports', ar: 'تقارير Excel وPDF' },
      { en: 'Fully Arabic', ar: 'عربي بالكامل' },
    ],
    stack: ['Laravel', 'MySQL', 'Vue.js', 'Inertia.js'],
    cover: 'table',
    images: [],
  },
  {
    id: 'shams',
    name: 'Shams',
    status: 'live',
    context: muscat,
    industry: { en: 'Restaurants & butchers · Oman', ar: 'مطاعم وملاحم · عُمان' },
    title: {
      en: 'WhatsApp ordering for a butcher shop, two restaurants and a meat store',
      ar: 'طلبات عبر واتساب لملحمة ومطعمين ومتجر لحوم',
    },
    description: {
      en: 'Customers order on WhatsApp, every order goes automatically to the right branch, and the owner manages all four businesses from one admin panel.',
      ar: 'يطلب العملاء عبر واتساب، ويذهب كل طلب تلقائياً إلى الفرع الصحيح، ويدير المالك المحلات الأربعة من لوحة تحكم واحدة.',
    },
    points: [
      {
        en: 'Orders come in through the official Meta WhatsApp API.',
        ar: 'تصل الطلبات عبر واجهة واتساب الرسمية من Meta.',
      },
      {
        en: "Each order is routed to the right branch's workflow automatically.",
        ar: 'يُوجَّه كل طلب تلقائياً إلى مسار العمل في الفرع الصحيح.',
      },
      {
        en: 'One admin panel for all four businesses.',
        ar: 'لوحة إدارة مركزية للمحلات الأربعة.',
      },
    ],
    highlights: [
      { en: 'Official WhatsApp API', ar: 'واتساب رسمي' },
      { en: 'Smart branch routing', ar: 'توزيع ذكي على الفروع' },
      { en: '4 businesses, 1 panel', ar: '4 محلات في لوحة واحدة' },
    ],
    stack: ['Laravel', 'MySQL', 'Node.js', 'WhatsApp API'],
    cover: 'orders',
    images: [],
  },
  {
    id: 'gov',
    name: 'Government Services Platform',
    status: 'ready',
    context: muscat,
    industry: { en: 'Public services', ar: 'خدمات حكومية' },
    title: {
      en: 'Citizens send requests on WhatsApp — in any language',
      ar: 'يرسل المواطن طلبه عبر واتساب، بأي لغة',
    },
    description: {
      en: "Citizens submit requests on WhatsApp and government employees handle them from their own app, even when the two don't share a language.",
      ar: 'يقدّم المواطن طلبه عبر واتساب، ويتابعه الموظف من تطبيقه الخاص، حتى لو لم تجمعهما لغة مشتركة.',
    },
    points: [
      {
        en: 'Case assignment that sends each request to the right employee.',
        ar: 'توزيع للحالات يوصل كل طلب إلى الموظف المختص.',
      },
      {
        en: 'REST APIs that power the staff application.',
        ar: 'واجهات REST API يعمل عليها تطبيق الموظفين.',
      },
      {
        en: 'Real-time translation between citizen and employee with the OpenAI API.',
        ar: 'ترجمة لحظية بين المواطن والموظف باستخدام OpenAI API.',
      },
    ],
    highlights: [
      { en: 'Live AI translation', ar: 'ترجمة لحظية بالذكاء الاصطناعي' },
      { en: 'Case assignment', ar: 'توزيع الطلبات' },
      { en: 'Multilingual', ar: 'متعدد اللغات' },
    ],
    stack: ['Laravel', 'WhatsApp API', 'OpenAI API', 'REST API'],
    cover: 'translate',
    images: [],
  },
]

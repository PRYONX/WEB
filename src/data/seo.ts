export const SITE_URL = 'https://www.pryonx.in';
export const SITE_NAME = 'PRYONX';
export const DEFAULT_TITLE = 'PRYONX | Custom AI Solutions & AI Automation';
export const DEFAULT_DESCRIPTION =
  'PRYONX builds custom AI solutions, intelligent automation, AI-powered products, and AI voice agents. Founded by Er. Debadattaa Jena, CEO & Founder.';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
}

export const pageSeo: Record<string, PageSeo> = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: '/',
  },
  '/services': {
    title: 'AI Services | Automation, Custom AI, Voice Agents & Product Development - PRYONX',
    description:
      'Explore PRYONX services: AI automation, custom AI solutions, AI product development, and AI voice agents built around your business requirements.',
    path: '/services',
  },
  '/products': {
    title: 'PRYONX Products | AI Call Agent, YouDoc, Zero Cloud & Meeting Analyzer',
    description:
      'Explore PRYONX products: on-premises AI Call Agent, offline YouDoc document converter, Zero Cloud document extractor, and Meeting Analyzer Android app.',
    path: '/products',
  },
  '/products/ai-call-agent': {
    title: 'AI Call Agent | On-Premises Voice AI - PRYONX',
    description:
      'PRYONX AI Call Agent runs on your own server — on-premises voice AI for inbound and outbound calls. No cloud dependency, no external APIs.',
    path: '/products/ai-call-agent',
  },
  '/products/youdoc': {
    title: 'YouDoc | Offline PDF & Office Document Converter - PRYONX',
    description:
      'YouDoc converts PDF and Office documents entirely offline on your machine. Batch processing, no upload, no subscription — your files never leave your computer.',
    path: '/products/youdoc',
  },
  '/products/zero-cloud': {
    title: 'Zero Cloud | Offline Document Extractor - PRYONX',
    description:
      'Zero Cloud extracts, checks, and analyzes documents locally on Windows. Lite, Standard, and Pro tiers — zero cloud calls, zero data leakage.',
    path: '/products/zero-cloud',
  },
  '/products/meeting-analyzer': {
    title: 'Meeting Analyzer | Offline Meeting Notes for Android - PRYONX',
    description:
      'Meeting Analyzer records meetings on Android and generates notes with person-wise attribution — fully on-device, no cloud upload of your conversations.',
    path: '/products/meeting-analyzer',
  },
  '/solutions': {
    title: 'AI Solutions | Customer Support, Document Processing, Chatbots & More - PRYONX',
    description:
      'Production-ready AI solutions from PRYONX: AI customer support, document processing, sales automation, recommendation systems, chatbots, and voice agents.',
    path: '/solutions',
  },
  '/how-we-work': {
    title: 'How We Work | Discover, Analyze, Build & Deploy AI - PRYONX',
    description:
      'See how PRYONX delivers custom AI: a six-step process of Discover, Analyze, Design, Build, Deploy, and Improve focused on real business outcomes.',
    path: '/how-we-work',
  },
  '/about': {
    title: 'About PRYONX | Founded by Er. Debadattaa Jena, CEO & Founder',
    description:
      'PRYONX was founded by Er. Debadattaa Jena (Debdatta Jena), an AI & ML developer building custom AI solutions around business problems - not one-size-fits-all tools.',
    path: '/about',
  },
  '/team': {
    title: 'Meet the Team | Er. Debadattaa Jena, CEO & Founder - PRYONX',
    description:
      'Meet the people behind PRYONX. Founder Er. Debadattaa Jena is an AI & ML developer and Python full-stack engineer building practical, production-ready AI solutions.',
    path: '/team',
  },
  '/contact': {
    title: 'Contact PRYONX | Start Your AI Project',
    description:
      'Talk to PRYONX about your AI project. Reach us by email or phone and share your business problem - we will design the AI solution around it.',
    path: '/contact',
  },
  '/security': {
    title: 'Security | Your Data Stays on Your Machine - PRYONX',
    description:
      'How PRYONX products handle your data: offline and on-premises operation, local processing, and no external API calls for core features.',
    path: '/security',
  },
  '/terms': {
    title: 'Terms of Service | PRYONX',
    description: 'Terms governing PRYONX product licenses and service engagements.',
    path: '/terms',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | PRYONX',
    description:
      'How PRYONX handles your data: what we collect, why we collect it, and your rights under the DPDP Act 2023. Plain language, no fine print.',
    path: '/privacy-policy',
  },
};

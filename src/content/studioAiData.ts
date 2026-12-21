export function openStudioAi() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-studio-ai'));
  }
}

export interface CuratedQA {
  id: string;
  question: string;
  keywords: string[];
  badge: string;
  answer: string;
  keyPoints: string[];
  routeLink: string;
  routeLabel: string;
}

export const CURATED_KNOWLEDGE: CuratedQA[] = [
  {
    id: 'milestones',
    question: 'How does the 40% advance and Live Frontend Prototype work?',
    keywords: ['advance', 'prototype', 'milestone', 'payment', '40%', 'schedule', '30%', '40-30-30'],
    badge: 'Price & payment steps',
    answer:
      'Every custom engagement follows a transparent 3-milestone structure: 40% Kickoff Advance, 30% Mid-Build, and 30% Final Handover. Upon receiving the 40% advance, we design and host an interactive Live Frontend Prototype on a private staging link so you can test real browser UI, layouts, and click-through flows before backend engineering begins.',
    keyPoints: [
      'Interactive Live Frontend Prototype delivered early on private staging',
      'Backend wiring and database models only begin after your prototype sign-off',
      'The 40% advance is non-refundable once work begins as it funds dedicated custom UI engineering',
    ],
    routeLink: '/legal/terms',
    routeLabel: 'See payment terms',
  },
  {
    id: 'ownership',
    question: 'Who owns the source code and database after completion?',
    keywords: ['owner', 'ownership', 'ip', 'code', 'github', 'copyright', 'license', 'who owns', 'repository'],
    badge: 'Code ownership',
    answer:
      'You do — 100% unconditionally. Upon clearance of the final 30% milestone invoice, VOOO LABS transfers primary ownership of the private GitHub repository (with full commit history, build scripts, and Dockerfiles) and database schemas directly to your organization. There are zero ongoing licensing royalties, zero code rental fees, and zero vendor lock-in.',
    keyPoints: [
      'Complete private GitHub repository transfer to your company account',
      'Full copyright over all custom code, schemas, and design assets',
      'Freedom to host anywhere or have your in-house engineers extend the code in perpetuity',
    ],
    routeLink: '/legal/ip-ownership',
    routeLabel: 'Read Code Ownership Policy',
  },
  {
    id: 'billing',
    question: 'How are domain and cloud hosting costs billed?',
    keywords: ['domain', 'cloud', 'host', 'hosting', 'bill', 'billing', 'server', 'cost', 'aws', 'vercel', 'supabase'],
    badge: 'Domain & hosting',
    answer:
      'Domain names (Cloudflare, GoDaddy), cloud hosting (Vercel, AWS, Supabase), and official communication accounts (WhatsApp Cloud API, Google Cloud) are registered directly in your corporate name and payment method. Infrastructure costs are billed by providers at actual wholesale rates with zero middleman markup from VOOO LABS.',
    keyPoints: [
      'Accounts registered directly under your company email and card',
      'Zero markup or middleman fees added by VOOO LABS',
      'No hosting hostage situations — you retain root administrative control',
    ],
    routeLink: '/legal/ip-ownership',
    routeLabel: 'See domain & hosting terms',
  },
  {
    id: 'differences',
    question: 'What is the difference between a Website, Web App, and Custom Software?',
    keywords: ['difference', 'website', 'web app', 'software', 'pwa', 'app store', 'custom software', 'portal'],
    badge: 'Which service?',
    answer:
      'Websites are public-facing pages built to bring enquiries and SEO/GEO/AEO. Web Apps are interactive, browser-based portals (client dashboards, quotation builders, booking systems) that run on phones and laptops without App Store downloads or 30% commission cuts. Custom Business Software consists of internal tools that replace messy spreadsheets (ERP/CRM, inventory tracking, automated billing, and operations dashboards).',
    keyPoints: [
      'Business Websites: Brand authority, edge speed, Google SEO + GEO + AEO',
      'Web Apps: Interactive portals running in any browser with zero app-store download friction',
      'Custom Software: Internal tools only your team can open, with separate logins',
    ],
    routeLink: '/services',
    routeLabel: 'See all services',
  },
  {
    id: 'seo_geo_aeo',
    question: 'Do you do GEO and AEO along with Google SEO, Maps & Ads?',
    keywords: [
      'seo',
      'geo',
      'aeo',
      'generative',
      'answer engine',
      'google',
      'maps',
      'chatgpt',
      'perplexity',
      'claude',
      'gemini',
      'ai overviews',
      'ranking',
      'ads',
      'ai search',
      'visibility',
      'search',
    ],
    badge: 'Google & AI visibility',
    answer:
      'Yes — we engineer a complete four-channel discovery system: (1) Technical Google SEO with semantic hierarchy and pre-rendered HTML; (2) Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO) with clear page information so ChatGPT, Perplexity, Claude, and Google AI Overviews cite your business accurately; (3) Google Maps local authority with 1-tap WhatsApp reviews; and (4) Targeted Google Search Ads with direct WhatsApp source attribution.',
    keyPoints: [
      'Technical Google SEO + Core Web Vitals speed for high-intent search',
      'Clear answers AI tools can read and quote correctly',
      'Google Maps Local Pack & attributed Search Ads routing directly to WhatsApp',
    ],
    routeLink: '/seo-ai',
    routeLabel: 'See Google & AI services',
  },
  {
    id: 'revisions',
    question: 'How many frontend revision rounds are included?',
    keywords: ['revision', 'round', 'change', 'revisions', 'scope creep', 'edits', 'feedback'],
    badge: 'Changes & revisions',
    answer:
      'Following delivery of the Live Frontend Prototype on our private staging link, each project includes up to two (2) consolidated revision rounds for UI, typography, color palette, or copy refinements. Feedback must be shared in a unified punch-list. Structural layout reversals after prototype sign-off are billed separately as Change Requests at standard studio engineering rates.',
    keyPoints: [
      'Two (2) consolidated revision cycles on the interactive staging prototype',
      'Structured punch-lists keep engineering velocity fast and predictable',
      'Post-approval architectural reversals handled via transparent Change Requests',
    ],
    routeLink: '/legal/terms',
    routeLabel: 'See revision terms',
  },
  {
    id: 'why_vooo',
    question: 'Why is VOOO LABS more practical than traditional agencies?',
    keywords: ['agency', 'traditional', 'why vooo', 'benefit', 'compare', 'retainer', 'freelancer', 'advantage'],
    badge: 'Why VOOO LABS',
    answer:
      'Traditional agencies resell bloated WordPress templates, outsource work to junior subcontractors, charge monthly retainers just to keep your site online, and lock you into proprietary hosting. VOOO LABS: our team handles your project step by step, you receive clean TypeScript/React code with 100% IP ownership, a proper bill for every payment from our own billing software, and direct at-cost cloud hosting.',
    keyPoints: [
      'Company team process, proper bill from our own billing software',
      '100% custom TypeScript/React engineering (zero bloated page-builder plugins)',
      'Zero ongoing software rental fees — complete freedom and portability',
    ],
    routeLink: '/about',
    routeLabel: 'About VOOO LABS',
  },
  {
    id: 'start_project',
    question: 'How do I start a project with VOOO LABS?',
    keywords: ['start', 'contact', 'hire', 'vooo labs', 'inquire', 'quote', 'blueprint', 'estimate', 'pricing', 'timeline', 'warranty'],
    badge: 'Starting a project',
    answer:
      'Share your project goal on our Contact page or message VOOO LABS on WhatsApp. Time is decided after we see your project and shared clearly before work starts, backed by a 30-day post-launch bug-fix support window.',
    keyPoints: [
      'Share your goal, budget band, and brief on vooolabs.in/contact',
      'Our team reviews your project and shares clear price and time',
      'Clear written scope, fixed milestones, mutual NDA, and 30-day post-launch warranty',
    ],
    routeLink: '/contact',
    routeLabel: 'Start a project',
  },
];

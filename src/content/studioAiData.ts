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
    badge: 'Scope & Milestone Architecture',
    answer:
      'Every custom engagement follows a transparent 3-milestone structure: 40% Kickoff Advance, 30% Mid-Build, and 30% Final Handover. Upon receiving the 40% advance, we design and host an interactive Live Frontend Prototype on a private staging link so you can test real browser UI, layouts, and click-through flows before backend engineering begins.',
    keyPoints: [
      'Interactive Live Frontend Prototype delivered early on private staging',
      'Backend wiring and database models only begin after your prototype sign-off',
      'The 40% advance is non-refundable once work begins as it funds dedicated custom UI engineering',
    ],
    routeLink: '/legal/terms',
    routeLabel: 'View Scope & Milestone Terms',
  },
  {
    id: 'ownership',
    question: 'Who owns the source code and database after completion?',
    keywords: ['owner', 'ownership', 'ip', 'code', 'github', 'copyright', 'license', 'who owns', 'repository'],
    badge: '100% Client IP Guarantee',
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
    badge: 'Direct At-Cost Cloud Setup',
    answer:
      'Domain names (Cloudflare, GoDaddy), cloud hosting (Vercel, AWS, Supabase), and official communication accounts (WhatsApp Cloud API, Google Cloud) are registered directly in your corporate name and payment method. Infrastructure costs are billed by providers at actual wholesale rates with zero middleman markup from VOOO LABS.',
    keyPoints: [
      'Accounts registered directly under your company email and card',
      'Zero markup or middleman fees added by VOOO LABS',
      'No hosting hostage situations — you retain root administrative control',
    ],
    routeLink: '/legal/ip-ownership',
    routeLabel: 'Inspect Infrastructure Handover Terms',
  },
  {
    id: 'differences',
    question: 'What is the difference between a Website, Web App, and Custom Software?',
    keywords: ['difference', 'website', 'web app', 'software', 'pwa', 'app store', 'custom software', 'portal'],
    badge: 'System Selection Guide',
    answer:
      'Websites are public-facing conversion flagships built for high-speed visitor discovery and SEO/GEO/AEO. Web Apps are interactive, browser-based portals (client dashboards, quotation builders, booking systems) that run on phones and laptops without App Store downloads or 30% commission cuts. Custom Business Software consists of internal tools that replace messy spreadsheets (ERP/CRM, inventory tracking, automated billing, and operations dashboards).',
    keyPoints: [
      'Business Websites: Brand authority, edge speed, Google SEO + GEO + AEO',
      'Web Apps: Interactive portals running in any browser with zero app-store download friction',
      'Custom Software: Operational internal engines with PostgreSQL row-level security',
    ],
    routeLink: '/services',
    routeLabel: 'Explore All 4 Core Systems',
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
    badge: 'SEO · GEO · AEO Discovery Architecture',
    answer:
      'Yes — we engineer a complete four-channel discovery system: (1) Technical Google SEO with semantic hierarchy and pre-rendered HTML; (2) Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO) using JSON-LD @graph schemas, Speakable blocks, and llms.txt feeds so ChatGPT, Perplexity, Claude, and Google AI Overviews cite your business accurately; (3) Google Maps local authority with 1-tap WhatsApp reviews; and (4) Targeted Google Search Ads with direct WhatsApp source attribution.',
    keyPoints: [
      'Technical Google SEO + Core Web Vitals speed for high-intent search',
      'GEO + AEO architecture: JSON-LD entity graphs, FAQ schemas & llms.txt citations',
      'Google Maps Local Pack & attributed Search Ads routing directly to WhatsApp',
    ],
    routeLink: '/seo-ai',
    routeLabel: 'Explore SEO, GEO, AEO & Ads Capabilities',
  },
  {
    id: 'revisions',
    question: 'How many frontend revision rounds are included?',
    keywords: ['revision', 'round', 'change', 'revisions', 'scope creep', 'edits', 'feedback'],
    badge: 'Revision Protocols',
    answer:
      'Following delivery of the Live Frontend Prototype on our private staging link, each project includes up to two (2) consolidated revision rounds for UI, typography, color palette, or copy refinements. Feedback must be shared in a unified punch-list. Structural layout reversals after prototype sign-off are billed separately as Change Requests at standard studio engineering rates.',
    keyPoints: [
      'Two (2) consolidated revision cycles on the interactive staging prototype',
      'Structured punch-lists keep engineering velocity fast and predictable',
      'Post-approval architectural reversals handled via transparent Change Requests',
    ],
    routeLink: '/legal/terms',
    routeLabel: 'Review Scope Lock & Revision Policy',
  },
  {
    id: 'why_vooo',
    question: 'Why is VOOO LABS more practical than traditional agencies?',
    keywords: ['agency', 'traditional', 'why vooo', 'benefit', 'compare', 'retainer', 'freelancer', 'advantage'],
    badge: 'Studio vs Agency Comparison',
    answer:
      'Traditional agencies resell bloated WordPress templates, outsource work to junior subcontractors, charge monthly retainers just to keep your site online, and lock you into proprietary hosting. VOOO LABS operates as a founder-led architecture studio under Vrushabh Shinde: you collaborate directly with the engineer building your system, receive clean TypeScript/React code with 100% IP ownership, and pay direct at-cost cloud hosting.',
    keyPoints: [
      'Direct collaboration with Founder & Systems Architect Vrushabh Shinde',
      '100% custom TypeScript/React engineering (zero bloated page-builder plugins)',
      'Zero ongoing software rental fees — complete freedom and portability',
    ],
    routeLink: '/about',
    routeLabel: 'Read the Studio Manifesto',
  },
  {
    id: 'start_project',
    question: 'How do I start a project with Vrushabh?',
    keywords: ['start', 'contact', 'hire', 'vrushabh', 'inquire', 'quote', 'blueprint', 'estimate', 'pricing'],
    badge: 'Direct Kickoff Protocol',
    answer:
      'You can start by configuring your project details on our Contact page or messaging Vrushabh directly on WhatsApp. Every inquiry goes straight to the founder—we review your workflow and technical requirements first and respond with an honest architectural plan, realistic timeline, fixed-milestone quotation, and mutual NDA.',
    keyPoints: [
      'Share your service goal, budget band, and brief on vooolabs.in/contact',
      'Founder reviews your scope personally (English, Marathi, or Hindi)',
      'Receive a written blueprint, fixed milestone schedule, and mutual NDA before kickoff',
    ],
    routeLink: '/contact',
    routeLabel: 'Configure Project Blueprint',
  },
];

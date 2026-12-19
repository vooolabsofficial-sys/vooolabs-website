import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, Layers, Cpu, Search, ArrowRight } from 'lucide-react';
import LiquidButton from '../shared/LiquidButton';
import SolutionProductPreview from './SolutionProductPreview';
import { DuotoneCheckIcon, DuotoneProblemIcon, DuotoneSolutionIcon } from '../shared/StudioIcons';

const EASING = [0.16, 1, 0.3, 1] as const;

interface Pillar {
  title: string;
  description: string;
}

interface ChapterData {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  serviceParam: string;
  serviceState: string;
  route: string;
  icon: React.ElementType;
  accent: string;
  bottleneck: string;
  solution: string;
  pillars: Pillar[];
  facts: string[];
  adoptionExamples: Record<string, string>;
}

const INDUSTRIES = [
  { id: 'manufacturing', label: 'Manufacturing & Trade' },
  { id: 'healthcare', label: 'Clinics & Healthcare' },
  { id: 'education', label: 'Institutes & Education' },
  { id: 'realestate', label: 'Real Estate & Retail' },
  { id: 'b2b', label: 'B2B Services' },
] as const;

const CHAPTERS: ChapterData[] = [
  {
    id: 'websites',
    index: '01',
    title: 'Business Websites',
    subtitle: 'Turn visitors into direct inquiries',
    serviceParam: 'websites',
    serviceState: 'Business Websites',
    route: '/services/websites',
    facts: ['Ready in time per project', '100% code is yours', '30-day bug-fix warranty'],
    icon: Laptop,
    accent: '#4285F4',
    bottleneck:
      'Template websites are slow on mobile and hide the important details. Visitors leave in seconds, without calling you.',
    solution:
      'We build a fast, clear website that makes people trust you quickly — and sends enquiries straight to your WhatsApp and phone.',
    pillars: [
      {
        title: 'Clear in 5 seconds',
        description: 'Any visitor understands what you do and why to trust you, within seconds.',
      },
      {
        title: 'Fast on mobile',
        description: 'Built from scratch, so it opens fast on any phone and enquiry is one tap.',
      },
      {
        title: 'Domain, security, hosting — done',
        description: 'Domain, SSL security and hosting — we set up everything for you.',
      },
      {
        title: '100% code is yours',
        description: 'You get the full code in your own account. No lock-in, ever.',
      },
    ],
    adoptionExamples: {
      manufacturing:
        'A factory shows its machines and certificates, and bulk quotation requests come straight to the sales team.',
      healthcare:
        'A clinic shows doctor details and treatments, and patients book on WhatsApp in one tap.',
      education:
        'An institute shows courses and fees clearly, so parents enquire instead of just visiting.',
      realestate:
        'A builder shows floor plans and location, and site-visit bookings come with the map attached.',
      b2b:
        'A service company shows real work and results, so serious clients send proper enquiries.',
    },
  },
  {
    id: 'web-apps',
    index: '02',
    title: 'Custom Web Apps & Portals',
    subtitle: 'Self-service logins & live tracking',
    serviceParam: 'web-apps',
    serviceState: 'Custom Web Apps & Portals',
    route: '/services/web-apps',
    facts: ['Time decided per project', '100% code is yours', '30-day bug-fix warranty'],
    icon: Layers,
    accent: '#5B5BD6',
    bottleneck:
      'Your team spends hours daily answering the same calls — "What is my status?", "Please send the bill again."',
    solution:
      'We build a simple login page for your customers and staff — bookings, status and documents, all updated live in one place.',
    pillars: [
      {
        title: 'Separate logins',
        description: 'Your team sees everything. Each customer sees only their own work.',
      },
      {
        title: 'Customers check themselves',
        description: 'Live status and documents, so the repeat phone calls stop.',
      },
      {
        title: 'Safe and always on',
        description: 'Works smoothly as your customers and daily work grow.',
      },
      {
        title: 'Automatic updates',
        description: 'WhatsApp and email updates go automatically when something changes.',
      },
    ],
    adoptionExamples: {
      manufacturing:
        'Dealers and distributors log in to place bulk reorders, track dispatch timelines, and download stamped shipment bills.',
      healthcare:
        'Patients access prescription histories, view lab test results securely, and reschedule upcoming appointments online.',
      education:
        'Students and parents access live attendance records, semester grade reports, and submit assignment files in one portal.',
      realestate:
        'Property buyers track stage-wise construction milestones, view verified payment receipts, and submit snagging lists directly.',
      b2b:
        'Retainer clients review weekly deliverables, submit design feedback, and download monthly service activity logs securely.',
    },
  },
  {
    id: 'software',
    index: '03',
    title: 'Custom Business Software',
    subtitle: 'Unified operations & GST billing',
    serviceParam: 'software',
    serviceState: 'Custom Business Software',
    route: '/services/business-software',
    facts: ['Time decided per project', '100% code is yours', '30-day bug-fix warranty'],
    icon: Cpu,
    accent: '#7C3AED',
    bottleneck:
      'Excel starts failing: stock does not match, GST bills are late, follow-ups are forgotten, and you cannot see what is happening.',
    solution:
      'We build software around how your business actually works — customers, orders, stock and GST billing in one place.',
    pillars: [
      {
        title: 'Made for your way of working',
        description: 'Shaped around your staff, your branches and your approvals.',
      },
      {
        title: 'GST billing without errors',
        description: 'Correct bills, order records and payment tracking — no spreadsheet mistakes.',
      },
      {
        title: 'See everything, from anywhere',
        description: 'Daily sales, pending orders and team work — live on your phone.',
      },
      {
        title: '100% code is yours',
        description: 'The software and its code belong to your company, fully.',
      },
    ],
    adoptionExamples: {
      manufacturing:
        'Track raw material inventory across warehouses, generate multi-tier GST delivery challans, and automate vendor payables.',
      healthcare:
        'Manage patient OPD queues, reconcile multi-doctor commission payouts, and issue computerized GST medicine bills.',
      education:
        'Automate multi-installment student fee collection, track hostel bed occupancy, and reconcile monthly staff payroll.',
      realestate:
        'Track property unit inventory and channel-partner brokerage payouts, or run multi-store POS stock and GST billing live.',
      b2b:
        'Log billable engineer hours against project milestones, generate recurring tax invoices, and reconcile outstanding client ledgers.',
    },
  },
  {
    id: 'ai-growth',
    index: '04',
    title: 'Google SEO, GEO, AEO & Ads',
    subtitle: 'SEO, ChatGPT (GEO/AEO) & Google Maps',
    serviceParam: 'seo-ai',
    serviceState: 'Google SEO, GEO, AEO & Ads',
    route: '/seo-ai',
    facts: ['Google + Maps + AI', 'Monthly report', 'No fake ranking promises'],
    icon: Search,
    accent: '#F97316',
    bottleneck:
      'Customers now ask Google, Google Maps and ChatGPT who to choose. If you do not show up there, they choose your competitor.',
    solution:
      'We make your business show up on Google, Maps and AI answers — and run focused ads for people ready to buy.',
    pillars: [
      {
        title: 'Found on Google and AI',
        description: 'Your website is set up so Google and ChatGPT can read it and recommend you.',
      },
      {
        title: 'Found near you',
        description: 'A proper Google Maps presence where nearby customers look first.',
      },
      {
        title: 'Ads for ready buyers',
        description: 'Ads shown only to people actively searching for your service.',
      },
      {
        title: 'Pages that bring calls',
        description: 'Fast, simple pages that turn clicks into calls and WhatsApp enquiries.',
      },
    ],
    adoptionExamples: {
      manufacturing:
        'Rank as the verified OEM manufacturer in ChatGPT, Perplexity, and Google AI Overviews for high-value industrial procurement.',
      healthcare:
        'Establish top-tier Google Maps local pack presence and AI search citations for trusted medical specialists in your city.',
      education:
        'Capture admission-intent searches on Google and AI Overviews right during annual board exam result and enrollment cycles.',
      realestate:
        'Target high-intent home buyers and investors searching for premium residential and commercial spaces in your target micro-market.',
      b2b:
        'Position your consultancy as the verified authority when corporate founders search AI platforms via GEO & AEO for niche engineering partners.',
    },
  },
];

export default function Slide3_SolutionExplorer() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(() => {
    const sol = new URLSearchParams(window.location.search).get('sol');
    const i = CHAPTERS.findIndex((c) => c.id === sol);
    return i >= 0 ? i : 0;
  });
  const [activeIndustry, setActiveIndustry] = useState<string>('manufacturing');

  const activeChapter = CHAPTERS[activeChapterIndex];

  return (
    <section 
      className="bg-white py-20 sm:py-24 px-6 border-b border-slate-200/80 relative"
      aria-label="Capabilities and Real-World Fit"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* SECTION HEADER (LEFT-ALIGNED INSIDE max-w-6xl mx-auto px-6) */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="text-left mb-14 sm:mb-16"
        >
          <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
            WHAT WE BUILD FOR YOU
          </span>
          <h2 id="core-solutions" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Four services. One goal: more customers, less manual work.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mt-3 font-normal leading-relaxed">
            Slow website, forgotten follow-ups, Excel chaos, or not found on Google — pick your problem above, and see exactly what we build to fix it.
          </p>
        </motion.div>

        {/* SERVICE TABS — pick a service, watch it work on the right */}
        <div className="mb-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4" role="tablist" aria-label="Our four services">
          {CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeChapterIndex;
            const ChapterIcon = chapter.icon;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveChapterIndex(idx)}
                className={`relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isActive ? 'border-transparent text-white shadow-[0_18px_36px_-16px_rgba(10,15,30,0.45)]' : 'border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:text-slate-950'
                }`}
                style={isActive ? { backgroundColor: chapter.accent } : undefined}
              >
                <span className="flex items-center justify-between">
                  <ChapterIcon size={20} style={isActive ? undefined : { color: chapter.accent }} />
                  <span className={`font-mono text-xs font-extrabold ${isActive ? 'text-white/80' : 'text-slate-300'}`}>{chapter.index}</span>
                </span>
                <span className="mt-2.5 block text-sm font-extrabold leading-snug sm:text-base">{chapter.title}</span>
                <span className={`mt-0.5 block text-[11px] font-semibold leading-snug ${isActive ? 'text-white/85' : 'text-slate-400'}`}>{chapter.subtitle}</span>
                {isActive && (
                  <motion.span layoutId="service-tab-glow" className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/20 blur-xl" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASING }}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* LEFT — plain-English explanation */}
            <div className="lg:col-span-5">
              <div className="space-y-4">
                <div className="border-l-2 border-slate-300 py-0.5 pl-4">
                  <div className="mb-1 flex items-center gap-2">
                    <DuotoneProblemIcon size={15} />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">The problem today</span>
                  </div>
                  <p className="text-base leading-relaxed text-slate-700">{activeChapter.bottleneck}</p>
                </div>
                <div className="border-l-2 py-0.5 pl-4" style={{ borderColor: activeChapter.accent }}>
                  <div className="mb-1 flex items-center gap-2">
                    <DuotoneSolutionIcon size={15} accentColor={activeChapter.accent} />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: activeChapter.accent }}>What we build for you</span>
                  </div>
                  <p className="text-base font-medium leading-relaxed text-slate-900">{activeChapter.solution}</p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {activeChapter.pillars.map((pillar) => (
                  <div key={pillar.title} className="flex items-start gap-3">
                    <DuotoneCheckIcon size={20} accentColor={activeChapter.accent} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="mb-1 text-sm font-bold leading-snug text-slate-900 sm:text-base">{pillar.title}</p>
                      <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {activeChapter.facts.map((f) => (
                  <span key={f} className="rounded-full px-3 py-1.5 text-xs font-extrabold" style={{ backgroundColor: `${activeChapter.accent}16`, color: activeChapter.accent }}>
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <LiquidButton to={`/contact?service=${activeChapter.serviceParam}`} state={{ selectedService: activeChapter.serviceState }} variant="primary" rounded="pill" size="md" magnetic={true}>
                  <span>Ask price &amp; time</span>
                  <ArrowRight size={16} />
                </LiquidButton>
                <LiquidButton to={activeChapter.route} variant="secondary" rounded="pill" size="md" magnetic={true}>
                  <span>See this service</span>
                </LiquidButton>
              </div>
            </div>

            {/* RIGHT — the service, alive: step through how it actually works */}
            <div className="lg:col-span-7">
              <SolutionProductPreview
                chapterId={activeChapter.id}
                accent={activeChapter.accent}
                industryLabel={INDUSTRIES.find((i) => i.id === activeIndustry)?.label ?? 'Your Business'}
              />
              <div className="mt-5 rounded-[18px] border border-slate-200/80 bg-[#F8F9FC] p-4 sm:p-5">
                <span className="mb-3 block font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  How businesses like yours use this
                </span>
                <div className="mb-3.5 flex flex-wrap gap-2">
                  {INDUSTRIES.map((ind) => {
                    const isSelected = activeIndustry === ind.id;
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => setActiveIndustry(ind.id)}
                        className={`inline-flex min-h-[40px] items-center justify-center rounded-[12px] px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                          isSelected ? 'bg-slate-900 text-white shadow-xs' : 'border border-slate-200/80 bg-white text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {ind.label}
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${activeChapter.id}-${activeIndustry}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASING }}
                    className="text-sm font-medium leading-relaxed text-slate-800"
                  >
                    <span className="font-bold" style={{ color: activeChapter.accent }}>
                      {INDUSTRIES.find((i) => i.id === activeIndustry)?.label}:{' '}
                    </span>
                    {activeChapter.adoptionExamples[activeIndustry]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

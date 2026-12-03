import React from 'react';
import { Link } from 'react-router-dom';
import { Laptop, Layers, Cpu, Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const EASING = [0.22, 1, 0.36, 1] as const;

interface ServiceSystemItem {
  id: string;
  index: string;
  title: string;
  href: string;
  icon: React.ElementType;
  accent: string;
  summary: string;
  capabilities: string[];
}

const SYSTEMS: ServiceSystemItem[] = [
  {
    id: 'websites',
    index: '01',
    title: 'Business Websites',
    href: '/services/websites',
    icon: Laptop,
    accent: '#4285F4',
    summary:
      'Custom, fast-loading business websites with built-in Google SEO, GEO & AEO search readiness, direct WhatsApp lead tracking, and full domain/DNS/hosting setup (typically 2–3 weeks).',
    capabilities: [
      'Custom Web Architecture',
      'Built-In SEO, GEO & AEO',
      'Domain, DNS & 24/7 Cloud Setup',
    ],
  },
  {
    id: 'web-apps',
    index: '02',
    title: 'Custom Web Apps & Portals',
    href: '/services/web-apps',
    icon: Layers,
    accent: '#7C3AED',
    summary:
      'Dedicated client, student, and team login portals with self-service bookings, live status tracking, and unified administrative control (typically 4–6 weeks).',
    capabilities: [
      'Role-Based Secure Logins',
      'Self-Service Bookings & Tracking',
      'Automated WhatsApp & Email Updates',
    ],
  },
  {
    id: 'business-software',
    index: '03',
    title: 'Custom Business Software',
    href: '/services/business-software',
    icon: Cpu,
    accent: '#10B981',
    summary:
      'Tailored internal operations, order, inventory, and multi-branch workflow software shaped strictly around how your team actually works (typically 6–10 weeks).',
    capabilities: [
      'Workflow-Exact Engineering',
      'Multi-Branch Owner Command',
      'Full IP & GitHub Handover',
    ],
  },
  {
    id: 'google-presence',
    index: '04',
    title: 'Google SEO, GEO, AEO & Ads',
    href: '/seo-ai',
    icon: Search,
    accent: '#F97316',
    summary:
      'Get found and cited where modern buyers search—across Technical Google SEO, Generative & Answer Engines (GEO/AEO like ChatGPT, Perplexity & Google AI), Google Maps, and Search Ads.',
    capabilities: [
      'Technical Google SEO & Maps',
      'ChatGPT & AI (GEO & AEO)',
      'Targeted Search & AI Ads',
    ],
  },
];

export default function ServicesDirectory() {
  return (
    <section 
      className="bg-white pb-20 text-left"
      aria-label="Core Engineering Disciplines Directory"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* HAIRLINE-ALIGNED DIRECTORY ROWS (ZERO BOX CARDS) */}
        <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
          {SYSTEMS.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASING }}
              >
                <Link
                  to={item.href}
                  id={item.id}
                  className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center group transition-colors hover:bg-slate-50/70 -mx-4 px-4 sm:mx-0 sm:px-0"
                  aria-label={`Inspect ${item.index} ${item.title}`}
                >
                  {/* LEFT (lg:col-span-4): INDEX TAG + PURE ICON + BOLD SYSTEM TITLE */}
                  <div className="lg:col-span-4 flex items-center gap-3.5 min-w-0">
                    <span className="font-mono text-xs sm:text-sm font-bold text-blue-600 shrink-0 w-6 sm:w-7">
                      {item.index}
                    </span>

                    <IconComp 
                      size={20} 
                      className="shrink-0 transition-transform duration-200 group-hover:scale-110" 
                      style={{ color: item.accent }} 
                    />

                    <h2 className="text-lg sm:text-xl font-bold text-slate-950 group-hover:text-blue-600 transition-colors leading-snug">
                      {item.title}
                    </h2>
                  </div>

                  {/* MIDDLE (lg:col-span-6): CONCISE DESCRIPTION & INLINE CAPABILITIES */}
                  <div className="lg:col-span-6 min-w-0">
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      {item.summary}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600 font-mono">
                      {item.capabilities.map((cap, cIdx) => (
                        <span key={cIdx} className="inline-flex items-center gap-2">
                          {cIdx > 0 && <span className="text-slate-400 font-sans" aria-hidden="true">·</span>}
                          <span>{cap}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT (lg:col-span-2): EXPLORE LINK CUE WITH FLUID GLIDE */}
                  <div className="lg:col-span-2 lg:text-right flex items-center lg:justify-end pt-2 lg:pt-0">
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 inline-flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-1">
                      <span>Explore</span>
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

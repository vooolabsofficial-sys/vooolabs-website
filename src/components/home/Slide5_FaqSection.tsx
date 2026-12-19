import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Minus } from 'lucide-react';
import FaqAccordionList, { type FaqAccordionItem } from '../shared/FaqAccordionList';

const EASING = [0.22, 1, 0.36, 1] as const;

const COMPARISON_ROWS = [
  {
    factor: 'Page Speed',
    voooLabs: 'Fast React & pre-rendered static HTML built for instant mobile loading.',
    generic: 'Heavy WordPress themes and plugins that slow down mobile browsers.',
  },
  {
    factor: 'Code & Domain Ownership',
    voooLabs: '100% source code, GitHub repo, and domain transferred to your name.',
    generic: 'Often locked inside agency hosting accounts or proprietary builders.',
  },
  {
    factor: 'SEO & AI Visibility (GEO/AEO)',
    voooLabs: 'Structured JSON-LD schema, llms.txt, and clean headings baked in.',
    generic: 'Basic meta tags added late with weak AI and local search structure.',
  },
  {
    factor: 'Scalability',
    voooLabs: 'Grows cleanly from a marketing site into custom web apps and portals.',
    generic: 'Requires expensive rebuilds once plugin limits or traffic caps are hit.',
  },
  {
    factor: 'Ongoing Lock-in',
    voooLabs: 'Zero recurring platform rent—direct cloud billing in your own account.',
    generic: 'Monthly agency retainers or per-seat SaaS fees just to stay online.',
  },
];

const HOME_FAQS: FaqAccordionItem[] = [
  {
    id: 'faq-services',
    question: 'What services does VOOO LABS offer?',
    answer:
      'VOOO LABS builds custom business websites, browser-based web apps and client portals, and internal operations software such as ERP, CRM, and inventory systems. We also engineer Technical Google SEO, GEO, AEO, Google Maps, and Search Ads.',
  },
  {
    id: 'faq-custom-vs-template',
    question: 'What is the difference between a custom website and a template site?',
    answer:
      'Template sites rely on bloated WordPress or page-builder plugins that slow down load times and lock you into recurring themes. A custom website is engineered from scratch in clean React and TypeScript for instant speed, higher search rankings, and full ownership.',
  },
  {
    id: 'faq-seo-geo-aeo',
    question: 'How does VOOO LABS handle Google SEO, GEO, and AEO?',
    answer:
      'We structure every page with pre-rendered static HTML, clean semantic headings, and Schema.org JSON-LD so Google, ChatGPT, and Perplexity can read and cite your business accurately. This pairs technical search rankings with direct AI answer visibility.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does it take to build a custom website or web app?',
    answer:
      'Custom business websites typically launch in 2 to 3 weeks, while browser web apps and portals take 4 to 6 weeks. Larger internal business software systems ship in 6 to 10 weeks with a 30-day post-launch bug-fix warranty.',
  },
  {
    id: 'faq-ownership',
    question: 'Who owns the code, domain, and website after handover?',
    answer:
      'You own 100% of the source code, domain, hosting accounts, and intellectual property upon final milestone settlement. We transfer the private GitHub repository directly to your organization with zero vendor lock-in.',
  },
];

export default function Slide5_FaqSection() {
  return (
    <section
      aria-labelledby="homepage-faq"
      className="bg-white border-t border-slate-200/80 py-20 sm:py-24 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* MATCHED STUDIO TOP HAIRLINE GRADIENT */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.85, ease: EASING }}
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 origin-left z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* PART 1: AEO / FEATURED SNIPPET COMPARISON TABLE */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="mb-20 sm:mb-24"
        >
          <div className="text-left sm:text-center mb-10 sm:mb-12">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
              SIDE-BY-SIDE COMPARISON
            </span>
            <h2
              id="custom-vs-template"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight"
            >
              VOOO LABS Custom Build <br className="hidden sm:inline" />
              <span className="text-blue-600">vs. Generic Templates.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            {/* GENERIC TEMPLATES — muted, flat */}
            <div className="order-2 rounded-3xl border border-dashed border-slate-300 bg-[#F8F9FC] p-5 text-left sm:p-7 md:order-1">
              <h3 className="text-base font-extrabold text-slate-500 sm:text-lg">Generic Templates / Agency Lock-in</h3>
              <p className="mt-1 text-xs font-medium text-slate-400">What usually happens with a template build</p>
              <ul className="mt-5 divide-y divide-slate-200/80">
                {COMPARISON_ROWS.map((row, i) => (
                  <motion.li
                    key={row.factor}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: i * 0.07, ease: EASING }}
                    className="flex items-start gap-2.5 py-3"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-slate-400" aria-hidden="true">
                      <Minus size={12} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-relaxed text-slate-500">
                      <strong className="font-semibold text-slate-600">{row.factor}: </strong>{row.generic}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* VOOO LABS — raised, brand colour */}
            <div className="relative order-1 overflow-hidden rounded-3xl bg-[#0A0F1E] p-5 text-left shadow-[0_28px_60px_-28px_rgba(10,15,30,0.65)] sm:p-7 md:order-2">
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#7C3AED]/30 blur-3xl" aria-hidden="true" />
              <h3 className="relative text-base font-extrabold text-white sm:text-lg">VOOO LABS Custom Build</h3>
              <p className="relative mt-1 text-xs font-medium text-slate-400">Zero templates · Zero lock-in · 100% yours</p>
              <ul className="relative mt-5 divide-y divide-white/10">
                {COMPARISON_ROWS.map((row, i) => (
                  <motion.li
                    key={row.factor}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: i * 0.07, ease: EASING }}
                    className="flex items-start gap-2.5 py-3"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400" aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-relaxed text-slate-200">
                      <strong className="font-semibold text-white">{row.factor}: </strong>{row.voooLabs}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* PART 2: 2-COLUMN STICKY EDITORIAL HOMEPAGE FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 text-left">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2
              id="homepage-faq"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-4"
            >
              Clear Answers <br className="hidden sm:inline" />
              Before You Start.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Direct answers on what we build, how custom code compares to templates, timelines, and full GitHub &amp; domain ownership.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>Ask a Specific Question</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordionList items={HOME_FAQS} accent="blue" defaultOpenIndex={0} />
          </div>
        </div>
      </div>
    </section>
  );
}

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

          <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-xs">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/90">
                  <th
                    scope="col"
                    className="py-4 px-5 sm:px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 bg-[#F8F9FC] w-[22%]"
                  >
                    Factor
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 sm:px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700 bg-blue-50/50 border-x border-blue-100/80 w-[41%]"
                  >
                    VOOO LABS Custom Build
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 sm:px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 bg-[#F8F9FC] w-[37%]"
                  >
                    Generic Templates / Agency Lock-in
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor} className="group transition-colors hover:bg-slate-50/40">
                    <th
                      scope="row"
                      className="py-4 sm:py-5 px-5 sm:px-6 font-semibold text-slate-950 align-top bg-white"
                    >
                      {row.factor}
                    </th>
                    <td className="py-4 sm:py-5 px-5 sm:px-6 text-slate-700 leading-relaxed align-top bg-blue-50/25 border-x border-blue-100/60">
                      <div className="flex items-start gap-2.5">
                        <span
                          className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        <span>{row.voooLabs}</span>
                      </div>
                    </td>
                    <td className="py-4 sm:py-5 px-5 sm:px-6 text-slate-500 leading-relaxed align-top">
                      <div className="flex items-start gap-2.5">
                        <span
                          className="w-5 h-5 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          <Minus size={12} strokeWidth={2.5} />
                        </span>
                        <span>{row.generic}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

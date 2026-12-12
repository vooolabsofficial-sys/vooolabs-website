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

const HOME_FAQS = [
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
      className="bg-slate-50/70 border-t border-slate-200/80 py-16 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto">
        {/* AEO / FEATURED SNIPPET COMPARISON TABLE */}
        <div className="mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 mb-2">
              Side-by-Side Comparison
            </p>
            <h2
              id="custom-vs-template"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
            >
              VoooLabs Custom Build vs. Generic Templates
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90">
                  <th scope="col" className="py-3.5 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Factor
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-blue-700">
                    VoooLabs Custom Build
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Generic Templates / Agency Lock-in
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor} className="hover:bg-slate-50/50 transition-colors">
                    <th scope="row" className="py-4 px-4 sm:px-6 font-semibold text-slate-900 align-top whitespace-nowrap">
                      {row.factor}
                    </th>
                    <td className="py-4 px-4 sm:px-6 text-slate-700 leading-relaxed align-top">
                      {row.voooLabs}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-slate-500 leading-relaxed align-top">
                      {row.generic}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* HOMEPAGE FAQ */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 mb-2">
            Frequently Asked Questions
          </p>
          <h2
            id="homepage-faq"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900"
          >
            Clear Answers Before You Start
          </h2>
        </div>

        <div className="space-y-4">
          {HOME_FAQS.map((faq) => (
            <article
              key={faq.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs"
            >
              <h3
                id={faq.id}
                className="text-base sm:text-lg font-semibold text-slate-900 mb-2"
              >
                {faq.question}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

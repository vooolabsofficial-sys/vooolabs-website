import serviceFaqs from '../../content/serviceFaqs.json';
import FaqAccordionList from '../shared/FaqAccordionList';

type ServiceFaqRoute = keyof typeof serviceFaqs;

interface ServiceMiniFaqProps {
  routePath: ServiceFaqRoute;
  headingId?: string;
  accent?: 'blue' | 'purple';
}

export default function ServiceMiniFaq({
  routePath,
  headingId = 'service-faq',
  accent = 'blue',
}: ServiceMiniFaqProps) {
  const items = serviceFaqs[routePath];
  if (!items || items.length === 0) return null;

  const accentTextClass = accent === 'purple' ? 'text-purple-600' : 'text-blue-600';

  return (
    <section
      aria-labelledby={headingId}
      className="bg-white border-t border-slate-200/80 py-16 sm:py-20 px-6 text-left"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <span className={`font-mono text-xs font-bold ${accentTextClass} uppercase tracking-widest block mb-2.5`}>
            COMMON QUESTIONS
          </span>
          <h2
            id={headingId}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-tight mb-3"
          >
            Key Answers About This Service
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Clear answers on architecture, launch timelines, and ownership before you scope your project.
          </p>
        </div>

        <div className="lg:col-span-7">
          <FaqAccordionList items={items} accent={accent} defaultOpenIndex={0} />
        </div>
      </div>
    </section>
  );
}

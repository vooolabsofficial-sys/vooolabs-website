import serviceFaqs from '../../content/serviceFaqs.json';

type ServiceFaqRoute = keyof typeof serviceFaqs;

interface ServiceMiniFaqProps {
  routePath: ServiceFaqRoute;
  headingId?: string;
}

export default function ServiceMiniFaq({
  routePath,
  headingId = 'service-faq',
}: ServiceMiniFaqProps) {
  const items = serviceFaqs[routePath];
  if (!items || items.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="bg-slate-50/70 border-t border-slate-200/80 py-14 sm:py-16 px-6 text-left"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
            COMMON QUESTIONS
          </span>
          <h2
            id={headingId}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950"
          >
            Key Answers About This Service
          </h2>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs"
            >
              <h3
                id={item.id}
                className="text-base sm:text-lg font-bold text-slate-950 mb-2"
              >
                {item.question}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

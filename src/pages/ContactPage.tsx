import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ContactHero from '../components/contact/ContactHero';
import ContactFlow from '../components/contact/ContactFlow';
import serviceFaqs from '../content/serviceFaqs.json';

const FAQS = serviceFaqs['/contact'];
const FAQ_COLORS = ['#4285F4', '#5B5BD6', '#7C3AED', '#F97316'];

export default function ContactPage() {
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap relative min-h-screen overflow-x-clip bg-white pb-24 pt-32 text-slate-900 sm:pt-40">
      <div
        className="absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/3 top-0 z-0 h-[650px] w-[650px] rounded-full bg-blue-500/[0.03] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <ContactHero />
        <ContactFlow />

        <section className="mt-16 border-t border-slate-200/80 pt-12" aria-label="Frequently asked questions">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Before you message</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Small questions. Straight answers.
          </h2>
          <div className="mt-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = open === idx;
              return (
                <div key={item.id}
                  className={`rounded-3xl border-2 transition-all ${isOpen ? 'bg-white shadow-md' : 'border-slate-200 bg-[#F8F9FC] hover:bg-white'}`}
                  style={isOpen ? { borderColor: FAQ_COLORS[idx % 4] } : undefined}>
                  <button type="button" onClick={() => setOpen(isOpen ? null : idx)} aria-expanded={isOpen}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 p-5 text-left">
                    <span className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black text-white"
                        style={{ background: FAQ_COLORS[idx % 4] }}>{idx + 1}</span>
                      <span className="text-base font-extrabold text-slate-950 sm:text-lg">{item.question}</span>
                    </span>
                    <ChevronDown size={18} className={`shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 pl-[60px] text-base leading-relaxed text-slate-600">{item.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center text-sm font-semibold text-slate-500">
            Online studio · Serving Maharashtra · Udyam Registered MSME · Started 2025, team of two
          </p>
        </section>
      </div>
    </div>
  );
}

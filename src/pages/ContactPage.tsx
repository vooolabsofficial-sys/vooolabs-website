import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ContactHero from '../components/contact/ContactHero';
import ContactFlow from '../components/contact/ContactFlow';
import serviceFaqs from '../content/serviceFaqs.json';

const FAQS = serviceFaqs['/contact'];
const FAQ_COLORS = ['#4285F4', '#5B5BD6', '#7C3AED', '#F97316'];
const EASE = [0.22, 1, 0.36, 1] as const;

export type ContactProblemId = 'website' | 'excel' | 'google' | 'portal';

export default function ContactPage() {
  const reduce = useReducedMotion();
  const [problemId, setProblemId] = useState<ContactProblemId>('website');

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
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[650px]"
        style={{ background: 'radial-gradient(560px circle at 50% 0%, rgba(66,133,244,0.07), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <ContactHero problemId={problemId} onProblemChange={setProblemId} />
        <ContactFlow problemId={problemId} onProblemChange={setProblemId} />

        {/* FAQ — sagle uttar scroll var prakat, click/accordion nako.
            Shabda serviceFaqs.json madhunach (schema shi tasach). */}
        <section className="mt-16 border-t border-slate-200/80 pt-12" aria-label="Frequently asked questions">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Before you message</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Small questions. Straight answers.
          </h2>
          <div className="mt-7 space-y-4">
            {FAQS.map((item, idx) => (
              <motion.div key={item.id}
                initial={reduce ? false : { opacity: 0, y: 28, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: EASE }}
                className="rounded-3xl border-2 bg-white p-5 shadow-[0_24px_45px_-32px_rgba(10,15,30,0.55)] sm:p-6"
                style={{ borderColor: `${FAQ_COLORS[idx % 4]}55` }}>
                <h3 className="flex items-center gap-3 text-base font-extrabold text-slate-950 sm:text-lg">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black text-white shadow-md"
                    style={{ background: FAQ_COLORS[idx % 4] }}>{idx + 1}</span>
                  {item.question}
                </h3>
                <p className="mt-2.5 pl-11 text-base leading-relaxed text-slate-600">{item.answer}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm font-semibold text-slate-500">
            Online studio · Serving Maharashtra · Udyam Registered MSME · Started 2025
          </p>
        </section>
      </div>
    </div>
  );
}

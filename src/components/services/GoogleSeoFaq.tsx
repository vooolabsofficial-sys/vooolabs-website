import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronUp, TrendingUp } from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const META = [
  { color: '#F97316', soft: '#FFF1E4', ticks: ['Proper work, no shortcuts', 'Real movement in report', 'No “#1 tomorrow” promise'] },
  { color: '#4285F4', soft: '#E8F0FE', ticks: ['Maps starts in days', 'SEO climbs in weeks', 'Monthly movement report'] },
  { color: '#7C3AED', soft: '#F1EAFE', ticks: ['Free honest check first', 'New website, time per project', 'SEO setup included'] },
  { color: '#5B5BD6', soft: '#ECECFC', ticks: ['Clear price before start', 'No surprise charges', 'No lock-in contract'] },
  { color: '#F97316', soft: '#FFF1E4', ticks: ['Search Console yours', 'Maps profile yours', 'Leave anytime'] },
  { color: '#4285F4', soft: '#E8F0FE', ticks: ['Position on Google', 'Calls counted', 'Next plan in simple words'] },
];

/* Climb the questions: each rung lifts the answer card higher. */
export default function GoogleSeoFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai/google-seo'];
  const [active, setActive] = useState(0);
  const meta = META[active];

  return (
    <section aria-labelledby="gseo-faq" className="relative overflow-hidden border-t border-orange-100 bg-gradient-to-b from-[#FFF6ED] to-white py-16 sm:py-20">
      <p aria-hidden="true" className="pointer-events-none absolute -top-4 right-0 select-none text-[16vw] font-black leading-none tracking-tighter text-orange-500/[0.06] lg:text-[180px]">CLIMB</p>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C]">Straight answers</p>
        <h2 id="gseo-faq" className="mt-3 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Climb the questions. Reach the answer.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">The questions every owner asks before starting SEO — answered honestly, no sales talk.</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          {/* ladder of questions */}
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-1 rounded-full bg-orange-100" />
            <motion.div aria-hidden="true" className="absolute left-[27px] top-6 w-1 rounded-full bg-[#F97316]"
              animate={{ height: `${((active + 1) / items.length) * 92}%` }} transition={{ type: 'spring', stiffness: 120, damping: 22 }} />
            <div className="relative space-y-3">
              {items.map((item, i) => {
                const on = i === active; const m = META[i];
                return (
                  <motion.button key={item.id} type="button" onClick={() => setActive(i)} aria-expanded={on}
                    animate={reduce ? undefined : { x: on ? 14 : 0, scale: on ? 1.015 : 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className={`flex w-full items-center gap-4 rounded-3xl p-4 text-left sm:p-5 ${on ? 'bg-[#0A0F1E] text-white shadow-2xl' : 'bg-white text-slate-800 ring-1 ring-orange-100 hover:ring-orange-300'}`}>
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-black text-white shadow-lg" style={{ background: m.color }}>
                      {i + 1}
                    </span>
                    <span className="text-base font-extrabold leading-snug sm:text-lg">{item.question}</span>
                    <ChevronUp size={20} className={`ml-auto shrink-0 transition-transform duration-300 ${on ? 'rotate-180 text-orange-400' : 'text-slate-300'}`} />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* answer card rises with each rung */}
          <div className="lg:sticky lg:top-28" style={{ perspective: 1100 }}>
            <AnimatePresence mode="wait">
              <motion.article key={active}
                initial={reduce ? false : { opacity: 0, y: 44, rotateX: 10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -30, rotateX: -8 }}
                transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                className="relative overflow-hidden rounded-[28px] bg-white p-7 shadow-2xl ring-1 ring-slate-100 sm:p-8">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2" style={{ background: meta.color }} />
                <p className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-extrabold" style={{ background: meta.soft, color: meta.color }}>
                  <TrendingUp size={15} /> Answer {active + 1} of {items.length}
                </p>
                <h3 className="mt-4 text-2xl font-black leading-snug tracking-tight text-slate-950">{items[active].question}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{items[active].answer}</p>
                <ul className="mt-6 space-y-2.5">
                  {meta.ticks.map((t, i) => (
                    <motion.li key={t} initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.1, type: 'spring', stiffness: 300, damping: 22 }}
                      className="flex items-center gap-2.5 text-base font-bold text-slate-800">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" style={{ background: meta.color }}><Check size={14} strokeWidth={3.4} /></span>{t}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

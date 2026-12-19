import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Megaphone, MousePointerClick } from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const TICKS: string[][] = [
  ['You set the daily limit', 'Example ₹500/day', 'Pause anytime'],
  ['Ads can show from day one', 'Enquiries tracked honestly', 'No waiting for weeks'],
  ['No fake call guarantee', 'Honest spend tracking', 'Real enquiry count'],
  ['Clear price before start', 'Ad spend separate, yours', 'No surprise charges'],
  ['Account in your name', 'Billing stays yours', 'We only get access'],
  ['Fast landing page made', 'WhatsApp button fixed', 'Ready in days'],
];

export default function GoogleAdsFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai/google-ads'];
  const [active, setActive] = useState(0);
  const item = items[active];
  const color = '#F97316';

  return (
    <section aria-labelledby="ads-faq" className="relative overflow-hidden bg-white py-16 sm:py-20">
      <p aria-hidden="true" className="pointer-events-none absolute -top-3 left-0 select-none text-[15vw] font-black leading-none tracking-tighter lg:text-[170px]" style={{ color: `${color}12` }}>DAY ONE</p>
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-sm font-black uppercase tracking-widest" style={{ color }}>Questions</p>
        <h2 id="ads-faq" className="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Turn the dial. Hear a straight answer.</h2>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
          <div className="relative pl-10">
            <div aria-hidden="true" className="absolute bottom-6 left-[15px] top-6 w-1 rounded-full bg-slate-200" />
            <motion.div aria-hidden="true" className="absolute left-[15px] top-6 w-1 rounded-full" style={{ background: color }}
              animate={{ height: `${((active + 1) / items.length) * 88}%` }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }} />
            <div className="space-y-3">
              {items.map((q, i) => {
                const on = i === active;
                return (
                  <div key={q.id} className="relative">
                    <span aria-hidden="true" className={`absolute -left-10 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full ring-4 ring-white transition-all duration-300 ${on ? 'scale-110 text-white shadow-lg' : 'bg-slate-200 text-slate-500'}`} style={on ? { background: color } : undefined}>
                      <Megaphone size={16} strokeWidth={2.8} />
                    </span>
                    <button type="button" onClick={() => setActive(i)} aria-pressed={on}
                      className={`block w-full rounded-3xl px-5 py-4 text-left text-base font-extrabold transition-all duration-300 sm:text-lg ${on ? 'text-white shadow-xl scale-[1.01]' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                      style={on ? { background: color } : undefined}>
                      {q.question}
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-400"><MousePointerClick size={15} /> Tap a question</p>
          </div>

          <div className="relative lg:sticky lg:top-24">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem]" style={{ background: color }} />
            <div className="relative rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-slate-100 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={item.id} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.32 }}>
                  <p className="flex items-center gap-2.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ background: color }}><Megaphone size={22} /></span>
                    <span><span className="block font-black text-slate-950">Straight answer</span><span className="block text-sm font-semibold" style={{ color }}>Google Ads · Ads can show from day one</span></span>
                  </p>
                  <p className="mt-5 text-lg font-semibold leading-relaxed text-slate-700">{item.answer}</p>
                  <div className="mt-5 space-y-2.5">
                    {(TICKS[active] ?? []).map((t, i) => (
                      <motion.p key={t} initial={reduce ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.13, type: 'spring', stiffness: 300, damping: 22 }}
                        className="flex items-center gap-2.5 font-extrabold text-slate-900">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white" style={{ background: color }}><Check size={15} strokeWidth={3.4} /></span>{t}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

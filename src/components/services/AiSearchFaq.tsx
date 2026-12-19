import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bot, Check, SendHorizonal } from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const TICKS: string[][] = [
  ['GEO = AI recommends you', 'AEO = direct answer first', 'Both work together'],
  ['No fake promise', 'Proper setup, clear facts', 'Monthly report shows truth'],
  ['Weeks, not days', 'Trust builds month by month', 'Report shows movement'],
  ['Clear price before start', 'No surprise charges', 'No long lock-in'],
  ['Website helps most', 'We can build in 2–3 weeks', 'Start with facts & profiles'],
  ['Everything in your name', 'We only get access', 'Data stays with you'],
];

export default function AiSearchFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai/ai-search'];
  const [active, setActive] = useState(0);
  const item = items[active];
  const purple = active % 2 === 0;
  const color = purple ? '#7C3AED' : '#4285F4';

  return (
    <section aria-labelledby="aisearch-faq" className="relative overflow-hidden bg-white py-16 sm:py-20">
      <p aria-hidden="true" className="pointer-events-none absolute -top-3 left-0 select-none text-[16vw] font-black leading-none tracking-tighter lg:text-[190px]" style={{ color: `${color}12` }}>ASK AI</p>
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-sm font-black uppercase tracking-widest" style={{ color }}>Questions</p>
        <h2 id="aisearch-faq" className="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Ask like a customer. Hear a straight answer.</h2>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            {items.map((q, i) => {
              const on = i === active; const c = i % 2 === 0 ? '#7C3AED' : '#4285F4';
              return (
                <button key={q.id} type="button" onClick={() => setActive(i)} aria-pressed={on}
                  className={`ml-auto block w-fit max-w-full rounded-3xl rounded-br-md px-5 py-3.5 text-left text-base font-extrabold transition-all duration-300 sm:text-lg ${on ? 'text-white shadow-xl scale-[1.02]' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  style={on ? { background: c } : undefined}>
                  {q.question}
                </button>
              );
            })}
            <p className="flex items-center justify-end gap-2 pt-1 text-sm font-semibold text-slate-400">Tap a question <SendHorizonal size={15} /></p>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] transition-colors duration-500" style={{ background: color }} />
            <div className="relative rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-slate-100 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={item.id} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.32 }}>
                  <p className="flex items-center gap-2.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ background: color }}><Bot size={22} /></span>
                    <span><span className="block font-black text-slate-950">Straight answer</span><span className="block text-sm font-semibold" style={{ color }}>{purple ? 'GEO · AI recommends you' : 'AEO · Direct answer'}</span></span>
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

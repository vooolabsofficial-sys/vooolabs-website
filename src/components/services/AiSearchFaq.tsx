import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Bot, Check, SendHorizonal } from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

/**
 * AI Search FAQ — scroll pravas, tap nahi.
 * Prashna customer sarkha chat bubble, uttar AI sarkha card.
 * Shabda serviceFaqs.json madhun tasach (FAQ schema sarkhech).
 * GEO purple / AEO blue ek-aad-ek; pratyek uttar la hold plateau.
 */

const EASING = [0.22, 1, 0.36, 1] as const;
const PURPLE = '#7C3AED';
const BLUE = '#4285F4';

const TICKS: string[][] = [
  ['GEO = AI recommends you', 'AEO = direct answer first', 'Both work together'],
  ['No fake promise', 'Proper setup, clear facts', 'Monthly report shows truth'],
  ['Weeks, not days', 'Trust builds month by month', 'Report shows movement'],
  ['Clear price before start', 'No surprise charges', 'No long lock-in'],
  ['Website helps most', 'We can build it for you', 'Start with facts & profiles'],
  ['Everything in your name', 'We only get access', 'Data stays with you'],
];

type FaqItem = { id: string; question: string; answer: string };

function RailSegment({
  progress, index, total, color, active,
}: {
  progress: MotionValue<number>; index: number; total: number; color: string; active: boolean;
}) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? color : '#C7C2F5' }}
      />
    </span>
  );
}

export default function AiSearchFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai/ai-search'] as FaqItem[];
  const total = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila uttar purna vachlyavarach pudhcha ughadto.
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const item = items[active];
  const purple = active % 2 === 0;
  const color = purple ? PURPLE : BLUE;
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);

  return (
    <section aria-labelledby="aisearch-faq" className="relative bg-white text-left">
      {/* sagle prashna-uttar screen-reader / crawler sathi, shabda tasach */}
      <div className="sr-only">
        {items.map((it) => (
          <div key={it.id}>
            <h3>{it.question}</h3>
            <p>{it.answer}</p>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-14 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: EASING }}
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-500" style={{ color }}>
            Questions
          </span>
          <h2 id="aisearch-faq" className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Ask like a customer.
            <br />
            Hear a straight answer.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            Keep scrolling — each question is asked, and the honest answer opens one by one.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((it, idx) => {
              const c = idx % 2 === 0 ? PURPLE : BLUE;
              return (
                <div key={it.id} className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80" style={{ boxShadow: `inset 5px 0 0 ${c}` }}>
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: c }} aria-hidden="true">
                    <Bot size={20} />
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug text-slate-950">{it.question}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700">{it.answer}</p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {(TICKS[idx] ?? []).map((t) => (
                      <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-[13px] font-bold text-slate-800 ring-1 ring-slate-100">
                        <Check size={13} strokeWidth={3.2} style={{ color: c }} /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[365dvh] lg:h-[380dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              style={{ x: ghostX, color: `${color}12` }}
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[28vw] font-black leading-none tracking-tighter transition-colors duration-700 lg:text-[170px]"
            >
              ASK AI
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(680px circle at 80% 30%, ${color}12, transparent 62%)` }}
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[86px] sm:px-6 sm:pb-24 lg:pt-[92px]">
              <div className="mb-3 flex gap-2 sm:mb-5" aria-hidden="true">
                {items.map((it, i) => (
                  <RailSegment key={it.id} progress={progress} index={i} total={total} color={i % 2 === 0 ? PURPLE : BLUE} active={i === active} />
                ))}
              </div>

              <div className="grid items-center gap-3 lg:grid-cols-2 lg:gap-12">
                {/* prashna chat bubbles — fakt dakhavtat, tap nahi */}
                <div aria-hidden="true">
                  <ol className="space-y-1.5 lg:space-y-2.5">
                    {items.map((it, i) => {
                      const on = i === active;
                      const done = i < active;
                      const c = i % 2 === 0 ? PURPLE : BLUE;
                      return (
                        <li key={it.id} className="flex justify-end">
                          <span
                            className="block max-w-full rounded-3xl rounded-br-md px-4 py-2 text-right text-[13px] font-extrabold leading-snug transition-all duration-500 lg:px-5 lg:py-3 lg:text-[16px]"
                            style={{
                              backgroundColor: on ? c : done ? `${c}1A` : '#F1F5F9',
                              color: on ? '#FFFFFF' : done ? '#1E293B' : '#94A3B8',
                              boxShadow: on ? `0 22px 40px -22px ${c}` : 'none',
                              transform: on ? 'translateX(-6px) scale(1.02)' : 'none',
                            }}
                          >
                            {done && <Check size={14} strokeWidth={3.4} className="mr-1.5 inline-block align-[-2px]" style={{ color: c }} />}
                            {it.question}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-2 hidden items-center justify-end gap-2 text-[13px] font-semibold text-slate-400 lg:flex">
                    Keep scrolling to ask <SendHorizonal size={15} />
                  </p>
                </div>

                {/* AI uttar card */}
                <div className="relative" style={{ perspective: 1100 }}>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px] transition-colors duration-700"
                    style={{ backgroundColor: `${color}33` }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-1 rounded-[28px] bg-white ring-1 ring-slate-200" />
                  <div className="relative overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_35px_65px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:p-7 lg:min-h-[340px]">
                    <AnimatePresence mode="wait">
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 44, rotateX: 6 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: -32, rotateX: -4 }}
                        transition={{ duration: 0.38, ease: EASING }}
                        className="relative"
                      >
                        <p className="flex items-center gap-2.5">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white transition-colors duration-500" style={{ backgroundColor: color }} aria-hidden="true">
                            <Bot size={22} />
                          </span>
                          <span>
                            <span className="block font-black text-slate-950">Straight answer</span>
                            <span className="block text-[13px] font-semibold transition-colors duration-500" style={{ color }}>
                              {purple ? 'GEO · AI recommends you' : 'AEO · Direct answer'} · {active + 1} of {total}
                            </span>
                          </span>
                        </p>
                        <h3 className="mt-4 text-lg font-black leading-snug tracking-tight text-slate-950 sm:text-[22px]">
                          {item.question}
                        </h3>
                        <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700 sm:text-base">
                          {item.answer}
                        </p>
                        <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
                          {(TICKS[active] ?? []).map((t) => (
                            <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-[13px] font-bold text-slate-800 ring-1 ring-slate-100">
                              <Check size={14} strokeWidth={3.2} style={{ color }} /> {t}
                            </li>
                          ))}
                        </ul>
                      </motion.article>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-center text-[12px] font-semibold text-slate-500" aria-hidden="true">
                {total} honest answers — keep scrolling
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

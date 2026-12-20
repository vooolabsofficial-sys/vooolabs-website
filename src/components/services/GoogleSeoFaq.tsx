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
import { Check, Search, TrendingUp } from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

/**
 * Google SEO FAQ — scroll pravas, click nahi.
 * Prashna-uttar shabda serviceFaqs.json madhun tasach (FAQ schema sarkhech).
 * Pratyek uttar la hold plateau; fakt transform/opacity.
 */

const EASING = [0.22, 1, 0.36, 1] as const;

const META = [
  { color: '#F97316', soft: '#FFF1E4', ticks: ['Proper work, no shortcuts', 'Real movement in report', 'No “#1 tomorrow” promise'] },
  { color: '#4285F4', soft: '#E8F0FE', ticks: ['Maps starts in days', 'SEO climbs in weeks', 'Monthly movement report'] },
  { color: '#7C3AED', soft: '#F1EAFE', ticks: ['Free honest check first', 'New website, time per project', 'SEO setup included'] },
  { color: '#5B5BD6', soft: '#ECECFC', ticks: ['Clear price before start', 'No surprise charges', 'No lock-in contract'] },
  { color: '#F97316', soft: '#FFF1E4', ticks: ['Search Console yours', 'Maps profile yours', 'Leave anytime'] },
  { color: '#4285F4', soft: '#E8F0FE', ticks: ['Position on Google', 'Calls counted', 'Next plan in simple words'] },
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
        style={{ scaleX: fill, backgroundColor: active ? color : '#FDBA74' }}
      />
    </span>
  );
}

export default function GoogleSeoFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai/google-seo'] as FaqItem[];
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
  const meta = META[active % META.length];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);
  const ladderScale = useTransform(progress, [0, 1], [1 / total, 1]);

  return (
    <section
      aria-labelledby="gseo-faq"
      className="relative border-t border-orange-100 bg-gradient-to-b from-[#FFF6ED] to-white text-left"
    >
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
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-orange-700">
            Straight answers
          </span>
          <h2 id="gseo-faq" className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Climb the questions.
            <br />
            Reach the answer.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            The questions every owner asks before starting SEO — keep scrolling, the honest answer
            opens one by one. No sales talk.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((it, idx) => {
              const m = META[idx % META.length];
              return (
                <div
                  key={it.id}
                  className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80"
                  style={{ boxShadow: `inset 5px 0 0 ${m.color}` }}
                >
                  <span
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-full text-base font-black text-white"
                    style={{ backgroundColor: m.color }}
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug text-slate-950">{it.question}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700">{it.answer}</p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {m.ticks.map((t) => (
                      <li
                        key={t}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold text-slate-800"
                        style={{ backgroundColor: m.soft }}
                      >
                        <Check size={13} strokeWidth={3.2} style={{ color: m.color }} /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[430dvh] lg:h-[450dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              style={{ x: ghostX }}
              className="pointer-events-none absolute -top-2 right-0 select-none whitespace-nowrap text-[28vw] font-black leading-none tracking-tighter text-orange-500/[0.06] lg:text-[170px]"
            >
              CLIMB
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(680px circle at 80% 30%, ${meta.color}12, transparent 62%)` }}
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[86px] sm:px-6 sm:pb-24 lg:pt-[92px]">
              <div className="mb-3 flex gap-2 sm:mb-5" aria-hidden="true">
                {items.map((it, i) => (
                  <RailSegment key={it.id} progress={progress} index={i} total={total} color={META[i % META.length].color} active={i === active} />
                ))}
              </div>
              <div className="grid items-center gap-3 lg:grid-cols-2 lg:gap-12">
                {/* prashnanchi shidi — fakt dakhavte, click nahi */}
                <div className="relative" aria-hidden="true">
                  <div className="absolute bottom-4 left-[19px] top-4 w-1 rounded-full bg-orange-100 lg:left-[23px]" />
                  <motion.div
                    style={{ scaleY: ladderScale }}
                    className="absolute bottom-4 left-[19px] top-4 w-1 origin-top rounded-full bg-[#F97316] lg:left-[23px]"
                  />
                  <ol className="relative space-y-1.5 lg:space-y-2.5">
                    {items.map((it, i) => {
                      const on = i === active;
                      const done = i < active;
                      const m = META[i % META.length];
                      return (
                        <li
                          key={it.id}
                          className="flex items-center gap-3 rounded-2xl px-2.5 py-1.5 transition-all duration-500 lg:rounded-3xl lg:px-4 lg:py-3"
                          style={{
                            backgroundColor: on ? '#0A0F1E' : done ? m.soft : 'rgba(255,255,255,0.75)',
                            boxShadow: on ? `0 22px 40px -22px ${m.color}` : 'inset 0 0 0 1px #F1E3D3',
                            transform: on ? 'translateX(6px)' : 'none',
                          }}
                        >
                          <span
                            className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-black text-white shadow-md transition-colors duration-500 lg:h-10 lg:w-10 lg:text-base"
                            style={{ backgroundColor: on || done ? m.color : '#CBD5E1' }}
                          >
                            {done ? <Check size={16} strokeWidth={3.2} /> : i + 1}
                          </span>
                          <span
                            className={`text-[13px] font-extrabold leading-snug transition-colors duration-500 lg:text-[17px] ${
                              on ? 'text-white' : done ? 'text-slate-800' : 'text-slate-400'
                            }`}
                          >
                            {it.question}
                          </span>
                          {on && <TrendingUp size={18} className="ml-auto shrink-0 text-orange-400" />}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* uttar card — pratyek payri var var yeto */}
                <div className="relative" style={{ perspective: 1100 }}>
                  <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px] transition-colors duration-700" style={{ backgroundColor: meta.soft }} />
                  <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-1 rounded-[28px] bg-white ring-1 ring-slate-200" />
                  <div className="relative overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_35px_65px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:p-7 lg:min-h-[340px]">
                    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 transition-colors duration-500" style={{ backgroundColor: meta.color }} />
                    <div className="relative mt-1 flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 shadow-[0_14px_30px_-16px_rgba(15,23,42,0.4)] ring-1 ring-slate-200" aria-hidden="true">
                      <Search size={17} style={{ color: meta.color }} className="shrink-0 transition-colors duration-500" />
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={item.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25, ease: EASING }}
                          className="truncate text-sm font-semibold text-slate-800"
                        >
                          {item.question}
                        </motion.span>
                      </AnimatePresence>
                      <span className="ml-auto h-5 w-[2px] shrink-0 transition-colors duration-500" style={{ backgroundColor: meta.color }} />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 44, rotateX: 6 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: -32, rotateX: -4 }}
                        transition={{ duration: 0.38, ease: EASING }}
                        className="relative"
                      >
                        <p className="mt-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-extrabold transition-colors duration-500" style={{ backgroundColor: meta.soft, color: meta.color }}>
                          <TrendingUp size={15} /> Answer {active + 1} of {total}
                        </p>
                        <h3 className="mt-3 text-lg font-black leading-snug tracking-tight text-slate-950 sm:text-[22px]">{item.question}</h3>
                        <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700 sm:text-base">{item.answer}</p>
                        <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
                          {meta.ticks.map((t) => (
                            <li key={t} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold text-slate-800" style={{ backgroundColor: meta.soft }}>
                              <Check size={14} strokeWidth={3.2} style={{ color: meta.color }} /> {t}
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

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
import { Check, Megaphone } from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

/**
 * Google Ads FAQ — scroll scenes.
 * No dial, no click-to-open: page scroll moves question to question, each
 * answer holds fully readable before the next. Question/answer words come
 * from serviceFaqs.json unchanged (same words as the FAQ schema).
 */

const TICKS: string[][] = [
  ['You set the daily limit', 'Example ₹500/day', 'Pause anytime'],
  ['Ads can show from day one', 'Enquiries tracked honestly', 'No waiting for weeks'],
  ['No fake call guarantee', 'Honest spend tracking', 'Real enquiry count'],
  ['Clear price before start', 'Ad spend separate, yours', 'No surprise charges'],
  ['Account in your name', 'Billing stays yours', 'We only get access'],
  ['Fast landing page made', 'WhatsApp button fixed', 'No slow homepage waste'],
];

const COLOR = '#F97316';
const EASING = [0.22, 1, 0.36, 1] as const;

function RailSegment({ progress, index, total, active }: { progress: MotionValue<number>; index: number; total: number; active: boolean }) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? COLOR : '#FED7AA' }}
      />
    </span>
  );
}

export default function GoogleAdsFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai/google-ads'];
  const total = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.03, 0.97, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const item = items[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);

  const header = (
    <div>
      <p className="text-sm font-black uppercase tracking-widest" style={{ color: COLOR }}>Questions</p>
      <h2 id="ads-faq" className="mt-1.5 max-w-2xl text-[1.3rem] font-black leading-[1.08] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
        Straight answers, one scroll at a time.
      </h2>
    </div>
  );

  const answerCard = (index: number) => {
    const q = items[index];
    return (
      <div className="relative">
        <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px]" style={{ background: COLOR }} />
        <div className="relative rounded-[28px] bg-white p-4 shadow-[0_36px_65px_-30px_rgba(10,15,30,0.5)] ring-1 ring-slate-200/70 sm:p-8">
          <p className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: COLOR }}>
              <Megaphone size={22} />
            </span>
            <span>
              <span className="block font-black text-slate-950">Straight answer</span>
              <span className="block text-sm font-semibold" style={{ color: '#C2410C' }}>
                Google Ads · Question {index + 1} of {total}
              </span>
            </span>
          </p>
          <h3 className="mt-3 text-lg font-black leading-snug text-slate-950 sm:mt-4 sm:text-2xl">{q.question}</h3>
          <p className="mt-2 text-[14px] font-semibold leading-snug text-slate-700 sm:mt-2.5 sm:text-lg sm:leading-relaxed">{q.answer}</p>
          <div className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
            {(TICKS[index] ?? []).map((t) => (
              <p key={t} className="flex items-center gap-2.5 font-extrabold text-slate-900">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white" style={{ background: COLOR }}>
                  <Check size={15} strokeWidth={3.4} />
                </span>
                {t}
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  };

  if (reduce) {
    return (
      <section aria-labelledby="ads-faq" className="relative overflow-hidden bg-white py-16 sm:py-20">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          {header}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {items.map((_, i) => (
              <div key={items[i].id}>{answerCard(i)}</div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="ads-faq" className="relative bg-white">
      <div className="sr-only">
        {items.map((q) => (
          <p key={q.id}>{q.question} {q.answer}</p>
        ))}
      </div>
      <div ref={trackRef} className="relative h-[390dvh] lg:h-[410dvh]">
        <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
          <motion.p
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[96px] font-black leading-none tracking-tighter sm:text-[170px]"
            style={{ x: ghostX, color: `${COLOR}14` }}
          >
            DAY ONE
          </motion.p>
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[72px] pt-[78px] sm:px-6 lg:pb-16 lg:pt-[88px]">
            {header}
            <div className="mt-4 grid items-center gap-4 sm:mt-7 lg:grid-cols-2 lg:gap-10">
              {/* question list — scroll moves it, no tapping needed */}
              <div className="relative order-2 pl-10 lg:order-1" aria-hidden="true">
                <div className="absolute bottom-5 left-[15px] top-5 w-1 rounded-full bg-slate-200" />
                <motion.div
                  className="absolute left-[15px] top-5 w-1 origin-top rounded-full"
                  style={{ background: COLOR, scaleY: progress, height: 'calc(100% - 40px)' }}
                />
                <ol className="space-y-1.5 lg:space-y-2.5">
                  {items.map((q, i) => {
                    const on = i === active;
                    const done = i < active;
                    return (
                      <li key={q.id} className="relative">
                        <span
                          className={`absolute -left-10 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full ring-4 ring-white transition-all duration-500 ${
                            on ? 'scale-110 text-white shadow-lg' : done ? 'text-white' : 'bg-slate-200 text-slate-500'
                          }`}
                          style={on || done ? { background: COLOR } : undefined}
                        >
                          {done ? <Check size={15} strokeWidth={3.2} /> : <Megaphone size={14} strokeWidth={2.8} />}
                        </span>
                        <span
                          className={`block rounded-2xl px-4 py-2 text-[12.5px] font-extrabold leading-snug transition-all duration-500 lg:rounded-3xl lg:px-5 lg:py-3.5 lg:text-[17px] ${
                            on ? 'text-white shadow-xl' : 'bg-slate-100 text-slate-600'
                          }`}
                          style={{
                            background: on ? COLOR : undefined,
                            transform: on ? 'translateX(4px) scale(1.01)' : 'none',
                            opacity: on || done ? 1 : 0.7,
                          }}
                        >
                          {q.question}
                        </span>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-3 hidden items-center gap-2 text-sm font-semibold text-slate-400 lg:flex">
                  <Megaphone size={15} /> Keep scrolling — the next answer comes forward
                </p>
              </div>

              <div className="order-1 lg:order-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: EASING }}
                  >
                    {answerCard(active)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2" aria-hidden="true">
              {items.map((q, i) => (
                <RailSegment key={q.id} progress={progress} index={i} total={total} active={i === active} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

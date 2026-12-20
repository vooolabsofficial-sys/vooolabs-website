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
import {
  CalendarClock,
  Check,
  HandCoins,
  Images,
  KeyRound,
  LifeBuoy,
  MonitorSmartphone,
  Search,
} from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

/**
 * Websites FAQ — scroll pravas.
 * No flip cards, no tap-to-open: keep scrolling and each answer
 * opens one by one. Question/answer words come from serviceFaqs.json,
 * the same source as the FAQ schema in RouteSeo — words stay identical.
 */

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

const ICONS = [HandCoins, CalendarClock, Images, KeyRound, Search, LifeBuoy, MonitorSmartphone];
const SECTORS = [
  'Shops & showrooms',
  'Clinics & hospitals',
  'Traders & factories',
  'Classes & institutes',
  'Real estate',
  'Service businesses',
] as const;

type FaqItem = { id: string; question: string; answer: string };

function QuestionRow({ item, index, state }: { item: FaqItem; index: number; state: 'active' | 'done' | 'todo' }) {
  const Icon = ICONS[index % ICONS.length];
  return (
    <li
      aria-hidden="true"
      className={`flex items-center gap-2.5 rounded-2xl px-3 py-2 transition-all duration-500 sm:gap-3 sm:px-4 sm:py-3 ${
        state === 'active'
          ? 'bg-white shadow-[0_20px_40px_-22px_rgba(66,133,244,0.7)] ring-2 ring-[#4285F4]'
          : state === 'done'
            ? 'bg-blue-50/70 ring-1 ring-blue-100'
            : 'bg-slate-50 ring-1 ring-slate-200/80'
      }`}
    >
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors duration-500 sm:h-9 sm:w-9 sm:rounded-xl ${
          state === 'todo' ? 'bg-white text-slate-400 ring-1 ring-slate-200' : 'text-white'
        }`}
        style={state === 'todo' ? undefined : { backgroundColor: BLUE }}
      >
        {state === 'done' ? <Check className="h-[18px] w-[18px]" strokeWidth={3} /> : <Icon className="h-[18px] w-[18px]" />}
      </span>
      <span
        className={`text-[14px] font-extrabold leading-snug transition-colors duration-500 sm:text-base ${
          state === 'active' ? 'text-slate-950' : state === 'done' ? 'text-slate-700' : 'text-slate-400'
        }`}
      >
        {item.question}
      </span>
      <span
        className={`ml-auto shrink-0 text-xs font-extrabold ${state === 'active' ? 'text-[#4285F4]' : 'text-slate-300'}`}
      >
        {index + 1}
      </span>
    </li>
  );
}

function AnswerCard({ item, index, total }: { item: FaqItem; index: number; total: number }) {
  const Icon = ICONS[index % ICONS.length];
  return (
    <div className="relative" style={{ perspective: 1100 }}>
      {/* depth layers behind the answer card */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rotate-[2.5deg] rounded-[28px] bg-blue-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-[2deg] rounded-[28px] bg-white ring-1 ring-slate-200"
      />
      <div className="relative flex min-h-[208px] flex-col overflow-hidden rounded-[28px] bg-white p-5 shadow-[0_35px_65px_-30px_rgba(66,133,244,0.55)] ring-1 ring-blue-100 sm:min-h-[300px] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(420px circle at 90% -10%, ${BLUE}1f, transparent 65%)` }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -14, rotateX: -3 }}
            transition={{ duration: 0.35, ease: EASING }}
            className="relative flex flex-1 flex-col"
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
              style={{ backgroundColor: BLUE }}
              aria-hidden="true"
            >
              <Icon size={22} />
            </span>
            <h3 className="mt-4 text-xl font-extrabold leading-snug text-slate-950 sm:text-2xl">{item.question}</h3>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-slate-700 sm:mt-3 sm:text-lg">
              {item.answer}
            </p>
            <p className="mt-auto pt-5 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Straight answer · {index + 1} of {total}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function RailSegment({
  progress,
  index,
  total,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{ scaleX: fill, backgroundColor: active ? BLUE : '#93C5FD' }}
      />
    </span>
  );
}

function SectorsStrip() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-6">
      <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-blue-600">
        Made for businesses like yours
      </span>
      <div className="flex flex-wrap gap-2">
        {SECTORS.map((sector) => (
          <span
            key={sector}
            className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm"
          >
            {sector}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Product lists, appointments, admissions, site visits — built around how your customers
        actually buy.
      </p>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function WebsitesFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/services/websites'] as FaqItem[];
  const total = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);

  return (
    <section aria-labelledby="websites-faq" className="relative bg-white text-left">
      <div className="sr-only">
        {items.map((item) => (
          <div key={item.id}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
            Common questions
          </span>
          <h2
            id="websites-faq"
            className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Questions? Straight answers.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            Keep scrolling — each answer opens one by one. No heavy words, no hidden charges.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div key={item.id} className="rounded-3xl bg-blue-50/60 p-6 ring-1 ring-blue-100">
                  <span
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
                    style={{ backgroundColor: BLUE }}
                    aria-hidden="true"
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="text-xl font-extrabold leading-snug text-slate-950">{item.question}</h3>
                  <p className="mt-2 text-base font-medium leading-relaxed text-slate-700">{item.answer}</p>
                </div>
              );
            })}
            <SectorsStrip />
          </div>
        </div>
      ) : (
        <>
          <div ref={trackRef} className="relative h-[400dvh] lg:h-[420dvh]">
            <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-0 select-none whitespace-nowrap text-[28vw] font-black leading-none tracking-tight text-blue-600/[0.06] lg:text-[160px]"
                style={{ x: ghostX }}
              >
                ASK?
              </motion.span>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: `radial-gradient(680px circle at 80% 30%, ${BLUE}12, transparent 62%)` }}
              />

              <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[92px] pt-[92px] sm:px-6 sm:pb-24 lg:pt-[104px]">
                <div className="mb-5 flex gap-2 sm:gap-3" aria-hidden="true">
                  {items.map((item, i) => (
                    <RailSegment key={item.id} progress={progress} index={i} total={total} active={i === active} />
                  ))}
                </div>
                <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                  <ul className="space-y-2">
                    {items.map((item, i) => (
                      <QuestionRow
                        key={item.id}
                        item={item}
                        index={i}
                        state={i === active ? 'active' : i < active ? 'done' : 'todo'}
                      />
                    ))}
                  </ul>
                  <AnswerCard item={items[active]} index={active} total={total} />
                </div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-6 sm:pb-20">
            <SectorsStrip />
          </div>
        </>
      )}
    </section>
  );
}

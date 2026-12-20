import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  Check,
  CreditCard,
  Download,
  KeyRound,
  LifeBuoy,
  MessageCircleQuestion,
  SlidersHorizontal,
  Timer,
  UserCheck,
} from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const INDIGO = '#5B5BD6';

const ICONS = [Download, KeyRound, CreditCard, Timer, UserCheck, LifeBuoy, SlidersHorizontal];

const TICKS: string[][] = [
  ['Opens from one link', 'Save to home screen', 'No Play Store wait'],
  ['Mobile number + OTP', 'No password to forget', 'Only their own data'],
  ['UPI and card payment', 'Receipt saved inside', 'Payment status clear'],
  ['Clear price first', 'Time decided per project', 'No surprise charges'],
  ['100% code yours', 'Customer data yours', 'No per-user rent'],
  ['30-day warranty', 'Direct support', 'Updates without app store'],
  ['Your rules first', 'Your booking steps', 'Zero templates'],
];

const SHORT_Q = ['App download?', 'Login how?', 'Pay inside?', 'Price & time?', 'Code owner?', 'Support?', 'Our way?'] as const;

const SECTORS = [
  'Clinics & doctors',
  'Classes & institutes',
  'Service & repair',
  'Dealers & distributors',
  'Labs & diagnostics',
  'Membership businesses',
];

type FaqItem = { id: string; question: string; answer: string };

/* ───────────────────────── scroll helpers (Home pattern) ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number, n: number) {
  const raw = useTransform(progress, [index / n, (index + 1) / n], [0, 1]);
  return useTransform(raw, [0, 0.2, 0.8, 1], [0, 0.08, 0.92, 1]);
}

/** One answer layer: scroll in → hold readable → scroll out. Transform/opacity only. */
function SceneLayer({
  progress,
  index,
  n,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  n: number;
  children: React.ReactNode;
}) {
  const start = index / n;
  const end = (index + 1) / n;
  const fade = 0.16 / n;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.6];
  const outAt = index === n - 1 ? [0.98, 1] : [end - fade * 0.6, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === n - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -48] : [48, 0, 0, -48]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.96] : [0.96, 1, 1, 0.96]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -5] : [5, 0, 0, -5]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  const local = useLocal(progress, index, n);
  const driftY = useTransform(local, [0, 1], [6, -5]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ opacity, y, scale, rotateY, visibility, transformPerspective: 1100, zIndex: index }}
    >
      <motion.div className="h-full" style={{ y: driftY }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Uttar card madhe ticks scroll var ek-ek yetat. */
function Tick({ p, index, children }: { p: MotionValue<number>; index: number; children: React.ReactNode }) {
  const from = 0.25 + index * 0.18;
  const opacity = useTransform(p, [from, from + 0.16], [0, 1]);
  const x = useTransform(p, [from, from + 0.16], [-16, 0]);
  return (
    <motion.li className="flex items-center gap-2.5 text-sm font-bold text-slate-800 sm:text-base" style={{ opacity, x }}>
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: INDIGO }}
      >
        <Check size={14} strokeWidth={3} />
      </span>
      {children}
    </motion.li>
  );
}

function AnswerCard({
  item,
  index,
  ticks,
  p,
}: {
  item: FaqItem;
  index: number;
  ticks: string[];
  p?: MotionValue<number>;
}) {
  const Icon = ICONS[index % ICONS.length];
  return (
    <div className="relative h-full" style={{ perspective: 1200 }}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[1.75rem] bg-indigo-200/70"
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-indigo-100 bg-white shadow-[0_36px_70px_-30px_rgba(55,48,163,0.5)]">
        <div
          className="flex items-center justify-between px-5 py-3 text-white sm:px-6 sm:py-4"
          style={{ backgroundColor: INDIGO }}
        >
          <span className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-wider">
            <Icon size={19} />
            Question {index + 1}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-100">VOOO LABS</span>
        </div>
        <div className="flex flex-1 flex-col justify-center px-5 py-4 sm:px-7 sm:py-6">
          <p className="text-lg font-extrabold leading-snug tracking-tight text-slate-950 sm:text-[1.35rem]">
            {item.question}
          </p>
          <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600 sm:mt-3 sm:text-[17px]">{item.answer}</p>
          <ul className="mt-4 space-y-2 border-t border-dashed border-indigo-100 pt-3.5 sm:mt-5 sm:space-y-2.5 sm:pt-4">
            {ticks.map((tick, i) =>
              p ? (
                <Tick key={tick} p={p} index={i}>
                  {tick}
                </Tick>
              ) : (
                <li key={tick} className="flex items-center gap-2.5 text-sm font-bold text-slate-800 sm:text-base">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: INDIGO }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {tick}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function RailSegment({
  progress,
  index,
  n,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  n: number;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / n, (index + 1) / n], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{ scaleX: fill, backgroundColor: active ? INDIGO : '#C7D2FE' }}
      />
    </span>
  );
}

function Sectors() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-6 sm:pb-20">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="mr-1 text-sm font-extrabold uppercase tracking-wider text-slate-500">
          Made for businesses like yours:
        </span>
        {SECTORS.map((sector) => (
          <span
            key={sector}
            className="rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-sm font-bold text-indigo-800 shadow-sm"
          >
            {sector}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function WebAppsFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/services/web-apps'] as FaqItem[];
  const n = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold; pratyek prashnala swatacha slice ani hold plateau.
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(v * n)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const locals = [
    useLocal(progress, 0, n),
    useLocal(progress, 1, n),
    useLocal(progress, 2, n),
    useLocal(progress, 3, n),
    useLocal(progress, 4, n),
    useLocal(progress, 5, n),
    useLocal(progress, 6, n),
  ];
  const ghostX = useTransform(progress, [0, 1], ['3%', '-12%']);

  const header = (
    <div className="relative z-10">
      <span className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest text-indigo-700">
        Questions, answered straight
      </span>
      <h2
        id="webapps-faq"
        className="max-w-2xl text-[1.55rem] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
      >
        Scroll the questions. Read the answers.
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-snug text-slate-600 sm:mt-3 sm:text-base sm:leading-relaxed">
        The same questions business owners ask us before building a customer portal.
      </p>
    </div>
  );

  return (
    <section
      aria-labelledby="webapps-faq"
      className="relative border-t border-indigo-100 bg-gradient-to-b from-white to-indigo-50/70 text-left"
    >
      {/* prashna-uttar serviceFaqs.json madhun — shabda tasach, schema shi julte */}
      <div className="sr-only">
        {items.map((item, i) => (
          <div key={item.id}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
            <ul>
              {(TICKS[i] ?? []).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
        <p>Made for businesses like yours: {SECTORS.join(', ')}.</p>
      </div>

      {reduce ? (
        <>
          <div className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-0 select-none text-[6rem] font-black leading-none tracking-tight text-indigo-600/[0.06] sm:text-[9rem]"
            >
              ASK
            </div>
            <div className="relative z-10 mx-auto max-w-6xl">
              {header}
              <div className="mt-10 space-y-10">
                {items.map((item, i) => (
                  <div key={item.id} className="grid items-start gap-4 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
                    <h3 className="flex items-center gap-3 text-lg font-extrabold text-slate-950">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: INDIGO }}
                      >
                        <MessageCircleQuestion size={17} />
                      </span>
                      {item.question}
                    </h3>
                    <AnswerCard item={item} index={i} ticks={TICKS[i] ?? []} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Sectors />
        </>
      ) : (
        <>
          <div ref={trackRef} className="relative h-[460dvh] lg:h-[500dvh]">
            <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-0 select-none text-[6rem] font-black leading-none tracking-tight text-indigo-600/[0.06] sm:text-[9rem]"
                style={{ x: ghostX }}
              >
                ASK
              </motion.div>
              <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[84px] pt-[76px] sm:px-6 sm:pb-[72px] lg:pt-[88px]">
                {header}

                <div className="mt-4 grid min-h-0 grid-cols-1 items-center gap-3 sm:mt-6 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
                  {/* prashna yadi — fakt dakhavayla, click nahi */}
                  <div className="hidden flex-col gap-2 lg:flex" aria-hidden="true">
                    {items.map((item, i) => (
                      <div
                        key={item.id}
                        className={`flex min-h-[50px] items-center gap-3 rounded-2xl border px-4 py-2.5 text-base font-bold transition-all duration-300 ${
                          active === i
                            ? 'border-indigo-300 bg-white text-slate-950 shadow-[0_14px_34px_-16px_rgba(91,91,214,0.45)]'
                            : i < active
                              ? 'border-indigo-100 bg-white/80 text-slate-500'
                              : 'border-indigo-100 bg-white/50 text-slate-400'
                        }`}
                        style={active === i ? { transform: 'translateX(10px)' } : undefined}
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-300"
                          style={{ backgroundColor: active === i ? INDIGO : '#B9B9EF' }}
                        >
                          <MessageCircleQuestion size={16} />
                        </span>
                        {item.question}
                        {i < active && <Check size={17} strokeWidth={3} className="ml-auto shrink-0" style={{ color: INDIGO }} />}
                      </div>
                    ))}
                  </div>

                  {/* mobile: prashna chinh */}
                  <div className="flex flex-wrap gap-1.5 lg:hidden" aria-hidden="true">
                    {items.map((item, i) => (
                      <span
                        key={item.id}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition-colors duration-300 ${
                          active === i
                            ? 'border-transparent text-white'
                            : 'border-indigo-200 bg-white/80 text-slate-500'
                        }`}
                        style={active === i ? { backgroundColor: INDIGO } : undefined}
                      >
                        <MessageCircleQuestion size={12} />
                        {SHORT_Q[i]}
                      </span>
                    ))}
                  </div>

                  {/* uttar portal card */}
                  <div className="relative h-[348px] sm:h-[420px] lg:h-[408px]">
                    {items.map((item, i) => (
                      <SceneLayer key={item.id} progress={progress} index={i} n={n}>
                        <AnswerCard item={item} index={i} ticks={TICKS[i] ?? []} p={locals[i]} />
                      </SceneLayer>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-4 flex items-center gap-1.5 sm:gap-2" aria-hidden="true">
                  {items.map((item, i) => (
                    <RailSegment key={item.id} progress={progress} index={i} n={n} active={i === active} />
                  ))}
                </div>
                <p className="relative z-10 mt-1.5 hidden text-center text-[13px] font-semibold text-slate-500 2xl:block" aria-hidden="true">
                  Question {active + 1} of {n} — keep scrolling
                </p>
              </div>
            </div>
          </div>
          <Sectors />
        </>
      )}
    </section>
  );
}

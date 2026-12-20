import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Check, MessageCircleQuestion, Search } from 'lucide-react';

const PURPLE = '#7C3AED';

const FAQS = [
  {
    q: 'Will our Excel data come into the system?',
    a: 'Yes. Your customer list, stock and old records from Excel are cleaned and moved into the system, so your team starts from day one with the same data.',
    ticks: ['Customer list moved', 'Stock moved', 'Old records kept'],
  },
  {
    q: 'Can our staff learn it easily?',
    a: 'Yes. The screens are made simple, in the words your team already uses. We train your staff and stay available while they get used to it.',
    ticks: ['Simple screens', 'Staff training included', 'Help while learning'],
  },
  {
    q: 'Will it work on mobile?',
    a: 'Yes. Your team can check orders, stock and follow-ups from any phone. No app download is needed — it opens from a link.',
    ticks: ['Works on any phone', 'No download needed', 'Office and godown both'],
  },
  {
    q: 'How will I know the price and time?',
    a: 'First we understand how you work today on one call. Then you get a clear price and time before any work starts. The time for your system is decided after we see your project.',
    ticks: ['Clear price first', 'Time decided per project', 'No surprise charges'],
  },
  {
    q: 'Who owns the code and data?',
    a: 'You do. 100% of the source code and your full business data stay in your name. No monthly rent per staff member, no lock-in.',
    ticks: ['100% code yours', 'Data in your name', 'No per-staff rent'],
  },
  {
    q: 'Will I get support after launch?',
    a: 'Yes. Every system includes a 30-day bug-fix warranty after launch, and our team stays with you for support.',
    ticks: ['30-day warranty', 'Direct support', 'Small changes guided'],
  },
  {
    q: 'Will it be made our way?',
    a: 'Yes. Your rules, approvals and daily steps come first. The software is shaped around how your business actually works — not a ready template you must adjust to.',
    ticks: ['Your rules first', 'Your approvals', 'Zero templates'],
  },
];

const SHORT_Q = ['Excel data?', 'Staff learn?', 'On mobile?', 'Price & time?', 'Code & data?', 'Support?', 'Our way?'] as const;

const SECTORS = [
  'Manufacturers',
  'Traders & distributors',
  'Multi-branch retail',
  'Service & field teams',
  'Construction',
  'Institutes & clinics',
];


const N = FAQS.length;

/* ───────────────────────── scroll helpers (Home Slide5 pattern) ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return useTransform(raw, [0, 0.2, 0.8, 1], [0, 0.08, 0.92, 1]);
}

function SceneLayer({
  progress,
  index,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.16 / N;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.6];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade * 0.6, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -48] : [48, 0, 0, -48]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.96] : [0.96, 1, 1, 0.96]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -5] : [5, 0, 0, -5]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  const local = useLocal(progress, index);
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
    <motion.li className="flex items-center gap-2.5 font-bold text-slate-800" style={{ opacity, x }}>
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: PURPLE }}
      >
        <Check size={14} strokeWidth={3} />
      </span>
      {children}
    </motion.li>
  );
}

function AnswerCard({ faq, p }: { faq: (typeof FAQS)[number]; p?: MotionValue<number> }) {
  return (
    <div className="relative h-full" style={{ perspective: 1200 }}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[1.75rem] bg-purple-200/70"
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-purple-100 bg-white shadow-[0_36px_70px_-30px_rgba(76,29,149,0.45)]">
        <div className="flex items-center gap-2 border-b border-purple-100 bg-purple-50/80 px-5 py-3.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-purple-300" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-purple-200" />
          <span className="ml-2 flex min-w-0 items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">
            <Search size={13} className="shrink-0 text-purple-600" />
            <span className="truncate">{faq.q}</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center px-5 py-5 sm:px-8 sm:py-6">
          <span
            className="inline-block w-fit rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white"
            style={{ backgroundColor: PURPLE }}
          >
            Straight answer
          </span>
          <p className="mt-3.5 text-[17px] font-semibold leading-snug text-slate-800 sm:mt-4 sm:text-xl sm:leading-relaxed">{faq.a}</p>
          <ul className="mt-4 space-y-2 sm:mt-6 sm:space-y-2.5">
            {faq.ticks.map((tick, i) =>
              p ? (
                <Tick key={tick} p={p} index={i}>
                  {tick}
                </Tick>
              ) : (
                <li key={tick} className="flex items-center gap-2.5 font-bold text-slate-800">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: PURPLE }}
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

function RailSegment({ progress, index, active }: { progress: MotionValue<number>; index: number; active: boolean }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{ scaleX: fill, backgroundColor: active ? PURPLE : '#C4B5FD' }}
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
            className="rounded-full border border-purple-200 bg-white px-3.5 py-1.5 text-sm font-bold text-purple-800 shadow-sm"
          >
            {sector}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function SoftwareFaq() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const locals = [
    useLocal(progress, 0),
    useLocal(progress, 1),
    useLocal(progress, 2),
    useLocal(progress, 3),
    useLocal(progress, 4),
    useLocal(progress, 5),
    useLocal(progress, 6),
  ];
  const ghostX = useTransform(progress, [0, 1], ['3%', '-12%']);

  const header = (
    <div className="relative z-10">
      <span className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest text-purple-700">
        Questions, answered straight
      </span>
      <h2
        id="software-faq"
        className="max-w-2xl text-[1.55rem] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
      >
        Ask the system. Get a straight answer.
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-snug text-slate-600 sm:mt-3 sm:text-base sm:leading-relaxed">
        Keep scrolling — each answer opens on the screen, like searching inside your own software.
      </p>
    </div>
  );

  return (
    <section
      aria-labelledby="software-faq"
      className="relative border-t border-purple-100 bg-gradient-to-b from-white to-purple-50/70 text-left"
    >
      {/* prashna-uttar schema shi julte — shabda tasach */}
      <div className="sr-only">
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
            <ul>
              {f.ticks.map((t) => (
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
            <div className="relative z-10 mx-auto max-w-6xl">
              {header}
              <div className="mt-10 space-y-10">
                {FAQS.map((f) => (
                  <div key={f.q} className="grid items-start gap-4 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
                    <h3 className="flex items-center gap-3 text-lg font-extrabold text-slate-950">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: PURPLE }}
                      >
                        <MessageCircleQuestion size={17} />
                      </span>
                      {f.q}
                    </h3>
                    <AnswerCard faq={f} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Sectors />
        </>
      ) : (
        <>
          <div ref={trackRef} className="relative h-[440dvh] lg:h-[480dvh]">
            <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-0 select-none text-[6rem] font-black leading-none tracking-tight text-purple-600/[0.06] sm:text-[9rem]"
                style={{ x: ghostX }}
              >
                ASK
              </motion.div>
              <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[84px] pt-[82px] sm:px-6 sm:pb-12 lg:pt-[92px]">
                {header}

                <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 items-center gap-4 sm:mt-6 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
                  {/* prashna yadi — fakt dakhavayla, click nahi */}
                  <div className="hidden flex-col gap-2 lg:flex" aria-hidden="true">
                    {FAQS.map((item, i) => (
                      <div
                        key={item.q}
                        className={`flex min-h-[52px] items-center gap-3 rounded-2xl border px-4 py-2.5 text-base font-bold transition-all duration-300 ${
                          active === i
                            ? 'border-purple-300 bg-white text-slate-950 shadow-[0_14px_34px_-16px_rgba(124,58,237,0.45)]'
                            : i < active
                              ? 'border-purple-100 bg-white/80 text-slate-500'
                              : 'border-purple-100 bg-white/50 text-slate-400'
                        }`}
                        style={active === i ? { transform: 'translateX(10px)' } : undefined}
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-300"
                          style={{ backgroundColor: active === i ? PURPLE : '#C4B5FD' }}
                        >
                          <MessageCircleQuestion size={16} />
                        </span>
                        {item.q}
                        {i < active && <Check size={17} strokeWidth={3} className="ml-auto shrink-0" style={{ color: PURPLE }} />}
                      </div>
                    ))}
                  </div>

                  {/* mobile: prashna chinh */}
                  <div className="flex flex-wrap gap-1.5 lg:hidden" aria-hidden="true">
                    {FAQS.map((item, i) => (
                      <span
                        key={item.q}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition-colors duration-300 ${
                          active === i
                            ? 'border-transparent text-white'
                            : 'border-purple-200 bg-white/80 text-slate-500'
                        }`}
                        style={active === i ? { backgroundColor: PURPLE } : undefined}
                      >
                        <MessageCircleQuestion size={12} />
                        {SHORT_Q[i]}
                      </span>
                    ))}
                  </div>

                  {/* uttar screen */}
                  <div className="relative h-[356px] min-h-0 sm:h-[440px] lg:h-full lg:max-h-[480px]">
                    {FAQS.map((f, i) => (
                      <SceneLayer key={f.q} progress={progress} index={i}>
                        <AnswerCard faq={f} p={locals[i]} />
                      </SceneLayer>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-4 flex items-center gap-2" aria-hidden="true">
                  {FAQS.map((f, i) => (
                    <RailSegment key={f.q} progress={progress} index={i} active={i === active} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <Sectors />
        </>
      )}
    </section>
  );
}

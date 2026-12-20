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
  BellRing,
  Boxes,
  Check,
  ClipboardList,
  FileSpreadsheet,
  IndianRupee,
  MoonStar,
  PackageCheck,
  ReceiptText,
  Sun,
  Sunrise,
  Sunset,
  Truck,
  X,
} from 'lucide-react';

const PURPLE = '#7C3AED';

const PHASES = [
  {
    id: 'morning',
    time: '9:00 AM',
    label: 'Morning',
    icon: Sunrise,
    title: "Today's follow-ups are ready",
    line: 'Open the system. Who to call today is already listed — no searching in Excel.',
    screenTitle: 'Good morning, Patil Traders',
    screenSub: "Today's follow-up list",
    bg: '#F6F2FE',
    rows: [
      { icon: BellRing, label: 'Shree Constructions', sub: 'Call for cement price', tag: 'Call first' },
      { icon: BellRing, label: 'Metro Distributors', sub: 'Payment follow-up', tag: 'Today' },
      { icon: ClipboardList, label: 'Hotel Sunrise', sub: 'AMC visit to confirm', tag: 'Today' },
    ],
    footer: '3 follow-ups today · nothing forgotten',
    excel: 'Excel: “Whom did we have to call today?”',
    system: 'System: today’s call list is ready at 9 AM.',
  },
  {
    id: 'afternoon',
    time: '1:00 PM',
    label: 'Afternoon',
    icon: Sun,
    title: 'Orders and stock stay in step',
    line: 'Order confirmed? Godown stock updates at the same time. No double entry.',
    screenTitle: 'Orders moving',
    screenSub: 'Order + godown stock, together',
    bg: '#F1EAFC',
    rows: [
      { icon: PackageCheck, label: '100 bags cement', sub: 'Order confirmed · Shree Constructions', tag: 'Done' },
      { icon: Boxes, label: 'Godown stock updated', sub: 'Stock reduced automatically', tag: 'Live' },
      { icon: Truck, label: 'Dispatch planned', sub: 'Vehicle and delivery time noted', tag: 'Ready' },
    ],
    footer: 'Order, stock and dispatch — one entry',
    excel: 'Excel: order in one file, stock in another.',
    system: 'System: one entry updates order and stock.',
  },
  {
    id: 'evening',
    time: '6:00 PM',
    label: 'Evening',
    icon: Sunset,
    title: 'Bills and the day’s report, done',
    line: 'GST bills are ready, payments are tracked, and the day closes cleanly.',
    screenTitle: 'Day closing',
    screenSub: 'GST bills + payments',
    bg: '#FFF3E6',
    rows: [
      { icon: ReceiptText, label: 'GST bills ready', sub: 'Sent and saved with the order', tag: 'Done' },
      { icon: IndianRupee, label: 'Payments tracked', sub: 'Paid and pending — clearly separate', tag: 'Clear' },
      { icon: ClipboardList, label: 'Today’s report', sub: 'Orders done, pending work visible', tag: 'Ready' },
    ],
    footer: 'Evening: orders done, bills done',
    excel: 'Excel: evening means hunting for bills and payments.',
    system: 'System: bills, payments and report in one place.',
  },
  {
    id: 'night',
    time: '9:00 PM',
    label: 'Night',
    icon: MoonStar,
    title: 'Tomorrow is already prepared',
    line: 'Pending follow-ups move to tomorrow’s list. You switch off, the system remembers.',
    screenTitle: 'Tomorrow, prepared',
    screenSub: 'Nothing left only in someone’s head',
    bg: '#ECEBFB',
    rows: [
      { icon: BellRing, label: 'Tomorrow’s follow-ups', sub: 'Pending calls carried forward', tag: 'Set' },
      { icon: Boxes, label: 'Low-stock alert', sub: 'Reorder before stock finishes', tag: 'Alert' },
      { icon: Check, label: 'Data safe in your name', sub: 'Code and data stay yours', tag: 'Safe' },
    ],
    footer: 'Close the day. Tomorrow starts ready.',
    excel: 'Excel: tomorrow depends on memory.',
    system: 'System: tomorrow’s list is ready tonight.',
  },
] as const;

const N = PHASES.length;

/* ───────────────────────── scroll helpers (Home Slide3 pattern) ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return useTransform(raw, [0, 0.18, 0.82, 1], [0, 0.05, 0.95, 1]);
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
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -56] : [56, 0, 0, -56]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.95] : [0.95, 1, 1, 0.95]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -6] : [6, 0, 0, -6]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  const local = useLocal(progress, index);
  const driftY = useTransform(local, [0, 1], [8, -6]);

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

/** Aakashacha rang: pratyek velesathi ek thar, opacity var halu badalto. */
function SkyLayer({ progress, index, color }: { progress: MotionValue<number>; index: number; color: string }) {
  const start = index / N;
  const end = (index + 1) / N;
  const opacity = useTransform(
    progress,
    index === 0 ? [0, end - 0.04, end + 0.04] : index === N - 1 ? [start - 0.04, start + 0.04, 1] : [start - 0.04, start + 0.04, end - 0.04, end + 0.04],
    index === 0 ? [1, 1, 0] : index === N - 1 ? [0, 1, 1] : [0, 1, 1, 0],
  );
  return <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundColor: color, opacity }} />;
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

/* ───────────────────────── phase scene ───────────────────────── */

function PhaseScene({ phase }: { phase: (typeof PHASES)[number] }) {
  return (
    <div className="grid h-full grid-cols-1 items-center gap-3 sm:gap-5 lg:grid-cols-2 lg:gap-10">
      {/* left: vel + arth */}
      <div className="min-w-0">
        <div className="flex items-center gap-4 sm:gap-5">
          <div>
            <p className="text-3xl font-black leading-none tracking-tight text-slate-950 sm:text-4xl" style={{ color: '#020617' }}>
              {phase.time}
            </p>
            <p className="mt-1 text-xs font-extrabold uppercase tracking-widest sm:text-sm" style={{ color: PURPLE }}>
              {phase.label}
            </p>
          </div>
          <span
            className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg sm:h-14 sm:w-14"
            style={{ backgroundColor: phase.id === 'night' ? '#312E81' : phase.id === 'evening' ? '#F97316' : PURPLE }}
          >
            <phase.icon size={24} />
          </span>
        </div>
        <h3 className="mt-2.5 text-xl font-extrabold leading-snug text-slate-950 sm:mt-4 sm:text-[1.65rem]">{phase.title}</h3>
        <p className="mt-1.5 max-w-lg text-sm font-medium leading-snug text-slate-600 sm:mt-3 sm:text-lg sm:leading-relaxed">
          {phase.line}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/70 p-3 sm:p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-500 sm:text-xs">
              <FileSpreadsheet size={14} className="text-emerald-600" /> Excel way
            </p>
            <p className="mt-1.5 flex items-start gap-1.5 text-[12px] font-semibold leading-snug text-slate-600 sm:mt-2 sm:text-[15px] sm:leading-relaxed">
              <X size={15} className="mt-0.5 shrink-0 text-red-500" strokeWidth={3} /> {phase.excel}
            </p>
          </div>
          <div className="rounded-2xl border-2 bg-white p-3 shadow-lg sm:p-4" style={{ borderColor: PURPLE }}>
            <p className="text-[10px] font-extrabold uppercase tracking-widest sm:text-xs" style={{ color: PURPLE }}>
              Your system
            </p>
            <p className="mt-1.5 flex items-start gap-1.5 text-[12px] font-bold leading-snug text-slate-900 sm:mt-2 sm:text-[15px] sm:leading-relaxed">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: PURPLE }}>
                <Check size={12} strokeWidth={3.5} />
              </span>
              {phase.system}
            </p>
          </div>
        </div>
      </div>

      {/* right: screen poster */}
      <div className="relative mx-auto w-full min-w-0 max-w-[520px]">
        <span className="absolute -top-3 right-2 z-20 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          Demo preview
        </span>
        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-3xl" style={{ backgroundColor: PURPLE, opacity: 0.22 }} />
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_36px_70px_-28px_rgba(76,29,149,0.45)]">
          <div className="flex items-center justify-between px-4 py-2.5 sm:px-5 sm:py-3" style={{ backgroundColor: PURPLE }}>
            <div className="min-w-0">
              <p className="truncate text-base font-extrabold leading-tight sm:text-lg" style={{ color: '#FFFFFF' }}>
                {phase.screenTitle}
              </p>
              <p className="truncate text-[12px] font-semibold sm:text-[13px]" style={{ color: 'rgba(255,255,255,0.85)' }}>
                {phase.screenSub}
              </p>
            </div>
            <span className="ml-3 shrink-0 rounded-full bg-white/20 px-3 py-1.5 text-[12px] font-extrabold text-white sm:text-[13px]">
              {phase.time}
            </span>
          </div>
          <div className="space-y-2 px-3.5 py-2.5 sm:space-y-2.5 sm:px-4 sm:py-3.5">
            {phase.rows.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 bg-[#FAF8FF] px-3 py-1.5 sm:px-3.5 sm:py-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white sm:h-10 sm:w-10" style={{ backgroundColor: PURPLE }}>
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-extrabold leading-tight text-slate-950 sm:text-[15px]">{row.label}</span>
                    <span className="block truncate text-[11px] font-medium leading-tight text-slate-500 sm:text-[13px]">{row.sub}</span>
                  </span>
                  <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white" style={{ backgroundColor: PURPLE }}>
                    {row.tag}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="border-t border-slate-100 px-4 py-2 sm:px-5 sm:py-2.5">
            <p className="flex items-center gap-2 text-[13px] font-extrabold leading-tight text-slate-800 sm:text-sm">
              <Check size={16} strokeWidth={3} style={{ color: PURPLE }} /> {phase.footer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function SoftwareDay() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  // Surya arc var firto — fakt scroll var, mage scroll kela ki mage yeto.
  const sunX = useTransform(progress, [0, 1], ['-36vw', '36vw']);
  const sunY = useTransform(progress, [0, 0.33, 0.66, 1], [14, -18, 8, 30]);
  const sunRotate = useTransform(progress, [0, 1], [-30, 40]);
  const sunOpacity = useTransform(progress, [0.72, 0.84], [1, 0]);
  const moonOpacity = useTransform(progress, [0.72, 0.84], [0, 1]);
  const clockRotate = useTransform(progress, [0, 0.33, 0.66, 1], [270, 390, 540, 630]);
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);

  const header = (
    <div className="relative z-10">
      <span className="block text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
        Your day, with the system
      </span>
      <h2 className="mt-2 max-w-3xl text-[1.4rem] font-extrabold leading-tight tracking-tight text-slate-950 sm:mt-2 sm:text-[2rem]">
        Morning: today’s follow-ups. <span style={{ color: PURPLE }}>Evening: orders done.</span>
      </h2>
      <p className="mt-1.5 hidden max-w-3xl text-base font-medium leading-relaxed text-slate-600 sm:block">
        Just keep scrolling. Watch one working day change — the screen changes with the clock.
      </p>
    </div>
  );

  return (
    <section
      id="software-day"
      className="relative scroll-mt-20 text-left"
      aria-label="How your working day changes with business software"
    >
      <div className="sr-only">
        <p>Just keep scrolling. Watch one working day change — the screen changes with the clock.</p>
        {PHASES.map((p) => (
          <div key={p.id}>
            <h3>
              {p.label}<span className="hidden sm:inline"> {p.time}</span>: {p.title}
            </h3>
            <p>{p.line}</p>
            <p>{p.excel}</p>
            <p>{p.system}</p>
            <ul>
              {p.rows.map((r) => (
                <li key={r.label}>
                  {r.label} — {r.sub} ({r.tag})
                </li>
              ))}
            </ul>
            <p>{p.footer}</p>
          </div>
        ))}
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-20" style={{ backgroundColor: PHASES[0].bg }}>
          <div className="relative z-10 mx-auto max-w-6xl">
            {header}
            <div className="mt-10 space-y-14">
              {PHASES.map((p) => (
                <div key={p.id} className="rounded-[28px] p-5 ring-1 ring-purple-100 sm:p-7" style={{ backgroundColor: p.bg }}>
                  <PhaseScene phase={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[300dvh] lg:h-[340dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            {PHASES.map((p, i) => (
              <SkyLayer key={p.id} progress={progress} index={i} color={p.bg} />
            ))}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 top-10 select-none whitespace-nowrap text-[100px] font-black leading-none tracking-tight text-[#7C3AED]/[0.06] sm:text-[170px]"
              style={{ x: ghostX }}
            >
              ONE DAY
            </motion.div>

            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[84px] pt-[82px] sm:px-6 sm:pb-14 lg:pt-[92px]">
              {header}

              {/* surya arc */}
              <div className="relative mt-2 h-[44px] sm:mt-3 sm:h-[58px]" aria-hidden="true">
                <svg viewBox="0 0 1000 90" className="mx-auto h-full w-full max-w-3xl" preserveAspectRatio="none">
                  <path d="M40 82 Q500 -70 960 82" fill="none" stroke="#DDD0F7" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
                </svg>
                <motion.div
                  className="absolute left-1/2 top-1/2 flex h-11 w-11 items-center justify-center rounded-full shadow-lg sm:h-12 sm:w-12"
                  style={{ x: sunX, y: sunY, rotate: sunRotate, translateX: '-50%', translateY: '-50%' }}
                >
                  <motion.span
                    className="absolute inset-0 flex items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: '#F97316', opacity: sunOpacity, boxShadow: '0 14px 30px -10px rgba(249,115,22,0.8)' }}
                  >
                    <Sun size={22} />
                  </motion.span>
                  <motion.span
                    className="absolute inset-0 flex items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: '#312E81', opacity: moonOpacity, boxShadow: '0 14px 30px -10px rgba(49,46,129,0.8)' }}
                  >
                    <MoonStar size={22} />
                  </motion.span>
                </motion.div>
                {/* ghadyal: vel scroll var firte */}
                <div className="absolute right-0 top-0 hidden h-12 w-12 -translate-y-1/4 rounded-full border-4 border-white bg-white shadow-[0_24px_45px_-22px_rgba(76,29,149,.55)] ring-1 ring-slate-200 lg:block">
                  {[0, 90, 180, 270].map((deg) => (
                    <span
                      key={deg}
                      className="absolute left-1/2 top-1/2 h-2 w-1 rounded bg-slate-300"
                      style={{ transform: `translate(-50%,-50%) rotate(${deg}deg) translateY(-18px)` }}
                    />
                  ))}
                  <motion.span
                    className="absolute left-1/2 top-1/2 h-4 w-[5px] origin-bottom rounded-full"
                    style={{ backgroundColor: PURPLE, x: '-50%', y: '-100%', rotate: clockRotate }}
                  />
                  <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900" />
                </div>
                {/* velanche chinh — fakt dakhavayla, button nahi */}
                <div className="absolute inset-x-0 bottom-0 flex justify-between">
                  {PHASES.map((p, i) => (
                    <span
                      key={p.id}
                      className={`whitespace-nowrap text-[10px] font-extrabold uppercase tracking-wider sm:text-xs transition-colors duration-300 sm:text-xs ${
                        i === active ? '' : 'text-slate-400'
                      }`}
                      style={i === active ? { color: PURPLE } : undefined}
                    >
                      {p.label}<span className="hidden sm:inline"> {p.time}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* scene thar */}
              <div className="relative mt-2 min-h-0 flex-1 sm:mt-4">
                {PHASES.map((p, i) => (
                  <SceneLayer key={p.id} progress={progress} index={i}>
                    <PhaseScene phase={p} />
                  </SceneLayer>
                ))}
              </div>

              <div className="relative z-10 mt-3 flex items-center gap-2" aria-hidden="true">
                {PHASES.map((p, i) => (
                  <RailSegment key={p.id} progress={progress} index={i} active={i === active} />
                ))}
              </div>
              <p className="relative z-10 mt-2 hidden text-center text-sm font-semibold text-slate-500 sm:block" aria-hidden="true">
                {PHASES[active].label} · {active + 1} of {N} — scroll to move through the day
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

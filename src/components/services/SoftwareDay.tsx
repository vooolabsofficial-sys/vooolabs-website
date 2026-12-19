import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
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
const EASING = [0.22, 1, 0.36, 1] as const;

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
    sunAngle: -52,
    clockAngle: 270,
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
    sunAngle: 0,
    clockAngle: 30,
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
    sunAngle: 52,
    clockAngle: 180,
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
    sunAngle: 78,
    clockAngle: 270,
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

export default function SoftwareDay() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const phase = PHASES[active];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.45'],
  });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce || manual) return;
    const idx = Math.min(PHASES.length - 1, Math.max(0, Math.floor(v * PHASES.length)));
    setActive((a) => (a === idx ? a : idx));
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [4, 12]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, 1]), { stiffness: 120, damping: 16 });
  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const pick = (i: number) => {
    setActive(i);
    setManual(true);
  };

  return (
    <motion.section
      ref={sectionRef}
      id="software-day"
      className="relative scroll-mt-20 overflow-hidden py-16 text-left sm:py-20"
      aria-label="How your working day changes with business software"
      animate={{ backgroundColor: phase.bg }}
      transition={{ duration: reduce ? 0 : 0.8, ease: EASING }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-8 select-none text-[110px] font-black leading-none tracking-tight text-[#7C3AED]/[0.06] sm:text-[170px]"
      >
        ONE DAY
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <span className="block text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
          Your day, with the system
        </span>
        <h2 className="mt-2.5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Morning: today’s follow-ups. <span style={{ color: PURPLE }}>Evening: orders done.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
          Scroll, or tap a time. Watch one working day change — the screen changes with the clock.
        </p>

        {/* sun arc + time tabs */}
        <div className="relative mt-10">
          <svg viewBox="0 0 1000 90" className="mx-auto hidden w-full max-w-3xl sm:block" aria-hidden="true">
            <path d="M40 82 Q500 -70 960 82" fill="none" stroke="#DDD0F7" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          </svg>
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-lg sm:flex"
            style={{ backgroundColor: active === 3 ? '#312E81' : '#F97316' }}
            animate={
              reduce
                ? undefined
                : {
                    x: `calc(-50% + ${phase.sunAngle * 6.2}px)`,
                    y: active === 1 ? -14 : active === 3 ? 26 : 8,
                    rotate: phase.sunAngle / 2,
                  }
            }
            transition={{ duration: 0.8, ease: EASING }}
          >
            {active === 3 ? <MoonStar size={22} /> : <Sun size={22} />}
          </motion.div>

          <div className="relative z-10 flex flex-wrap justify-center gap-2.5 pt-2 sm:pt-10" role="tablist" aria-label="Times of day">
            {PHASES.map((p, i) => {
              const Icon = p.icon;
              const isActive = i === active;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => pick(i)}
                  className={`flex min-h-[56px] items-center gap-2.5 rounded-2xl border-2 px-4 text-left transition-all ${
                    isActive ? 'border-transparent text-white shadow-xl' : 'border-slate-200 bg-white text-slate-800 hover:border-[#C4B5FD]'
                  }`}
                  style={isActive ? { backgroundColor: PURPLE, boxShadow: '0 18px 34px -16px rgba(124,58,237,.7)' } : undefined}
                >
                  <Icon size={19} style={isActive ? undefined : { color: PURPLE }} />
                  <span>
                    <span className="block text-[15px] font-extrabold leading-tight">{p.label}</span>
                    <span className={`block text-[12px] font-bold ${isActive ? 'text-white/85' : 'text-slate-500'}`}>{p.time}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* left copy + clock */}
          <div className="min-w-0">
            <div className="flex items-center gap-5">
              <div className="relative h-28 w-28 shrink-0 rounded-full border-4 border-white bg-white shadow-[0_24px_45px_-22px_rgba(76,29,149,.55)] ring-1 ring-slate-200" aria-hidden="true">
                {[0, 90, 180, 270].map((deg) => (
                  <span
                    key={deg}
                    className="absolute left-1/2 top-1/2 h-2 w-1 rounded bg-slate-300"
                    style={{ transform: `translate(-50%,-50%) rotate(${deg}deg) translateY(-44px)` }}
                  />
                ))}
                <motion.span
                  className="absolute left-1/2 top-1/2 h-9 w-[5px] origin-bottom rounded-full"
                  style={{ backgroundColor: PURPLE, x: '-50%', y: '-100%' }}
                  animate={{ rotate: phase.clockAngle }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: EASING }}
                />
                <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900" />
              </div>
              <div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={phase.id + '-time'}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASING }}
                    className="text-4xl font-black tracking-tight text-slate-950"
                  >
                    {phase.time}
                  </motion.p>
                </AnimatePresence>
                <p className="text-sm font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
                  {phase.label}
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={phase.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASING }}
              >
                <h3 className="mt-6 text-2xl font-extrabold leading-snug text-slate-950 sm:text-3xl">{phase.title}</h3>
                <p className="mt-3 max-w-lg text-base font-medium leading-relaxed text-slate-600 sm:text-lg">{phase.line}</p>
              </motion.div>
            </AnimatePresence>

            {/* Excel vs system */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-slate-500">
                  <FileSpreadsheet size={14} className="text-emerald-600" /> Excel way
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={phase.id + '-excel'}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 flex items-start gap-2 text-[15px] font-semibold leading-relaxed text-slate-600"
                  >
                    <X size={16} className="mt-0.5 shrink-0 text-red-500" strokeWidth={3} /> {phase.excel}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="rounded-2xl border-2 bg-white p-4 shadow-lg" style={{ borderColor: PURPLE }}>
                <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
                  Your system
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={phase.id + '-system'}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 flex items-start gap-2 text-[15px] font-bold leading-relaxed text-slate-900"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: PURPLE }}>
                      <Check size={12} strokeWidth={3.5} />
                    </span>
                    {phase.system}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* right 3D screen poster */}
          <div
            ref={stageRef}
            onMouseMove={onMouseMove}
            className="relative mx-auto w-full min-w-0 max-w-[520px]"
            style={{ perspective: 1200 }}
          >
            <span className="absolute -top-3 right-2 z-20 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Demo preview
            </span>
            <motion.div style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }} className="relative">
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-3xl" style={{ backgroundColor: PURPLE, opacity: 0.22 }} />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_36px_70px_-28px_rgba(76,29,149,0.45)]">
                <div className="flex items-center justify-between px-5 py-4 text-white" style={{ backgroundColor: PURPLE }}>
                  <div className="min-w-0">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={phase.id + '-head'}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: EASING }}
                      >
                        <p className="truncate text-lg font-extrabold leading-tight text-white">{phase.screenTitle}</p>
                        <p className="text-[13px] font-semibold text-white/80">{phase.screenSub}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <span className="ml-3 shrink-0 rounded-full bg-white/20 px-3 py-1.5 text-[13px] font-extrabold">{phase.time}</span>
                </div>

                <div className="space-y-2.5 px-4 py-4">
                  <AnimatePresence mode="wait">
                    <motion.div key={phase.id + '-rows'} className="space-y-2.5">
                      {phase.rows.map((row, i) => {
                        const Icon = row.icon;
                        return (
                          <motion.div
                            key={row.label}
                            initial={reduce ? false : { opacity: 0, x: 34, rotate: 1.5 }}
                            animate={{ opacity: 1, x: 0, rotate: 0 }}
                            exit={reduce ? undefined : { opacity: 0, x: -24 }}
                            transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.14, ease: EASING }}
                            className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 bg-[#FAF8FF] px-3.5 py-3"
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{ backgroundColor: PURPLE }}>
                              <Icon size={19} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-extrabold text-slate-950">{row.label}</span>
                              <span className="block truncate text-[13px] font-medium text-slate-500">{row.sub}</span>
                            </span>
                            <motion.span
                              initial={reduce ? false : { scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 320, damping: 15, delay: reduce ? 0 : 0.25 + i * 0.14 }}
                              className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white"
                              style={{ backgroundColor: PURPLE }}
                            >
                              {row.tag}
                            </motion.span>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="border-t border-slate-100 px-5 py-3.5">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={phase.id + '-foot'}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: EASING }}
                      className="flex items-center gap-2 text-sm font-extrabold text-slate-800"
                    >
                      <Check size={16} strokeWidth={3} style={{ color: PURPLE }} /> {phase.footer}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: PURPLE }}
                animate={{ width: `${((active + 1) / PHASES.length) * 100}%` }}
                transition={{ duration: reduce ? 0 : 0.6, ease: EASING }}
              />
            </div>
            <p className="mt-2.5 text-center text-sm font-semibold text-slate-500">
              {phase.label} · {active + 1} of {PHASES.length} — scroll or tap the next time
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

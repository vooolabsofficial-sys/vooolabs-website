import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  BellRing,
  Boxes,
  Check,
  Clock3,
  Factory,
  FileSpreadsheet,
  KeyRound,
  PackageCheck,
  ReceiptText,
  Store,
  Truck,
  UserPlus,
  Users,
  Wrench,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const PURPLE = '#7C3AED';

const BUSINESSES = [
  {
    id: 'trader',
    label: 'Trader / Wholesaler',
    icon: Truck,
    name: 'Patil Traders',
    customer: 'Shree Constructions',
    item: '100 bags cement',
    stock: 'Godown stock updated',
    bill: 'GST bill ready',
  },
  {
    id: 'factory',
    label: 'Manufacturer',
    icon: Factory,
    name: 'Sahyadri Industries',
    customer: 'Metro Distributors',
    item: '500 units order',
    stock: 'Raw material checked',
    bill: 'Dispatch + GST bill',
  },
  {
    id: 'retail',
    label: 'Retail / Branches',
    icon: Store,
    name: 'City Mart Stores',
    customer: 'Walk-in customer',
    item: 'Repeat order placed',
    stock: 'Branch stock synced',
    bill: 'Bill printed',
  },
  {
    id: 'service',
    label: 'Service Team',
    icon: Wrench,
    name: 'QuickFix Services',
    customer: 'Hotel Sunrise',
    item: 'AMC visit booked',
    stock: 'Spare parts reserved',
    bill: 'GST invoice sent',
  },
] as const;

const STEPS = [
  { icon: UserPlus, title: 'Customer saved', line: 'Name, number and need — in one place, not lost in Excel.' },
  { icon: BellRing, title: 'Reminder comes', line: 'Follow-up on time. No customer forgotten.' },
  { icon: PackageCheck, title: 'Order + stock done', line: 'Order confirmed, godown stock updates itself.' },
  { icon: ReceiptText, title: 'GST bill ready', line: 'Bill in one click, record safe forever.' },
] as const;

const FACTS = [
  { icon: Clock3, text: 'Time decided per project' },
  { icon: KeyRound, text: '100% code & data in your name' },
  { icon: FileSpreadsheet, text: 'Excel to system, step by step' },
] as const;

const N = BUSINESSES.length;

/* ───────────────────────── scroll helpers (Home Slide3 pattern) ───────────────────────── */

/** Local 0→1 progress inside one scene's slice, with a hold plateau. */
function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return useTransform(raw, [0, 0.18, 0.82, 1], [0, 0.05, 0.95, 1]);
}

/** One scene layer: scroll in → hold readable → scroll out. Transform/opacity only. */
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

/* ───────────────────────── dashboard poster ───────────────────────── */

function Poster({ biz, lit }: { biz: (typeof BUSINESSES)[number]; lit: number }) {
  const rows = [
    { icon: Users, label: biz.customer, sub: 'Customer saved with number' },
    { icon: BellRing, label: 'Follow-up reminder', sub: 'Call today — price asked yesterday' },
    { icon: PackageCheck, label: biz.item, sub: biz.stock },
    { icon: ReceiptText, label: biz.bill, sub: 'Record saved, payment tracked' },
  ];
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_36px_70px_-28px_rgba(76,29,149,0.45)]">
      <div className="flex shrink-0 items-center justify-between px-4 py-2 text-white sm:px-5 sm:py-3" style={{ backgroundColor: PURPLE }}>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest sm:text-[11px]" style={{ color: 'rgba(255,255,255,0.75)' }}>VOOO LABS · Software</p>
          <p className="truncate text-base font-extrabold leading-tight sm:text-lg" style={{ color: '#FFFFFF' }}>{biz.name}</p>
        </div>
        <span className="ml-3 shrink-0 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold">TODAY</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-1 px-3.5 py-2 sm:gap-2 sm:px-4 sm:py-3">
        {rows.map((row, i) => {
          const Icon = row.icon;
          const on = i < lit;
          const current = i === lit - 1;
          return (
            <div
              key={row.label}
              className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-1 sm:px-3.5 sm:py-2 ${current ? 'bg-[#F3EEFE]' : 'bg-white'}`}
              style={{ borderColor: current ? PURPLE : '#E2E8F0', opacity: on ? 1 : 0.32 }}
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-white sm:h-10 sm:w-10"
                style={{ backgroundColor: on ? PURPLE : '#CBD5E1' }}
              >
                <Icon size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-extrabold leading-tight text-slate-950 sm:text-[15px]">{row.label}</span>
                <span className="block truncate text-[11px] leading-tight text-slate-500 sm:text-[13px]">{row.sub}</span>
              </span>
              {on && (
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: PURPLE }}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className="shrink-0 border-t border-slate-100 px-4 py-1.5 sm:px-5 sm:py-2.5">
        <p className="text-[12px] font-bold leading-tight text-slate-800 sm:text-sm">
          {STEPS[lit - 1].title} — <span className="font-semibold text-slate-500">{STEPS[lit - 1].line}</span>
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function SoftwareHero() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila scene purna dislyavarach pudhe sarakto.
  const progress = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  // Excel gondhal mage sarakto, dashboard samor yeto — fakt scroll var.
  const excelOpacity = useTransform(progress, [0, 0.5], [1, 0.45]);
  const excelX = useTransform(progress, [0, 0.5], [8, -30]);
  const excelRotate = useTransform(progress, [0, 0.5], [-6, -14]);
  const excelScale = useTransform(progress, [0, 0.5], [1, 0.88]);
  const stageRotateY = useTransform(progress, [0, 1], [9, 2]);
  const stageScale = useTransform(progress, [0, 1], [0.97, 1.01]);
  const ghostX = useTransform(progress, [0, 1], ['1.5%', '-1.5%']);

  const whatsappMessage = encodeURIComponent(
    'Hello VOOO LABS, I want business software (CRM / ERP / inventory / GST billing) for my business. Please share price and time.',
  );

  const copy = (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          <span>All Services</span>
        </Link>
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white sm:text-xs"
          style={{ backgroundColor: PURPLE }}
        >
          <Boxes size={13} /> Business Software · CRM / ERP
        </span>
      </div>
      <h1 className="mt-3 text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-slate-950 sm:mt-4 sm:text-5xl lg:text-[3.4rem]">
        Stop losing customers <span style={{ color: PURPLE }}>in Excel.</span>
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-snug sm:mt-4 sm:text-lg sm:leading-relaxed text-slate-600">
        One simple system for your daily work — customers, follow-up reminders, orders, stock and GST
        bills. Built around how your business actually works.
      </p>
    </>
  );

  const chips = (
    <div className="mt-2 sm:mt-6" aria-hidden="true">
      <p className="hidden text-sm font-bold text-slate-900 sm:block">
        See it for your business <span className="font-semibold text-slate-500">— just keep scrolling</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-2.5 sm:gap-2">
        {BUSINESSES.map((b, i) => {
          const Icon = b.icon;
          const on = reduce || i === active;
          return (
            <span
              key={b.id}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border-2 px-2.5 text-xs font-bold transition-colors duration-300 sm:min-h-[44px] sm:px-3.5 sm:text-sm ${
                on ? 'border-transparent text-white shadow-lg' : 'border-slate-300 bg-white text-slate-700'
              }`}
              style={on ? { backgroundColor: PURPLE, boxShadow: '0 10px 24px -10px rgba(124,58,237,.65)' } : undefined}
            >
              <Icon size={15} /> {b.label}
            </span>
          );
        })}
      </div>
    </div>
  );

  const actions = (
    <>
      <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-7">
        <a
          href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0A0F1E] px-5 text-[15px] font-bold text-white shadow-xl transition-transform hover:-translate-y-0.5 sm:min-h-[54px] sm:px-6 sm:text-base"
        >
          Ask price &amp; time on WhatsApp
        </a>
        <a
          href="#software-included"
          className="hidden min-h-[54px] items-center gap-1.5 rounded-full border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-900 transition-colors hover:border-slate-500 sm:inline-flex"
        >
          See what it does <ArrowDown size={16} />
        </a>
      </div>
      <p className="mt-2.5 flex max-w-xl items-start gap-1.5 text-[13px] font-semibold leading-snug text-slate-600 sm:mt-4 sm:text-sm">
        <ReceiptText size={15} className="mt-0.5 shrink-0" style={{ color: PURPLE }} />
        <span>GST billing for your business. VOOO LABS is Non-GST — a proper bill is given.</span>
      </p>
      <ul className="mt-4 hidden flex-wrap gap-x-5 gap-y-2 sm:flex">
        {FACTS.map((f) => {
          const Icon = f.icon;
          return (
            <li key={f.text} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Icon size={15} style={{ color: PURPLE }} /> {f.text}
            </li>
          );
        })}
      </ul>
    </>
  );

  return (
    <section className="relative bg-[#F6F2FE] text-left" aria-label="Business Software overview">
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        <p>
          One simple system for your daily work — customers, follow-up reminders, orders, stock and GST
          bills. Built around how your business actually works.
        </p>
        {BUSINESSES.map((b) => (
          <p key={b.id}>
            {b.label}: {b.name} — {b.customer}, {b.item}, {b.stock}, {b.bill}.
          </p>
        ))}
        <ul>
          {STEPS.map((s) => (
            <li key={s.title}>
              {s.title}: {s.line}
            </li>
          ))}
          {FACTS.map((f) => (
            <li key={f.text}>{f.text}</li>
          ))}
        </ul>
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
            <div>
              {copy}
              {chips}
              {actions}
            </div>
            <div className="relative mx-auto w-full max-w-[520px]">
              <span className="absolute -top-3 right-2 z-20 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Demo preview
              </span>
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-3xl" style={{ backgroundColor: PURPLE, opacity: 0.25 }} />
              <div className="relative">
                <Poster biz={BUSINESSES[0]} lit={4} />
              </div>
            </div>
          </div>
          <div className="relative z-10 mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESSES.map((b) => (
              <div key={b.id} className="rounded-3xl border border-purple-100 bg-white p-5 shadow-[0_20px_40px_-26px_rgba(76,29,149,0.5)]">
                <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>{b.label}</p>
                <p className="mt-1.5 text-lg font-extrabold text-slate-950">{b.name}</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">
                  {b.customer} · {b.item} · {b.stock} · {b.bill}
                </p>
              </div>
            ))}
          </div>
          <ol className="relative z-10 mx-auto mt-6 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-5 ring-1 ring-purple-100">
                <p className="text-sm font-extrabold" style={{ color: PURPLE }}>Step {i + 1}</p>
                <p className="mt-1 font-extrabold text-slate-950">{s.title}</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[255dvh] lg:h-[290dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-24 select-none whitespace-nowrap text-[13vw] font-black leading-none tracking-tight text-[#7C3AED]/[0.06] sm:text-[130px]"
              style={{ x: ghostX }}
            >
              SYSTEM
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: 'radial-gradient(720px circle at 85% 15%, rgba(124,58,237,0.10), transparent 62%)' }}
            />
            <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 content-center gap-3 px-5 pb-[78px] pt-[74px] sm:gap-4 sm:px-6 sm:pb-8 lg:grid-cols-2 lg:gap-x-8 lg:pt-[100px]">
              <div className="min-w-0">
                {copy}
                <div className="hidden lg:block">{chips}</div>
                <div className="hidden lg:block">{actions}</div>
              </div>

              {/* scene: Excel gondhal → swachha dashboard */}
              <div className="relative mx-auto w-full max-w-[520px] lg:row-span-2" style={{ perspective: 1200 }}>
                <span className="absolute -top-3 right-2 z-30 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Demo preview
                </span>
                <motion.div
                  aria-hidden="true"
                  className="absolute -left-1 top-8 z-0 w-32 sm:w-44 rounded-xl border border-slate-300 bg-white p-2.5 shadow-md sm:-left-8 sm:w-44"
                  style={{ opacity: excelOpacity, x: excelX, rotate: excelRotate, scale: excelScale }}
                >
                  <p className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
                    <FileSpreadsheet size={12} className="text-emerald-600" /> customers_final_v7.xlsx
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {[0, 1, 2, 3].map((r) => (
                      <div key={r} className="flex gap-1">
                        <span className="h-2.5 flex-1 rounded bg-slate-200" />
                        <span className="h-2.5 w-10 rounded bg-slate-200" />
                        <span className="h-2.5 w-7 rounded bg-red-200" />
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] font-bold text-red-500">Follow-up missed ✕</p>
                  <span className="absolute inset-x-2 top-1/2 h-[3px] -rotate-6 rounded bg-red-400/70" />
                </motion.div>

                <motion.div
                  className="relative z-10 ml-auto h-[306px] w-[86%] sm:h-[430px] sm:w-[84%]"
                  style={{ rotateY: stageRotateY, scale: stageScale, transformStyle: 'preserve-3d' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-3xl"
                    style={{ backgroundColor: PURPLE, opacity: 0.25 }}
                  />
                  {BUSINESSES.map((b, i) => (
                    <SceneLayer key={b.id} progress={progress} index={i}>
                      <Poster biz={b} lit={i + 1} />
                    </SceneLayer>
                  ))}
                </motion.div>

                <div className="relative z-10 mt-4 flex items-center gap-2" aria-hidden="true">
                  {BUSINESSES.map((b, i) => (
                    <RailSegment key={b.id} progress={progress} index={i} active={i === active} />
                  ))}
                </div>
                <p className="relative z-10 mt-2 hidden text-center text-[13px] font-semibold text-slate-500 sm:block" aria-hidden="true">
                  {BUSINESSES[active].label} · {active + 1} of {N} — scroll to build the system
                </p>
              </div>

              <div className="min-w-0 lg:hidden">
                {chips}
                {actions}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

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
  Check,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  HeartPulse,
  KeyRound,
  LayoutDashboard,
  MessageCircle,
  Smartphone,
  Truck,
  Wrench,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const INDIGO = '#5B5BD6';
const INDIGO_SOFT = '#EEEEFC';

const BUSINESSES = [
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    icon: HeartPulse,
    name: 'CarePoint Clinic',
    user: 'Ramesh Patil',
    item: 'Blood test report',
    stages: ['Booked', 'Sample taken', 'Report ready'],
    doc: 'Blood report.pdf',
    alert: 'Your report is ready. Tap to download.',
    owner: 'Today: 18 bookings, 6 reports sent',
  },
  {
    id: 'service',
    label: 'Service / Repair',
    icon: Wrench,
    name: 'QuickFix Services',
    user: 'Sneha Deshmukh',
    item: 'AC repair job',
    stages: ['Booked', 'Technician on the way', 'Work done'],
    doc: 'Service bill.pdf',
    alert: 'Your AC repair is done. Bill is in your login.',
    owner: 'Today: 12 jobs, 9 completed',
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    icon: GraduationCap,
    name: 'Bright Future Classes',
    user: 'Aarav Sharma',
    item: 'Class 10 — Maths batch',
    stages: ['Admission done', 'Fees paid', 'Test result out'],
    doc: 'Fee receipt.pdf',
    alert: 'Test result is out. See it in your login.',
    owner: 'This month: fees, batches, results — one screen',
  },
  {
    id: 'dealer',
    label: 'Dealer / Distributor',
    icon: Truck,
    name: 'Patil Traders',
    user: 'Shree Constructions',
    item: 'Order #1042 — cement',
    stages: ['Order placed', 'Loaded in truck', 'Delivered'],
    doc: 'GST invoice.pdf',
    alert: 'Your order is delivered. Invoice is ready.',
    owner: 'Today: 7 dealer orders, all tracked',
  },
] as const;

const STEPS = [
  { icon: KeyRound, short: 'Login', title: 'Customer logs in', line: 'One link, mobile number, OTP. No app to download.' },
  { icon: Clock3, short: 'Status', title: 'Status moves itself', line: 'Customer sees progress — no “what is my status?” calls.' },
  { icon: FileText, short: 'Documents', title: 'Documents in one place', line: 'Reports, receipts and bills stay inside their login.' },
  { icon: BellRing, short: 'Alert', title: 'WhatsApp alert goes', line: 'Ready means the customer hears it from you first.' },
] as const;

const FACTS = [
  { icon: Clock3, text: 'Time decided per project' },
  { icon: Smartphone, text: 'No app download for customers' },
  { icon: KeyRound, text: '100% code in your name' },
] as const;

const N = BUSINESSES.length;

/* ───────────────────────── scroll helpers (Home pattern) ───────────────────────── */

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
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -52] : [52, 0, 0, -52]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.95] : [0.95, 1, 1, 0.95]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -6] : [6, 0, 0, -6]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  const local = useLocal(progress, index);
  const driftY = useTransform(local, [0, 1], [7, -5]);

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
        style={{ scaleX: fill, backgroundColor: active ? INDIGO : '#B9B9EF' }}
      />
    </span>
  );
}

/* ───────────────────────── customer phone ───────────────────────── */

function Phone({ biz, step }: { biz: (typeof BUSINESSES)[number]; step: number }) {
  const stageDone = step === 3 ? 2 : step - 1;
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border-[6px] border-slate-900 bg-white shadow-[0_40px_75px_-30px_rgba(49,46,129,0.55)]">
      <div className="px-4 pb-1.5 pt-2 text-white sm:px-5 sm:pb-3.5 sm:pt-4" style={{ backgroundColor: INDIGO }}>
        <div className="mx-auto mb-1.5 h-1.5 w-16 sm:mb-3 rounded-full bg-white/35 sm:mb-3" aria-hidden="true" />
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/75">Customer login</p>
        <p className="text-base font-extrabold leading-tight text-white sm:text-lg">{biz.name}</p>
        <p className="mt-0.5 text-[12px] font-semibold text-white/80">Namaste, {biz.user}</p>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-1 px-3 py-1.5 sm:gap-2.5 sm:px-4 sm:py-3.5">
        {/* OTP row */}
        <div
          className="rounded-2xl border-2 px-3 py-1 sm:px-3.5 sm:py-3"
          style={{
            borderColor: step === 0 ? INDIGO : '#E2E8F0',
            backgroundColor: step === 0 ? INDIGO_SOFT : '#FFFFFF',
          }}
        >
          <p className="hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-500 sm:flex">
            <KeyRound size={12} style={{ color: INDIGO }} /> Mobile OTP login
          </p>
          <div className="mt-1 flex items-center gap-1.5 sm:mt-2 sm:gap-2">
            {['4', '8', '2', '6'].map((d, i) => (
              <span
                key={i}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-sm sm:h-9 sm:w-9 sm:text-base font-extrabold text-white"
                style={{ backgroundColor: INDIGO, opacity: step === 0 ? 1 : 0.55 }}
              >
                {d}
              </span>
            ))}
            <span className="ml-1 inline-flex items-center gap-1 text-[12px] font-bold text-emerald-600">
              <Check size={14} strokeWidth={3} /> Logged in
            </span>
          </div>
        </div>

        {/* status tracker */}
        <div
          className="rounded-2xl border-2 px-3 py-1 sm:px-3.5 sm:py-3"
          style={{
            borderColor: step === 1 || step === 3 ? INDIGO : '#E2E8F0',
            backgroundColor: step === 1 ? INDIGO_SOFT : '#FFFFFF',
          }}
        >
          <p className="truncate text-[13px] font-extrabold text-slate-950">{biz.item}</p>
          <div className="mt-1 sm:mt-3">
            {biz.stages.map((stage, i) => {
              const done = i <= stageDone;
              const current = i === stageDone + 1 && step >= 1 && step < 3;
              return (
                <div key={stage} className="relative flex gap-2 pb-0.5 last:pb-0 sm:gap-3 sm:pb-2">
                  {i < biz.stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[11px] top-6 h-[calc(100%-18px)] w-[3px] rounded"
                      style={{ backgroundColor: i < stageDone ? INDIGO : '#E2E8F0' }}
                    />
                  )}
                  <span
                    className="z-10 flex h-[18px] w-[18px] shrink-0 sm:h-6 sm:w-6 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: done ? INDIGO : current ? '#A5A5EC' : '#CBD5E1' }}
                  >
                    {done ? <Check size={13} strokeWidth={3.5} /> : <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                  <span
                    className={`pt-0 text-[12.5px] leading-snug sm:pt-0.5 sm:text-[13.5px] ${done || current ? 'font-extrabold text-slate-950' : 'font-semibold text-slate-400'}`}
                  >
                    {stage}
                    {current && (
                      <span className="ml-1.5 text-[11px] font-bold uppercase tracking-wide" style={{ color: INDIGO }}>
                        now
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* document row */}
        <div
          className="flex items-center gap-2.5 rounded-2xl border-2 px-3 py-1 sm:gap-3 sm:px-3.5 sm:py-3"
          style={{
            borderColor: step === 2 ? INDIGO : '#E2E8F0',
            backgroundColor: step === 2 ? INDIGO_SOFT : '#FFFFFF',
            opacity: step >= 2 ? 1 : 0.45,
          }}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 text-white sm:h-10 sm:w-10"
            style={{ backgroundColor: step >= 2 ? INDIGO : '#CBD5E1' }}
          >
            <FileText size={18} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-extrabold text-slate-950 sm:text-[14px]">{biz.doc}</span>
            <span className="hidden text-[12px] text-slate-500 sm:block">Safe inside your login</span>
          </span>
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: step >= 2 ? INDIGO : '#CBD5E1' }}
            aria-hidden="true"
          >
            <Download size={15} strokeWidth={2.6} />
          </span>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-1 sm:px-5 sm:py-3">
        <p className="text-[11.5px] font-bold leading-snug text-slate-800 sm:text-sm">
          {STEPS[step].title}<span className="hidden font-semibold text-slate-500 sm:inline"> — {STEPS[step].line}</span>
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function WebAppsHero() {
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

  // Owner screen scroll var phone shejari jodte; WhatsApp alert shevatichya scene madhe yeto.
  const ownerOpacity = useTransform(progress, [0.16, 0.34, 1], [0.22, 1, 1]);
  const ownerX = useTransform(progress, [0.16, 0.34], [-8, 0]);
  const ownerRotate = useTransform(progress, [0.16, 0.34], [-9, -3]);
  const alertOpacity = useTransform(progress, [0.7, 0.84, 1], [0.18, 1, 1]);
  const alertY = useTransform(progress, [0.7, 0.84], [-14, 0]);
  const alertRotate = useTransform(progress, [0.7, 0.84], [7, 2]);
  const stageRotateY = useTransform(progress, [0, 1], [7, -2]);
  const ghostX = useTransform(progress, [0, 1], ['1.5%', '-1.5%']);

  const whatsappMessage = encodeURIComponent(
    'Hello VOOO LABS, I want a customer portal / web app for my business. Please share price and time.',
  );

  const copy = (
    <>
      <div className="flex flex-nowrap items-center gap-x-3 gap-y-2 sm:flex-wrap sm:gap-x-4">
        <Link
          to="/services"
          className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-slate-500 sm:gap-1.5 sm:text-sm transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          <span>All Services</span>
        </Link>
        <span
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white sm:gap-2 sm:px-3 sm:text-xs sm:tracking-widest"
          style={{ backgroundColor: INDIGO }}
        >
          <Smartphone size={13} /> Web Apps · Customer Portals
        </span>
      </div>
      <h1 className="mt-2.5 text-[1.45rem] sm:mt-4 sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.02em] text-slate-950 lg:text-[3.4rem]">
        Your customers open it in one tap. <span style={{ color: INDIGO }}>No app download.</span>
      </h1>
      <p className="mt-1.5 max-w-xl text-[12.5px] leading-snug text-slate-600 sm:mt-4 sm:text-lg sm:leading-relaxed">
        A simple login page for your customers — booking, live status, reports and receipts inside.
        They stop calling to ask. You see everything from one screen.
      </p>
    </>
  );

  const chips = (
    <div className="mt-3 sm:mt-6" aria-hidden="true">
      <p className="hidden text-sm font-bold text-slate-900 sm:block">
        See it for your business <span className="font-semibold text-slate-500">— just keep scrolling</span>
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5 sm:mt-2.5 sm:gap-2">
        {BUSINESSES.map((b, i) => {
          const Icon = b.icon;
          const on = reduce || i === active;
          return (
            <span
              key={b.id}
              className={`inline-flex min-h-[28px] items-center gap-1.5 rounded-full border-2 px-2.5 text-[11px] font-bold transition-colors duration-300 sm:min-h-[44px] sm:px-3.5 sm:text-sm ${
                on ? 'border-transparent text-white shadow-lg' : 'border-slate-300 bg-white text-slate-700'
              }`}
              style={on ? { backgroundColor: INDIGO, boxShadow: '0 10px 24px -10px rgba(91,91,214,.65)' } : undefined}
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
      <div className="mt-2.5 flex flex-wrap items-center gap-3 sm:mt-7">
        <a
          href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0A0F1E] px-5 text-[14px] font-bold text-white shadow-xl transition-transform hover:-translate-y-0.5 sm:min-h-[54px] sm:px-6 sm:text-base"
        >
          Ask price &amp; time on WhatsApp
        </a>
        <a
          href="#webapps-included"
          className="hidden min-h-[54px] items-center gap-1.5 rounded-full border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-900 transition-colors hover:border-slate-500 sm:inline-flex"
        >
          See what it does <ArrowDown size={16} />
        </a>
      </div>
      <ul className="mt-5 hidden flex-wrap gap-x-5 gap-y-2 sm:flex">
        {FACTS.map((f) => {
          const Icon = f.icon;
          return (
            <li key={f.text} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Icon size={15} style={{ color: INDIGO }} /> {f.text}
            </li>
          );
        })}
      </ul>
    </>
  );

  const stage = (animated: boolean) => (
    <div className="relative mx-auto w-full max-w-[540px]" style={{ perspective: 1200 }}>
      <span className="absolute -top-3 right-2 z-30 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        Demo preview
      </span>

      {/* owner screen — scroll var jodte */}
      <motion.div
        aria-hidden="true"
        className="absolute -left-1 bottom-14 z-20 hidden w-40 sm:block rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_24px_45px_-20px_rgba(49,46,129,0.45)] sm:bottom-32 sm:w-52 sm:p-3.5 lg:-left-20"
        style={animated ? { opacity: ownerOpacity, x: ownerX, rotate: ownerRotate } : { rotate: -3 }}
      >
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest" style={{ color: INDIGO }}>
          <LayoutDashboard size={13} /> Owner screen
        </p>
        <p className="mt-1.5 text-[12px] font-bold leading-snug text-slate-800 sm:text-[13px]">
          {BUSINESSES[animated ? active : 0].owner}
        </p>
        <div className="mt-2.5 space-y-1.5">
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: r === 0 ? INDIGO : '#C7C7F2' }} />
              <span className="h-2 flex-1 rounded bg-slate-200" />
              <span className="h-2 w-8 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* WhatsApp alert — shevatichya scene madhe */}
      <motion.div
        aria-hidden="true"
        className="absolute -right-1 top-2 z-30 hidden w-44 sm:block rounded-2xl border border-emerald-200 bg-white p-3 shadow-[0_24px_45px_-18px_rgba(6,78,59,0.4)] sm:right-0 sm:top-14 sm:w-52"
        style={animated ? { opacity: alertOpacity, y: alertY, rotate: alertRotate } : { rotate: 2 }}
      >
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-600">
          <MessageCircle size={13} /> WhatsApp alert
        </p>
        <p className="mt-1 text-[12px] font-semibold leading-snug text-slate-800 sm:text-[13px]">
          {BUSINESSES[animated ? active : 3].alert}
        </p>
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto h-[350px] w-[248px] sm:h-[548px] sm:w-[330px]"
        style={animated ? { rotateY: stageRotateY, transformStyle: 'preserve-3d' } : undefined}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[2.2rem]"
          style={{ backgroundColor: INDIGO, opacity: 0.2 }}
        />
        {animated ? (
          BUSINESSES.map((b, i) => (
            <SceneLayer key={b.id} progress={progress} index={i}>
              <Phone biz={b} step={i} />
            </SceneLayer>
          ))
        ) : (
          <div className="absolute inset-0">
            <Phone biz={BUSINESSES[0]} step={3} />
          </div>
        )}
      </motion.div>


      {/* mobile: owner + alert phone khali strip madhe jodtat */}
      <div className="relative z-10 mt-2.5 grid grid-cols-2 gap-2 sm:hidden" aria-hidden="true">
        <motion.div
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_18px_36px_-20px_rgba(49,46,129,0.5)]"
          style={animated ? { opacity: ownerOpacity, x: ownerX, rotate: -1.5 } : { rotate: -1.5 }}
        >
          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: INDIGO }}>
            <LayoutDashboard size={12} /> Owner screen
          </p>
          <p className="mt-1 text-[11.5px] font-bold leading-snug text-slate-800">
            {BUSINESSES[animated ? active : 0].owner}
          </p>
        </motion.div>
        <motion.div
          className="rounded-2xl border border-emerald-200 bg-white p-2.5 shadow-[0_18px_36px_-20px_rgba(6,78,59,0.45)]"
          style={animated ? { opacity: alertOpacity, y: alertY, rotate: 1.5 } : { rotate: 1.5 }}
        >
          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
            <MessageCircle size={12} /> WhatsApp alert
          </p>
          <p className="mt-1 text-[11.5px] font-semibold leading-snug text-slate-800">
            {BUSINESSES[animated ? active : 3].alert}
          </p>
        </motion.div>
      </div>

      {/* step ol — fakt dakhavayla, click nahi */}
      <div className="relative z-10 mt-2.5 flex items-center gap-1.5 sm:mt-5 sm:gap-2" aria-hidden="true">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const on = !animated || i === active;
          return (
            <span
              key={s.title}
              className={`flex min-h-[28px] flex-1 items-center justify-center gap-1.5 rounded-full border-2 px-1 text-[12px] font-bold transition-colors duration-300 sm:min-h-[44px] sm:text-[13px] ${
                on ? 'border-transparent text-white' : 'border-slate-300 bg-white text-slate-500'
              }`}
              style={on ? { backgroundColor: INDIGO } : undefined}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{s.short}</span>
              <span className="sm:hidden">{i + 1}</span>
            </span>
          );
        })}
      </div>
      {animated && (
        <div className="relative z-10 mt-2.5 hidden items-center gap-2 sm:flex" aria-hidden="true">
          {BUSINESSES.map((b, i) => (
            <RailSegment key={b.id} progress={progress} index={i} active={i === active} />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section className="relative bg-[#F1F1FC] text-left" aria-label="Web Apps and customer portals overview">
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        <p>
          A simple login page for your customers — booking, live status, reports and receipts inside.
          They stop calling to ask. You see everything from one screen.
        </p>
        {BUSINESSES.map((b) => (
          <p key={b.id}>
            {b.label}: {b.name} — {b.item}; {b.stages.join(', ')}; {b.doc}. {b.alert} Owner screen: {b.owner}.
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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-24 select-none whitespace-nowrap text-[13vw] font-black leading-none tracking-tight text-[#5B5BD6]/[0.07] sm:text-[130px]"
          >
            PORTAL
          </div>
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
            <div>
              {copy}
              {chips}
              {actions}
            </div>
            {stage(false)}
          </div>
          <div className="relative z-10 mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESSES.map((b) => (
              <div key={b.id} className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-[0_20px_40px_-26px_rgba(49,46,129,0.5)]">
                <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: INDIGO }}>{b.label}</p>
                <p className="mt-1.5 text-lg font-extrabold text-slate-950">{b.name}</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">
                  {b.item} · {b.stages.join(' → ')} · {b.doc}
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">{b.owner}</p>
              </div>
            ))}
          </div>
          <ol className="relative z-10 mx-auto mt-6 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-5 ring-1 ring-indigo-100">
                <p className="text-sm font-extrabold" style={{ color: INDIGO }}>Step {i + 1}</p>
                <p className="mt-1 font-extrabold text-slate-950">{s.title}</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[265dvh] lg:h-[290dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-6 top-24 select-none whitespace-nowrap text-[13vw] font-black leading-none tracking-tight text-[#5B5BD6]/[0.07] sm:text-[130px]"
              style={{ x: ghostX }}
            >
              PORTAL
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: 'radial-gradient(720px circle at 85% 15%, rgba(91,91,214,0.10), transparent 62%)' }}
            />
            <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 content-center gap-3 px-5 pb-[80px] pt-[76px] sm:px-6 sm:pb-8 lg:grid-cols-2 lg:gap-x-8 lg:pt-[96px]">
              <div className="min-w-0">
                {copy}
                <div className="hidden lg:block">{chips}</div>
                <div className="hidden lg:block">{actions}</div>
              </div>
              <div className="min-w-0 lg:row-span-2">{stage(true)}</div>
              <div className="min-w-0 lg:hidden">{actions}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

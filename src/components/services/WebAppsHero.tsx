import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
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

const EASING = [0.22, 1, 0.36, 1] as const;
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

export default function WebAppsHero() {
  const reduce = useReducedMotion() ?? false;
  const [bizIdx, setBizIdx] = useState(0);
  const [step, setStep] = useState(reduce ? 3 : 0);
  const [paused, setPaused] = useState(false);
  const biz = BUSINESSES[bizIdx];

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2400);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 3]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, 0]), { stiffness: 120, damping: 16 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setPaused(false);
  };

  const whatsappMessage = encodeURIComponent(
    'Hello VOOO LABS, I want a customer portal / web app for my business. Please share price and time.'
  );

  // status stage shown inside the phone: step 0 = login, then stages fill
  const stageDone = step === 0 ? -1 : step - 1; // 0,1,2 → last completed stage index

  return (
    <section
      className="relative overflow-hidden bg-[#F1F1FC] pt-28 pb-14 sm:pt-32 sm:pb-16 text-left"
      aria-label="Web Apps and customer portals overview"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-14 select-none text-[110px] font-black leading-none tracking-tight text-[#5B5BD6]/[0.07] sm:text-[180px]"
      >
        PORTAL
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <Link
          to="/services"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          <span>All Services</span>
        </Link>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
          {/* LEFT */}
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
              style={{ backgroundColor: INDIGO }}
            >
              <Smartphone size={13} /> Web Apps · Customer Portals
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-slate-950 sm:text-5xl lg:text-[3.4rem]">
              Your customers open it in one tap.{' '}
              <span style={{ color: INDIGO }}>No app download.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              A simple login page for your customers — booking, live status,
              reports and receipts inside. They stop calling to ask. You see
              everything from one screen.
            </p>

            <div className="mt-6">
              <p className="text-sm font-bold text-slate-900">See it for your business</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {BUSINESSES.map((b, i) => {
                  const Icon = b.icon;
                  const active = i === bizIdx;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBizIdx(i)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-bold transition-all ${
                        active
                          ? 'border-transparent text-white shadow-lg'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                      style={active ? { backgroundColor: INDIGO, boxShadow: '0 10px 24px -10px rgba(91,91,214,.65)' } : undefined}
                    >
                      <Icon size={15} /> {b.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#0A0F1E] px-6 text-base font-bold text-white shadow-xl transition-transform hover:-translate-y-0.5"
              >
                Ask price &amp; time on WhatsApp
              </a>
              <a
                href="#webapps-included"
                className="inline-flex min-h-[54px] items-center gap-1.5 rounded-full border-2 border-slate-300 bg-white px-5 text-base font-bold text-slate-900 transition-colors hover:border-slate-500"
              >
                See what it does <ArrowDown size={16} />
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {FACTS.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.text} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                    <Icon size={15} style={{ color: INDIGO }} /> {f.text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT — phone portal stage */}
          <div
            ref={stageRef}
            onMouseMove={onMouseMove}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={onMouseLeave}
            className="relative mx-auto w-full max-w-[520px]"
            style={{ perspective: 1200 }}
          >
            <span className="absolute -top-3 left-2 z-30 sm:left-auto sm:right-2 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Demo preview
            </span>

            {/* owner dashboard card behind, bottom-left */}
            <motion.div
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-1 bottom-36 z-20 hidden w-52 -rotate-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_24px_45px_-20px_rgba(49,46,129,0.45)] sm:block lg:-left-24"
            >
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest" style={{ color: INDIGO }}>
                <LayoutDashboard size={13} /> Owner screen
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={biz.id}
                  initial={reduce ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.25, ease: EASING }}
                  className="mt-1.5 text-[13px] font-bold leading-snug text-slate-800"
                >
                  {biz.owner}
                </motion.p>
              </AnimatePresence>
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

            {/* WhatsApp alert card, top-right, appears on last step */}
            <AnimatePresence>
              {step === 3 && (
                <motion.div
                  key={`alert-${biz.id}`}
                  initial={reduce ? false : { opacity: 0, y: -14, rotate: 4, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="absolute -right-1 -top-4 z-30 w-52 sm:top-6 rounded-2xl border border-emerald-200 bg-white p-3 shadow-[0_24px_45px_-18px_rgba(6,78,59,0.4)] sm:right-0"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-600">
                    <MessageCircle size={13} /> WhatsApp alert
                  </p>
                  <p className="mt-1 text-[13px] font-semibold leading-snug text-slate-800">{biz.alert}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* phone */}
            <motion.div
              style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}
              className="relative z-10 mx-auto mt-14 w-[86%] max-w-[320px] sm:mt-0 sm:w-[62%]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[2.2rem]"
                style={{ backgroundColor: INDIGO, opacity: 0.22 }}
              />
              <div className="relative overflow-hidden rounded-[2.2rem] border-[6px] border-slate-900 bg-white shadow-[0_40px_75px_-30px_rgba(49,46,129,0.55)]">
                {/* phone header */}
                <div className="px-5 pb-3.5 pt-4 text-white" style={{ backgroundColor: INDIGO }}>
                  <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/35" aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/75">Customer login</p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={biz.id}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASING }}
                      className="text-lg font-extrabold leading-tight text-white"
                    >
                      {biz.name}
                    </motion.p>
                  </AnimatePresence>
                  <p className="mt-0.5 text-[12px] font-semibold text-white/80">Namaste, {biz.user}</p>
                </div>

                <div className="space-y-3 px-4 py-4">
                  {/* OTP row */}
                  <div
                    className="rounded-2xl border-2 px-3.5 py-3 transition-colors"
                    style={{
                      borderColor: step === 0 ? INDIGO : '#E2E8F0',
                      backgroundColor: step === 0 ? INDIGO_SOFT : '#FFFFFF',
                    }}
                  >
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      <KeyRound size={12} style={{ color: INDIGO }} /> Mobile OTP login
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      {['4', '8', '2', '6'].map((d, i) => (
                        <motion.span
                          key={`${biz.id}-otp-${i}`}
                          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: step === 0 && !reduce ? 0.25 + i * 0.22 : 0, type: 'spring', stiffness: 320, damping: 18 }}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-base font-extrabold text-white"
                          style={{ backgroundColor: INDIGO }}
                        >
                          {d}
                        </motion.span>
                      ))}
                      <span className="ml-1 inline-flex items-center gap-1 text-[12px] font-bold text-emerald-600">
                        <Check size={14} strokeWidth={3} /> Logged in
                      </span>
                    </div>
                  </div>

                  {/* status tracker */}
                  <div
                    className="rounded-2xl border-2 px-3.5 py-3 transition-colors"
                    style={{
                      borderColor: step === 1 || step === 3 ? INDIGO : '#E2E8F0',
                      backgroundColor: step === 1 ? INDIGO_SOFT : '#FFFFFF',
                    }}
                  >
                    <p className="truncate text-[13px] font-extrabold text-slate-950">{biz.item}</p>
                    <div className="mt-3 space-y-0">
                      {biz.stages.map((stage, i) => {
                        const done = i <= stageDone;
                        const current = i === stageDone + 1 && step >= 1;
                        return (
                          <div key={`${biz.id}-stage-${i}`} className="relative flex gap-3 pb-3 last:pb-0">
                            {i < biz.stages.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="absolute left-[11px] top-6 h-[calc(100%-20px)] w-[3px] rounded"
                                style={{ backgroundColor: i < stageDone ? INDIGO : '#E2E8F0' }}
                              />
                            )}
                            <motion.span
                              animate={{ scale: current && !reduce ? [1, 1.18, 1] : 1 }}
                              transition={{ duration: 1.1, repeat: current && !reduce ? Infinity : 0 }}
                              className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                              style={{ backgroundColor: done ? INDIGO : current ? '#A5A5EC' : '#CBD5E1' }}
                            >
                              {done ? <Check size={13} strokeWidth={3.5} /> : <span className="h-2 w-2 rounded-full bg-white" />}
                            </motion.span>
                            <span
                              className={`pt-0.5 text-[13.5px] leading-snug ${done || current ? 'font-extrabold text-slate-950' : 'font-semibold text-slate-400'}`}
                            >
                              {stage}
                              {current && <span className="ml-1.5 text-[11px] font-bold uppercase tracking-wide" style={{ color: INDIGO }}>now</span>}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* document row */}
                  <motion.div
                    animate={{ opacity: step >= 2 ? 1 : 0.35, scale: step === 2 ? 1.02 : 1 }}
                    transition={{ duration: 0.4, ease: EASING }}
                    className="flex items-center gap-3 rounded-2xl border-2 px-3.5 py-3"
                    style={{
                      borderColor: step === 2 ? INDIGO : '#E2E8F0',
                      backgroundColor: step === 2 ? INDIGO_SOFT : '#FFFFFF',
                    }}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white" style={{ backgroundColor: step >= 2 ? INDIGO : '#CBD5E1' }}>
                      <FileText size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-extrabold text-slate-950">{biz.doc}</span>
                      <span className="block text-[12px] text-slate-500">Safe inside your login</span>
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: step >= 2 ? INDIGO : '#CBD5E1' }}
                      aria-hidden="true"
                    >
                      <Download size={15} strokeWidth={2.6} />
                    </span>
                  </motion.div>
                </div>

                <div className="border-t border-slate-100 px-5 py-3">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={step}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASING }}
                      className="text-sm font-bold text-slate-800"
                    >
                      {STEPS[step].title} —{' '}
                      <span className="font-semibold text-slate-500">{STEPS[step].line}</span>
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* step rail */}
            <div className="relative z-10 mt-6 flex items-center gap-2" role="tablist" aria-label="How the customer portal works">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const active = step === i;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={s.title}
                    onClick={() => setStep(i)}
                    className={`flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full border-2 px-2 text-[13px] font-bold transition-all ${
                      active ? 'border-transparent text-white' : 'border-slate-300 bg-white text-slate-600'
                    }`}
                    style={active ? { backgroundColor: INDIGO } : undefined}
                  >
                    <Icon size={15} />
                    <span className="hidden sm:inline">{s.short}</span>
                    <span className="sm:hidden">{i + 1}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: INDIGO }}
                animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                transition={{ duration: 0.5, ease: EASING }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

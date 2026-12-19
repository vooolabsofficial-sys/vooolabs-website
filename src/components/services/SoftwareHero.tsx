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

const EASING = [0.22, 1, 0.36, 1] as const;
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

export default function SoftwareHero() {
  const reduce = useReducedMotion() ?? false;
  const [bizIdx, setBizIdx] = useState(0);
  const [step, setStep] = useState(reduce ? 3 : 0);
  const [paused, setPaused] = useState(false);
  const biz = BUSINESSES[bizIdx];

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2300);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [3, 13]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, 1]), { stiffness: 120, damping: 16 });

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
    'Hello VOOO LABS, I want business software (CRM / ERP / inventory / GST billing) for my business. Please share price and time.'
  );

  return (
    <section
      className="relative overflow-hidden bg-[#F6F2FE] pt-28 pb-14 sm:pt-32 sm:pb-16 text-left"
      aria-label="Business Software overview"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-16 select-none text-[120px] font-black leading-none tracking-tight text-[#7C3AED]/[0.06] sm:text-[190px]"
      >
        SYSTEM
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
              style={{ backgroundColor: PURPLE }}
            >
              <Boxes size={13} /> Business Software · CRM / ERP
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-slate-950 sm:text-5xl lg:text-[3.4rem]">
              Stop losing customers{' '}
              <span style={{ color: PURPLE }}>in Excel.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              One simple system for your daily work — customers, follow-up
              reminders, orders, stock and GST bills. Built around how your
              business actually works.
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
                      style={active ? { backgroundColor: PURPLE, boxShadow: '0 10px 24px -10px rgba(124,58,237,.65)' } : undefined}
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
                href="#software-included"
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
                    <Icon size={15} style={{ color: PURPLE }} /> {f.text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT — 3D poster stage */}
          <div
            ref={stageRef}
            onMouseMove={onMouseMove}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={onMouseLeave}
            className="relative mx-auto w-full max-w-[520px]"
            style={{ perspective: 1200 }}
          >
            <span className="absolute -top-3 right-2 z-20 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Demo preview
            </span>

            {/* Excel sheet behind, crossed */}
            <div
              aria-hidden="true"
              className="absolute -left-3 top-10 w-44 -rotate-6 rounded-xl border border-slate-300 bg-white p-2.5 opacity-80 shadow-md sm:-left-8"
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
            </div>

            <motion.div
              style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}
              className="relative z-10 ml-auto w-[86%] sm:w-[82%]"
            >
              {/* back layer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-3xl"
                style={{ backgroundColor: PURPLE, opacity: 0.25 }}
              />
              {/* poster */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_36px_70px_-28px_rgba(76,29,149,0.45)]">
                <div className="flex items-center justify-between px-5 py-3.5 text-white" style={{ backgroundColor: PURPLE }}>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-white/75">VOOO LABS · Software</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={biz.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: EASING }}
                        className="text-lg font-extrabold leading-tight"
                      >
                        {biz.name}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold">TODAY</span>
                </div>

                <div className="space-y-2.5 px-4 py-4">
                  {/* step rows */}
                  {[
                    { icon: Users, label: biz.customer, sub: 'Customer saved with number', show: step >= 0 },
                    { icon: BellRing, label: 'Follow-up reminder', sub: 'Call today — price asked yesterday', show: step >= 1 },
                    { icon: PackageCheck, label: biz.item, sub: biz.stock, show: step >= 2 },
                    { icon: ReceiptText, label: biz.bill, sub: 'Record saved, payment tracked', show: step >= 3 },
                  ].map((row, i) => {
                    const Icon = row.icon;
                    const active = step === i;
                    return (
                      <motion.div
                        key={`${biz.id}-${i}`}
                        animate={{
                          opacity: row.show ? 1 : 0.28,
                          scale: active ? 1.02 : 1,
                        }}
                        transition={{ duration: 0.4, ease: EASING }}
                        className={`flex items-center gap-3 rounded-2xl border-2 px-3.5 py-3 ${
                          active ? 'bg-[#F3EEFE]' : 'bg-white'
                        }`}
                        style={{ borderColor: active ? PURPLE : '#E2E8F0' }}
                      >
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                          style={{ backgroundColor: row.show ? PURPLE : '#CBD5E1' }}
                        >
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-extrabold text-slate-950">{row.label}</span>
                          <span className="block truncate text-[13px] text-slate-500">{row.sub}</span>
                        </span>
                        {row.show && (
                          <motion.span
                            initial={reduce ? false : { scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: PURPLE }}
                          >
                            <Check size={14} strokeWidth={3} />
                          </motion.span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                <div className="border-t border-slate-100 px-5 py-3">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={step}
                      initial={{ opacity: 0, y: 6 }}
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
            <div className="relative z-10 mt-6 flex items-center gap-2" role="tablist" aria-label="How the software works">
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
                    style={active ? { backgroundColor: PURPLE } : undefined}
                  >
                    <Icon size={15} />
                    <span className="hidden sm:inline">{s.title.split(' ')[0]}</span>
                    <span className="sm:hidden">{i + 1}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: PURPLE }}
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

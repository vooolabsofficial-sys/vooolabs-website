import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BellRing,
  CalendarCheck2,
  CalendarClock,
  Check,
  Download,
  FileText,
  GraduationCap,
  HeartPulse,
  IndianRupee,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  Truck,
  UserRoundCog,
  Wrench,
} from 'lucide-react';

const INDIGO = '#5B5BD6';
const DEEP = '#34348A';
const EASING = [0.22, 1, 0.36, 1] as const;

const BUSINESSES = [
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    icon: HeartPulse,
    name: 'CarePoint Clinic',
    user: 'Ramesh Patil',
    booking: 'Blood test · Tomorrow, 9:30 AM',
    stages: ['Booked', 'Sample taken', 'Report ready'],
    doc: 'Blood report.pdf',
    payment: 'Test fee paid · Receipt saved',
    reminder: 'Tomorrow 9:30 AM — please come empty stomach.',
    owner: 'Bookings, reports and payments — one screen',
    staff: 'Reception books. Lab uploads. Doctor sees reports.',
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    icon: GraduationCap,
    name: 'Bright Future Classes',
    user: 'Aarav Sharma',
    booking: 'Class 10 Maths · New batch seat',
    stages: ['Admission done', 'Fees paid', 'Test result out'],
    doc: 'Fee receipt.pdf',
    payment: 'Monthly fees paid · Receipt saved',
    reminder: 'Maths test tomorrow at 5 PM. Bring your notebook.',
    owner: 'Batches, fees and results — one screen',
    staff: 'Office handles fees. Teachers upload results.',
  },
  {
    id: 'service',
    label: 'Service / Repair',
    icon: Wrench,
    name: 'QuickFix Services',
    user: 'Sneha Deshmukh',
    booking: 'AC repair · Today, 4 PM visit',
    stages: ['Booked', 'Technician on the way', 'Work done'],
    doc: 'Service bill.pdf',
    payment: 'Repair charge paid · Bill saved',
    reminder: 'Technician is on the way. Please keep the AC area clear.',
    owner: 'Jobs, technicians and bills — one screen',
    staff: 'Office assigns. Technician updates from mobile.',
  },
  {
    id: 'dealer',
    label: 'Dealer / Distributor',
    icon: Truck,
    name: 'Patil Traders',
    user: 'Shree Constructions',
    booking: 'Cement order · Delivery tomorrow',
    stages: ['Order placed', 'Loaded in truck', 'Delivered'],
    doc: 'GST invoice.pdf',
    payment: 'Part payment received · Balance clear',
    reminder: 'Your cement delivery reaches tomorrow morning.',
    owner: 'Dealer orders, delivery and balance — one screen',
    staff: 'Sales takes orders. Godown updates dispatch.',
  },
] as const;

type ModuleId =
  | 'booking'
  | 'status'
  | 'documents'
  | 'payments'
  | 'reminders'
  | 'owner'
  | 'roles'
  | 'login';

const MODULES: {
  id: ModuleId;
  icon: typeof CalendarCheck2;
  title: string;
  short: string;
  detail: string;
}[] = [
  {
    id: 'booking',
    icon: CalendarCheck2,
    title: 'Booking / appointment',
    short: 'Customer books without calling',
    detail: 'The customer picks a time or sends a request. Your team confirms it, and both sides see the same booking.',
  },
  {
    id: 'status',
    icon: Truck,
    title: 'Live status',
    short: 'No “what is my status?” calls',
    detail: 'Every step moves in front of the customer. They check the login instead of calling your office again and again.',
  },
  {
    id: 'documents',
    icon: FileText,
    title: 'Documents & receipts',
    short: 'Reports and bills stay saved',
    detail: 'Reports, receipts, invoices and study material stay inside the customer login — not lost in old chats.',
  },
  {
    id: 'payments',
    icon: IndianRupee,
    title: 'Payments',
    short: 'Paid and pending, clearly',
    detail: 'Fees, bills and balances stay linked to the customer. Receipts are saved and pending amounts are never a guess.',
  },
  {
    id: 'reminders',
    icon: BellRing,
    title: 'Reminders & alerts',
    short: 'Customer hears it on time',
    detail: 'Booking, report, class, delivery and payment reminders go on WhatsApp when something changes.',
  },
  {
    id: 'owner',
    icon: LayoutDashboard,
    title: 'Owner dashboard',
    short: 'Full business on one screen',
    detail: 'You see today’s bookings, pending work, payments and team updates without asking everyone separately.',
  },
  {
    id: 'roles',
    icon: UserRoundCog,
    title: 'Staff roles',
    short: 'Right access for each person',
    detail: 'Reception, teachers, technicians, accounts and owner each see only their work. Responsibility stays clear.',
  },
  {
    id: 'login',
    icon: LockKeyhole,
    title: 'Safe, simple login',
    short: 'Mobile number + OTP',
    detail: 'Customers open one link and log in with their mobile number. No password to remember, no app to download.',
  },
];

const TRUST = [
  {
    icon: CalendarClock,
    title: 'Time decided per project',
    line: 'Clear price and time before we start.',
  },
  {
    icon: KeyRound,
    title: '100% code in your name',
    line: 'Your portal, your data, no lock-in.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe customer access',
    line: 'Each customer sees only their own details.',
  },
  {
    icon: MessageCircle,
    title: 'Built around your work',
    line: 'Your booking, status and document steps — not a template.',
  },
] as const;

export default function WebAppsIncluded() {
  const reduce = useReducedMotion() ?? false;
  const [bizIdx, setBizIdx] = useState(0);
  const [moduleIdx, setModuleIdx] = useState(1);
  const [paused, setPaused] = useState(false);
  const biz = BUSINESSES[bizIdx];
  const mod = MODULES[moduleIdx];

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(
      () => setModuleIdx((i) => (i + 1) % MODULES.length),
      3000,
    );
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 4]), {
    stiffness: 120,
    damping: 16,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -2]), {
    stiffness: 120,
    damping: 16,
  });

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const rows: { label: string; sub: string; tag: string }[] = (() => {
    switch (mod.id) {
      case 'booking':
        return [
          { label: biz.booking, sub: biz.user, tag: 'Booked' },
          { label: 'Confirmation sent', sub: 'WhatsApp message to customer', tag: 'Sent' },
          { label: 'Your team sees it', sub: 'No diary, no missed entry', tag: 'Clear' },
        ];
      case 'status':
        return biz.stages.map((stage, i) => ({
          label: stage,
          sub: i === 2 ? 'Customer gets an alert' : 'Customer can see this step',
          tag: i === 2 ? 'Ready' : 'Done',
        }));
      case 'documents':
        return [
          { label: biz.doc, sub: 'Saved inside customer login', tag: 'Download' },
          { label: 'Old documents also safe', sub: 'Nothing lost in chat history', tag: 'Saved' },
          { label: 'Only this customer sees it', sub: 'Private login access', tag: 'Safe' },
        ];
      case 'payments':
        return [
          { label: biz.payment, sub: biz.user, tag: 'Paid' },
          { label: 'Receipt in login', sub: 'Customer can download anytime', tag: 'Saved' },
          { label: 'Pending balance clear', sub: 'Reminder ready when needed', tag: 'Tracked' },
        ];
      case 'reminders':
        return [
          { label: 'WhatsApp reminder', sub: biz.reminder, tag: 'Sent' },
          { label: 'Status alert', sub: 'Ready means customer hears first', tag: 'Auto' },
          { label: 'Fewer missed visits', sub: 'Customer comes prepared', tag: 'Clear' },
        ];
      case 'owner':
        return [
          { label: biz.owner, sub: 'Today and pending work together', tag: 'Live' },
          { label: 'Payments and documents', sub: 'No separate files to search', tag: 'Saved' },
          { label: 'Team updates visible', sub: 'Who did what, clearly recorded', tag: 'Tracked' },
        ];
      case 'roles':
        return [
          { label: biz.staff, sub: 'Each person sees their own work', tag: 'Roles' },
          { label: 'Owner sees everything', sub: 'Full control from one login', tag: 'Owner' },
          { label: 'Customer sees only theirs', sub: 'Private and safe', tag: 'Safe' },
        ];
      case 'login':
        return [
          { label: 'Open one link', sub: 'WhatsApp, website or QR code', tag: '1 tap' },
          { label: 'Mobile number + OTP', sub: 'No password to remember', tag: 'Simple' },
          { label: 'Their own screen opens', sub: 'Booking, status and documents', tag: 'Ready' },
        ];
    }
  })();

  return (
    <section
      id="webapps-included"
      className="relative scroll-mt-24 overflow-hidden bg-white py-16 text-left sm:py-20"
      aria-label="Who a customer portal is for and what is included"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        mx.set(0);
        my.set(0);
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 top-8 select-none text-[92px] font-black leading-none tracking-tight text-[#5B5BD6]/[0.06] sm:text-[150px]"
      >
        FOR YOU
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
          style={{ backgroundColor: INDIGO }}
        >
          <LayoutDashboard size={13} /> Who it is for · What you get
        </span>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-[-0.02em] text-slate-950 sm:text-4xl lg:text-[2.75rem]">
          One login for your customer.{' '}
          <span style={{ color: INDIGO }}>One screen for you.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Pick your business, then tap what you need. The poster changes to
          show exactly how it works for your customers.
        </p>

        {/* Business examples */}
        <div className="mt-7 grid grid-cols-2 gap-2.5 lg:grid-cols-4" role="tablist" aria-label="Business examples">
          {BUSINESSES.map((b, i) => {
            const Icon = b.icon;
            const active = i === bizIdx;
            return (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setBizIdx(i);
                  setPaused(true);
                }}
                className={`min-h-[76px] rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4 ${
                  active
                    ? 'border-transparent text-white shadow-[0_18px_38px_-18px_rgba(52,52,138,0.65)]'
                    : 'border-slate-200 bg-[#F7F7FE] text-slate-900 hover:-translate-y-0.5 hover:border-[#C9C9F2]'
                }`}
                style={active ? { backgroundColor: INDIGO } : undefined}
              >
                <Icon size={21} aria-hidden="true" />
                <span className="mt-2 block text-sm font-extrabold leading-snug sm:text-base">
                  {b.label}
                </span>
                <span className={`mt-0.5 block text-xs leading-snug ${active ? 'text-white/85' : 'text-slate-500'}`}>
                  {b.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-9 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Module buttons */}
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {MODULES.map((m, i) => {
                const Icon = m.icon;
                const active = i === moduleIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setModuleIdx(i);
                      setPaused(true);
                    }}
                    className={`flex min-h-[64px] items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 ${
                      active
                        ? 'border-[#B9B9EF] bg-[#EEEEFC] shadow-[0_14px_30px_-20px_rgba(52,52,138,0.55)]'
                        : 'border-slate-200 bg-white hover:border-[#C9C9F2] hover:bg-[#FAFAFF]'
                    }`}
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: active ? INDIGO : '#A5A5E8' }}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-extrabold leading-snug text-slate-950 sm:text-[15px]">
                        {m.title}
                      </span>
                      <span className="block text-xs leading-snug text-slate-500">
                        {m.short}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={`${biz.id}-${mod.id}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASING }}
                className="mt-5 rounded-2xl bg-[#F1F1FC] p-4 text-[15px] font-medium leading-relaxed text-slate-700 sm:text-base"
              >
                <strong className="text-slate-950">{mod.title}:</strong> {mod.detail}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* 3D poster */}
          <div
            ref={stageRef}
            onMouseMove={onMouseMove}
            className="relative order-1 mx-auto w-full max-w-[520px] lg:order-2"
            style={{ perspective: 1200 }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-8 bottom-0 h-10 rounded-[50%] bg-[#34348A]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 top-8 h-[86%] w-[88%] rotate-[5deg] rounded-[28px] bg-[#DCDCFA]"
            />
            <div
              aria-hidden="true"
              className="absolute -left-2 top-5 h-[88%] w-[90%] -rotate-[4deg] rounded-[28px] border border-[#C9C9F2] bg-white"
            />

            <motion.div
              style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative overflow-hidden rounded-[28px] border border-[#C9C9F2] bg-white shadow-[0_34px_70px_-28px_rgba(52,52,138,0.55)]"
            >
              <div className="p-5 text-white sm:p-6" style={{ backgroundColor: INDIGO }}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
                      Demo preview · {biz.label}
                    </p>
                    <p className="mt-1 text-2xl font-black leading-none tracking-tight text-white sm:text-3xl">
                      {biz.name}
                    </p>
                    <p className="mt-2 text-sm font-medium text-white/85">
                      Hello, {biz.user}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold" style={{ color: DEEP }}>
                    {mod.title}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${biz.id}-${mod.id}`}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASING }}
                  >
                    {mod.id === 'status' ? (
                      <div className="mb-5 flex items-center" aria-hidden="true">
                        {biz.stages.map((stage, i) => (
                          <div key={stage} className="flex flex-1 items-center last:flex-none">
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white"
                              style={{ backgroundColor: INDIGO }}
                            >
                              <Check size={17} />
                            </span>
                            {i < biz.stages.length - 1 && (
                              <motion.span
                                initial={reduce ? false : { scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.55, delay: 0.15 + i * 0.18, ease: EASING }}
                                className="mx-2 h-1.5 flex-1 origin-left rounded-full bg-[#C9C9F2]"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    ) : mod.id === 'login' ? (
                      <div className="mb-5 flex items-center gap-2" aria-hidden="true">
                        {['9', '8', '2', '4'].map((digit, i) => (
                          <motion.span
                            key={i}
                            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.85 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.3, delay: i * 0.14, ease: EASING }}
                            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEEEFC] text-xl font-black"
                            style={{ color: DEEP }}
                          >
                            {digit}
                          </motion.span>
                        ))}
                        <span className="ml-2 text-sm font-bold text-slate-500">OTP verified</span>
                      </div>
                    ) : mod.id === 'documents' ? (
                      <div className="mb-5 flex items-center gap-3 rounded-2xl bg-[#F1F1FC] p-4" aria-hidden="true">
                        <span className="flex h-12 w-10 items-center justify-center rounded-lg bg-white shadow-sm" style={{ color: INDIGO }}>
                          <FileText size={22} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-extrabold text-slate-950">{biz.doc}</span>
                          <span className="block text-xs font-medium text-slate-500">Ready inside the login</span>
                        </span>
                        <Download size={20} style={{ color: INDIGO }} />
                      </div>
                    ) : null}

                    <div className="space-y-2.5">
                      {rows.map((row, i) => (
                        <motion.div
                          key={row.label}
                          initial={reduce ? false : { opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay: 0.08 + i * 0.12, ease: EASING }}
                          className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#FAFAFF] p-3.5"
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: INDIGO }}
                          >
                            <Check size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-extrabold leading-snug text-slate-950 sm:text-[15px]">
                              {row.label}
                            </span>
                            <span className="block text-xs leading-snug text-slate-500 sm:text-[13px]">
                              {row.sub}
                            </span>
                          </span>
                          <span className="shrink-0 rounded-full bg-[#EEEEFC] px-2.5 py-1 text-[11px] font-extrabold" style={{ color: DEEP }}>
                            {row.tag}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-white" style={{ backgroundColor: DEEP }}>
                      <span className="text-sm font-bold leading-snug">
                        Customer sees it. You control it.
                      </span>
                      <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold">
                        time per project
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-2 bottom-20 hidden rounded-2xl bg-white px-3.5 py-2.5 text-xs font-extrabold shadow-[0_18px_36px_-18px_rgba(52,52,138,0.6)] sm:block"
              style={{ color: DEEP }}
            >
              100% code yours
            </motion.div>
          </div>
        </div>

        {/* Time + trust */}
        <div className="mt-12 rounded-[28px] bg-[#F1F1FC] p-5 sm:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Built around your customers. Time decided after we see your project.
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                We first understand your booking and status steps, then build
                only what your business needs.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5" aria-label="Project steps">
              {[1, 2, 3, 4, 5, 6].map((week) => (
                <span
                  key={week}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-black text-white"
                  style={{ backgroundColor: week <= 4 ? INDIGO : '#B9B9EF' }}
                >
                  {week}
                </span>
              ))}
              <span className="ml-1 text-xs font-bold text-slate-500">steps</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl bg-white p-4 shadow-[0_12px_28px_-22px_rgba(52,52,138,0.55)]">
                  <Icon size={21} style={{ color: INDIGO }} aria-hidden="true" />
                  <p className="mt-2.5 font-extrabold leading-snug text-slate-950">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.line}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

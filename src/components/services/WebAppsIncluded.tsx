import { useRef, useState } from 'react';
import {
  motion,
  motionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  BellRing,
  CalendarCheck2,
  CalendarClock,
  Check,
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
  tile: string;
  short: string;
  detail: string;
}[] = [
  {
    id: 'booking',
    icon: CalendarCheck2,
    title: 'Booking / appointment',
    tile: 'Booking',
    short: 'Customer books without calling',
    detail: 'The customer picks a time or sends a request. Your team confirms it, and both sides see the same booking.',
  },
  {
    id: 'status',
    icon: Truck,
    title: 'Live status',
    tile: 'Live status',
    short: 'No “what is my status?” calls',
    detail: 'Every step moves in front of the customer. They check the login instead of calling your office again and again.',
  },
  {
    id: 'documents',
    icon: FileText,
    title: 'Documents & receipts',
    tile: 'Documents',
    short: 'Reports and bills stay saved',
    detail: 'Reports, receipts, invoices and study material stay inside the customer login — not lost in old chats.',
  },
  {
    id: 'payments',
    icon: IndianRupee,
    title: 'Payments',
    tile: 'Payments',
    short: 'Paid and pending, clearly',
    detail: 'Fees, bills and balances stay linked to the customer. Receipts are saved and pending amounts are never a guess.',
  },
  {
    id: 'reminders',
    icon: BellRing,
    title: 'Reminders & alerts',
    tile: 'Reminders',
    short: 'Customer hears it on time',
    detail: 'Booking, report, class, delivery and payment reminders go on WhatsApp when something changes.',
  },
  {
    id: 'owner',
    icon: LayoutDashboard,
    title: 'Owner dashboard',
    tile: 'Owner',
    short: 'Full business on one screen',
    detail: 'You see today’s bookings, pending work, payments and team updates without asking everyone separately.',
  },
  {
    id: 'roles',
    icon: UserRoundCog,
    title: 'Staff roles',
    tile: 'Staff roles',
    short: 'Right access for each person',
    detail: 'Reception, teachers, technicians, accounts and owner each see only their work. Responsibility stays clear.',
  },
  {
    id: 'login',
    icon: LockKeyhole,
    title: 'Safe, simple login',
    tile: 'Safe login',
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

const N = MODULES.length;

function exampleRows(biz: (typeof BUSINESSES)[number], id: ModuleId): { label: string; sub: string; tag: string }[] {
  switch (id) {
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
}

/* ───────────────────────── scroll helpers ───────────────────────── */

/** Module tile scroll var portal madhe jodto, mag hold rahato. Transform/opacity fakt. */
function JoinTile({
  progress,
  index,
  active,
  children,
}: {
  progress: MotionValue<number> | null;
  index: number;
  active: boolean;
  children: React.ReactNode;
}) {
  const from = index === 0 ? -0.01 : index / N - 0.3 / N;
  const to = index === 0 ? 0 : index / N + 0.3 / N;
  const opacity = useTransform(progress ?? ZERO, [from, to], [0.16, 1]);
  const y = useTransform(progress ?? ZERO, [from, to], [16, 0]);
  const scale = useTransform(progress ?? ZERO, [from, to], [0.92, 1]);
  const rotate = useTransform(progress ?? ZERO, [from, to], [index % 2 ? 2.5 : -2.5, 0]);
  return (
    <motion.div
      className={`flex items-center gap-2.5 rounded-2xl border-2 px-2 py-1.5 transition-colors duration-300 sm:px-3.5 sm:py-2 ${
        active ? 'border-[#B9B9EF] bg-[#EEEEFC]' : 'border-slate-100 bg-[#FAFAFF]'
      }`}
      style={progress ? { opacity, y, scale, rotate } : undefined}
    >
      {children}
    </motion.div>
  );
}

// progress nasel (reduced-motion) tar hook sathi sthir zero value
const ZERO = motionValue(0);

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

/* ───────────────────────── section ───────────────────────── */

export default function WebAppsIncluded() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold; pratyek module la swatacha slice ani hold plateau.
  const progress = useTransform(scrollYProgress, [0, 0.03, 0.97, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const ghostX = useTransform(progress, [0, 1], ['3%', '-12%']);
  const stageRotateY = useTransform(progress, [0, 1], [6, -2]);

  const shown = reduce ? N - 1 : active;
  const mod = MODULES[shown];
  const biz = BUSINESSES[Math.floor(shown / 2)];
  const rows = exampleRows(biz, mod.id);

  const header = (
    <div className="relative z-10">
      <span
        className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white sm:text-xs"
        style={{ backgroundColor: INDIGO }}
      >
        <LayoutDashboard size={13} /> Who it is for · What you get
      </span>
      <h2 className="mt-2.5 max-w-3xl text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] text-slate-950 sm:mt-4 sm:text-4xl lg:text-[2rem] lg:leading-[1.12]">
        One login for your customer. <span style={{ color: INDIGO }}>One screen for you.</span>
      </h2>
      <p className="mt-2 hidden max-w-2xl text-sm leading-snug text-slate-600 sm:mt-3 sm:block sm:text-[15px] sm:leading-relaxed">
        Keep scrolling — each part joins the portal, and the example changes to show exactly how it
        works for your customers.
      </p>
    </div>
  );

  const moduleList = (
    <div className="mt-3.5 hidden flex-col gap-1 lg:flex" aria-hidden="true">
      {MODULES.map((m, i) => {
        const Icon = m.icon;
        const on = reduce || i === active;
        const done = !reduce && i < active;
        return (
          <div
            key={m.id}
            className={`flex min-h-[36px] items-center gap-3 rounded-2xl border px-3 py-0.5 transition-all duration-300 ${
              on
                ? 'border-[#B9B9EF] bg-[#EEEEFC] shadow-[0_14px_30px_-20px_rgba(52,52,138,0.55)]'
                : 'border-slate-200 bg-white'
            }`}
            style={on && !reduce ? { transform: 'translateX(10px)' } : undefined}
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white transition-colors duration-300"
              style={{ backgroundColor: on || done ? INDIGO : '#C7C7F2' }}
            >
              <Icon size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-extrabold leading-tight text-slate-950">{m.title}</span>
              <span className="block truncate text-[11px] leading-tight text-slate-500">{m.short}</span>
            </span>
            {done && <Check size={17} strokeWidth={3} className="shrink-0" style={{ color: INDIGO }} />}
          </div>
        );
      })}
    </div>
  );

  const portal = (animated: boolean) => (
    <div className="relative mx-auto w-full max-w-[560px]" style={{ perspective: 1200 }}>
      <div aria-hidden="true" className="absolute -right-2 top-8 h-[88%] w-[88%] rotate-[5deg] rounded-[28px] bg-[#DCDCFA]" />
      <div aria-hidden="true" className="absolute -left-2 top-5 h-[90%] w-[90%] -rotate-[4deg] rounded-[28px] border border-[#C9C9F2] bg-white" />
      <motion.div
        className="relative overflow-hidden rounded-[28px] border border-[#C9C9F2] bg-white shadow-[0_34px_70px_-28px_rgba(52,52,138,0.55)]"
        style={animated ? { rotateY: stageRotateY, transformStyle: 'preserve-3d' } : undefined}
      >
        <div className="px-4 py-2.5 text-white sm:px-6 sm:py-4" style={{ backgroundColor: INDIGO }}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 sm:text-[11px]">
                Demo preview · {biz.label}
              </p>
              <p className="mt-0.5 truncate text-lg font-black sm:text-2xl leading-tight tracking-tight text-white sm:mt-1">
                {biz.name}
              </p>
              <p className="mt-0.5 text-[12px] font-medium text-white/85 sm:mt-2 sm:text-sm sm:text-sm">Hello, {biz.user}</p>
            </div>
            <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold" style={{ color: DEEP }}>
              {mod.title}
            </span>
          </div>
        </div>

        <div className="px-3.5 py-3 sm:px-6 sm:py-4" aria-hidden="true">
          {/* module tiles — scroll var ek-ek jodtat */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            {MODULES.map((m, i) => {
              const Icon = m.icon;
              const on = !animated || i === active;
              const joined = !animated || i <= active;
              return (
                <JoinTile key={m.id} progress={animated ? progress : null} index={i} active={on}>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9 text-white transition-colors duration-300 sm:h-9 sm:w-9 sm:rounded-xl"
                    style={{ backgroundColor: joined ? INDIGO : '#C7C7F2' }}
                  >
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[11.5px] font-extrabold sm:text-sm leading-snug text-slate-950 sm:text-sm">
                      {m.tile}
                    </span>
                    <span className="hidden truncate text-[11px] leading-snug text-slate-500 sm:block">{m.short}</span>
                  </span>
                  {joined && !on && <Check size={15} strokeWidth={3} className="ml-auto shrink-0" style={{ color: INDIGO }} />}
                </JoinTile>
              );
            })}
          </div>

          {/* active module cha udaharan */}
          <div className="mt-2.5 flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-[#FAFAFF] p-2.5 sm:mt-4 sm:gap-3 sm:p-3.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: INDIGO }}>
              <Check size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-extrabold leading-snug text-slate-950 sm:text-[15px]">
                {rows[0].label}
              </span>
              <span className="block truncate text-xs leading-snug text-slate-500 sm:text-[13px]">{rows[0].sub}</span>
            </span>
            <span className="shrink-0 rounded-full bg-[#EEEEFC] px-2.5 py-1 text-[11px] font-extrabold" style={{ color: DEEP }}>
              {rows[0].tag}
            </span>
          </div>

          <div
            className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2 sm:mt-4 sm:px-4 sm:py-3 text-white sm:mt-4 sm:py-3"
            style={{ backgroundColor: DEEP }}
          >
            <span className="text-[12px] font-bold leading-snug sm:text-sm">Customer sees it. You control it.</span>
            <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold">time per project</span>
          </div>
        </div>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute -right-1 -top-3 z-10 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-extrabold shadow-[0_18px_36px_-18px_rgba(52,52,138,0.6)] sm:-right-2"
        style={{ color: DEEP, transform: 'rotate(2deg)' }}
      >
        100% code yours
      </div>
    </div>
  );

  const detail = (
    <p className="relative z-10 mt-2.5 rounded-2xl bg-[#F1F1FC] p-3 text-[13px] font-medium leading-relaxed text-slate-700 sm:mt-3 sm:p-3.5 sm:text-[15px] lg:mt-3.5">
      <strong className="text-slate-950">{mod.title}:</strong> {mod.detail}
    </p>
  );

  const trust = (
    <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-6 sm:pb-20">
      <div className="rounded-[28px] bg-[#F1F1FC] p-5 shadow-[0_30px_60px_-35px_rgba(52,52,138,0.5)] sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Built around your customers. Time decided after we see your project.
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
              We first understand your booking and status steps, then build only what your business needs.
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
          {TRUST.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 22, rotate: i % 2 ? 1 : -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-white p-4 shadow-[0_12px_28px_-22px_rgba(52,52,138,0.55)]"
            >
              <item.icon size={21} style={{ color: INDIGO }} aria-hidden="true" />
              <p className="mt-2.5 font-extrabold leading-snug text-slate-950">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.line}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="webapps-included"
      className="relative scroll-mt-24 bg-white text-left"
      aria-label="Who a customer portal is for and what is included"
    >
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        <p>
          Keep scrolling — each part joins the portal, and the example changes to show exactly how it
          works for your customers.
        </p>
        {BUSINESSES.map((b) => (
          <p key={b.id}>
            {b.label}: {b.name} — {b.booking}; {b.stages.join(', ')}; {b.doc}; {b.payment}; {b.reminder}{' '}
            {b.owner}. {b.staff}
          </p>
        ))}
        <ul>
          {MODULES.map((m) => (
            <li key={m.id}>
              {m.title}: {m.short}. {m.detail}
            </li>
          ))}
        </ul>
        <h3>Built around your customers. Time decided after we see your project.</h3>
        <p>We first understand your booking and status steps, then build only what your business needs.</p>
        <ul>
          {TRUST.map((t) => (
            <li key={t.title}>
              {t.title}: {t.line}
            </li>
          ))}
        </ul>
      </div>

      {reduce ? (
        <>
          <div className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 top-8 select-none text-[92px] font-black leading-none tracking-tight text-[#5B5BD6]/[0.06] sm:text-[150px]"
            >
              FOR YOU
            </div>
            <div className="relative z-10 mx-auto max-w-6xl">
              {header}
              <div className="mt-8 grid grid-cols-1 items-start gap-9 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
                <div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {MODULES.map((m) => (
                      <div key={m.id} className="rounded-2xl border border-slate-200 bg-white p-3.5">
                        <p className="flex items-center gap-2 font-extrabold text-slate-950">
                          <m.icon size={18} style={{ color: INDIGO }} aria-hidden="true" /> {m.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>{portal(false)}</div>
              </div>
            </div>
          </div>
          {trust}
        </>
      ) : (
        <>
          <div ref={trackRef} className="relative h-[560dvh] lg:h-[620dvh]">
            <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 top-8 select-none text-[84px] font-black leading-none tracking-tight text-[#5B5BD6]/[0.06] sm:text-[150px]"
                style={{ x: ghostX }}
              >
                FOR YOU
              </motion.div>
              <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[84px] pt-[76px] sm:px-6 sm:pb-[72px] lg:pt-[88px]">
                <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
                  <div className="min-w-0">
                    {header}
                    {moduleList}
                  </div>
                  <div className="min-w-0">
                    {portal(true)}
                    {detail}
                  </div>
                </div>
                <div className="relative z-10 mt-3 flex items-center gap-1.5 sm:gap-2" aria-hidden="true">
                  {MODULES.map((m, i) => (
                    <RailSegment key={m.id} progress={progress} index={i} active={i === active} />
                  ))}
                </div>
                <p className="relative z-10 mt-1.5 hidden text-center text-[13px] font-semibold text-slate-500 2xl:block" aria-hidden="true">
                  {mod.title} · {active + 1} of {N} — scroll to add each part
                </p>
              </div>
            </div>
          </div>
          {trust}
        </>
      )}
    </section>
  );
}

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
  BarChart3,
  BellRing,
  Boxes,
  CalendarClock,
  Check,
  FileText,
  GraduationCap,
  IndianRupee,
  KeyRound,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  UserRoundCog,
  Users,
  Wrench,
} from 'lucide-react';

const PURPLE = '#7C3AED';
const DEEP = '#4C1D95';
type Module = {
  id: string;
  icon: typeof Users;
  title: string;
  short: string;
  detail: string;
  screenTitle: string;
  screenSub: string;
  rows: { label: string; sub: string; tag: string }[];
  footer: string;
  visual: 'people' | 'timeline' | 'paper' | 'pipeline' | 'stock' | 'invoice' | 'payment' | 'chart' | 'roles' | 'mobile';
};

const MODULES: Module[] = [
  {
    id: 'customers',
    icon: Users,
    title: 'Customers / CRM',
    short: 'Every customer in one place',
    detail: 'Name, number, past orders and notes stay together. Any team member can open the customer and understand the full story.',
    screenTitle: 'Customer book',
    screenSub: 'Search once. See everything.',
    rows: [
      { label: 'Shree Constructions', sub: 'Orders, payments and notes together', tag: 'Saved' },
      { label: 'Metro Distributors', sub: 'Last talk and next follow-up visible', tag: 'Clear' },
      { label: 'Hotel Sunrise', sub: 'Service history in one screen', tag: 'Ready' },
    ],
    footer: 'No customer hiding in an old Excel file',
    visual: 'people',
  },
  {
    id: 'followups',
    icon: BellRing,
    title: 'Follow-up reminders',
    short: 'Nobody is forgotten',
    detail: 'The system shows whom to call today, what was promised, and what is pending. Pending work moves forward automatically.',
    screenTitle: 'Today’s follow-ups',
    screenSub: 'Call list ready in the morning',
    rows: [
      { label: 'Call for cement price', sub: 'Shree Constructions · promised today', tag: 'Call first' },
      { label: 'Payment follow-up', sub: 'Metro Distributors · pending', tag: 'Today' },
      { label: 'AMC visit confirm', sub: 'Hotel Sunrise · service team', tag: 'Set' },
    ],
    footer: 'Follow-up time comes to you',
    visual: 'timeline',
  },
  {
    id: 'quotations',
    icon: FileText,
    title: 'Quotations',
    short: 'Price sent, record saved',
    detail: 'Make a clean quotation, send it, and track whether the customer accepted, asked for a change, or is still deciding.',
    screenTitle: 'Quotation ready',
    screenSub: 'Send it. Track the reply.',
    rows: [
      { label: 'Items and rates added', sub: 'Your price rules stay consistent', tag: 'Ready' },
      { label: 'Sent to customer', sub: 'Quotation saved with the customer', tag: 'Sent' },
      { label: 'Reply tracked', sub: 'Accepted, changed or pending', tag: 'Visible' },
    ],
    footer: 'No quotation lost in chat history',
    visual: 'paper',
  },
  {
    id: 'orders',
    icon: PackageCheck,
    title: 'Orders',
    short: 'From enquiry to dispatch',
    detail: 'Approved quotation becomes an order without typing everything again. Everyone sees what is pending, ready and dispatched.',
    screenTitle: 'Orders moving',
    screenSub: 'One clear status for every order',
    rows: [
      { label: 'Order confirmed', sub: 'Customer and items locked in', tag: 'Done' },
      { label: 'Packing / preparation', sub: 'Team knows what to do next', tag: 'Working' },
      { label: 'Dispatch planned', sub: 'Delivery details recorded', tag: 'Ready' },
    ],
    footer: 'Order status without calling everyone',
    visual: 'pipeline',
  },
  {
    id: 'stock',
    icon: Boxes,
    title: 'Stock / godown',
    short: 'Know what is available',
    detail: 'Stock updates with orders and purchases. Low stock gives an alert before an important item finishes.',
    screenTitle: 'Godown stock',
    screenSub: 'Live stock, branch by branch',
    rows: [
      { label: 'Stock updated', sub: 'Order entry updates godown stock', tag: 'Live' },
      { label: 'Low-stock alert', sub: 'Reorder before stock finishes', tag: 'Alert' },
      { label: 'Branch transfer', sub: 'Movement recorded clearly', tag: 'Tracked' },
    ],
    footer: 'Promise only what you can deliver',
    visual: 'stock',
  },
  {
    id: 'gst',
    icon: ReceiptText,
    title: 'GST billing',
    short: 'Bill ready from the order',
    detail: 'Customer, items and tax details flow into the GST bill. Bills stay saved with the order for accounts and future checking.',
    screenTitle: 'GST bill ready',
    screenSub: 'Made from the confirmed order',
    rows: [
      { label: 'Customer details filled', sub: 'No repeated typing', tag: 'Done' },
      { label: 'GST calculated', sub: 'Tax shown clearly on the bill', tag: 'Ready' },
      { label: 'Bill saved', sub: 'Linked with order and payment', tag: 'Safe' },
    ],
    footer: 'Billing without evening confusion',
    visual: 'invoice',
  },
  {
    id: 'payments',
    icon: IndianRupee,
    title: 'Payments',
    short: 'Paid and pending, clearly',
    detail: 'See which bills are paid, partly paid or pending. Follow-up becomes easy because the balance is never a guess.',
    screenTitle: 'Payments clear',
    screenSub: 'Paid, part-paid and pending',
    rows: [
      { label: 'Payment received', sub: 'Recorded against the bill', tag: 'Paid' },
      { label: 'Part payment', sub: 'Balance still clearly visible', tag: 'Tracked' },
      { label: 'Pending follow-up', sub: 'Reminder ready for the team', tag: 'Set' },
    ],
    footer: 'Money pending is never hidden',
    visual: 'payment',
  },
  {
    id: 'reports',
    icon: BarChart3,
    title: 'Reports',
    short: 'See the business clearly',
    detail: 'Daily orders, pending work, stock alerts, payments and team activity come together in simple reports you can act on.',
    screenTitle: 'Business report',
    screenSub: 'Today, this week, this month',
    rows: [
      { label: 'Orders and dispatch', sub: 'Done and pending side by side', tag: 'Today' },
      { label: 'Payments pending', sub: 'Where follow-up is needed', tag: 'Action' },
      { label: 'Stock alerts', sub: 'What needs ordering next', tag: 'Ready' },
    ],
    footer: 'Decisions from facts, not memory',
    visual: 'chart',
  },
  {
    id: 'roles',
    icon: UserRoundCog,
    title: 'Staff roles',
    short: 'Right access for each person',
    detail: 'Owner, manager, accounts and field staff each see only what they need. Work is recorded, so responsibility stays clear.',
    screenTitle: 'Team access',
    screenSub: 'Everyone sees their own work',
    rows: [
      { label: 'Owner', sub: 'Full business view', tag: 'All access' },
      { label: 'Accounts', sub: 'Bills and payments', tag: 'Accounts' },
      { label: 'Field staff', sub: 'Assigned visits and updates', tag: 'My work' },
    ],
    footer: 'Control without stopping the team',
    visual: 'roles',
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Works on mobile',
    short: 'Office work from anywhere',
    detail: 'Check follow-ups, orders, stock and payments from your phone. The same system works for office, godown and field team.',
    screenTitle: 'Your system, in your pocket',
    screenSub: 'Office, godown and field — connected',
    rows: [
      { label: 'Follow-up on mobile', sub: 'Call list wherever you are', tag: 'Ready' },
      { label: 'Order update', sub: 'Team updates from the field', tag: 'Live' },
      { label: 'Payment check', sub: 'Pending balance in seconds', tag: 'Clear' },
    ],
    footer: 'Business does not wait for the office',
    visual: 'mobile',
  },
];

const TRUST = [
  {
    icon: CalendarClock,
    title: 'Time decided per project',
    line: 'Clear time and price before we start.',
  },
  {
    icon: KeyRound,
    title: '100% code & data yours',
    line: 'Ownership stays in your name. No lock-in.',
  },
  {
    icon: Wrench,
    title: 'Built your way',
    line: 'Around your rules, approvals and daily steps.',
  },
  {
    icon: GraduationCap,
    title: 'Training + support',
    line: 'Your team learns it, and help stays close.',
  },
  {
    icon: ShieldCheck,
    title: 'Data safe',
    line: 'Private system, controlled staff access.',
  },
] as const;


const N = MODULES.length;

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
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -44] : [44, 0, 0, -44]);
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

/* ───────────────────────── module visual (static final state, layer scroll var yeto) ───────────────────────── */

function VisualGraphic({ module }: { module: Module }) {
  if (module.visual === 'chart') {
    return (
      <div className="flex h-full items-end gap-2.5 rounded-2xl bg-[#FAF8FF] px-4 pb-3 pt-4 ring-1 ring-violet-100" aria-hidden="true">
        {[38, 58, 46, 74, 64, 92].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-lg"
            style={{ height: `${h}%`, backgroundColor: i === 5 ? PURPLE : '#C4B5FD' }}
          />
        ))}
      </div>
    );
  }

  if (module.visual === 'pipeline') {
    return (
      <div className="flex h-full items-center rounded-2xl bg-[#FAF8FF] px-4 ring-1 ring-violet-100" aria-hidden="true">
        <div className="flex w-full items-center">
          {['Enquiry', 'Order', 'Ready', 'Dispatch'].map((label, i) => (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className="grid h-9 w-9 place-items-center rounded-full text-white shadow-md"
                  style={{ backgroundColor: i < 3 ? PURPLE : '#C4B5FD' }}
                >
                  <Check size={16} strokeWidth={3} />
                </span>
                <span className="text-[10px] font-extrabold text-slate-600">{label}</span>
              </div>
              {i < 3 && <span className="mx-1 mb-5 h-1 flex-1 rounded-full bg-violet-200" />}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (module.visual === 'stock') {
    return (
      <div className="grid h-full grid-cols-4 gap-2" aria-hidden="true">
        {[Boxes, Boxes, Boxes, BellRing].map((Icon, i) => (
          <div
            key={i}
            className={`grid place-items-center rounded-2xl ring-1 ${i === 3 ? 'bg-orange-50 text-orange-500 ring-orange-100' : 'bg-[#FAF8FF] text-[#7C3AED] ring-violet-100'}`}
          >
            <Icon size={28} />
          </div>
        ))}
      </div>
    );
  }

  if (module.visual === 'mobile') {
    return (
      <div className="relative mx-auto h-full w-44" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[92%] w-[68px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border-[5px] border-slate-900 bg-white p-2 shadow-xl">
          <span className="mx-auto block h-1 w-8 rounded-full bg-slate-300" />
          <span className="mt-2.5 block rounded-lg px-1.5 py-1 text-center text-[9px] font-extrabold text-white" style={{ backgroundColor: PURPLE }}>
            Follow-up
          </span>
          <span className="mt-1.5 block h-2 rounded bg-violet-100" />
          <span className="mt-1 block h-2 w-4/5 rounded bg-violet-100" />
        </div>
        <span
          className="absolute -right-3 top-2 rotate-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white shadow-lg"
          style={{ backgroundColor: PURPLE }}
        >
          Order live
        </span>
        <span className="absolute -left-4 bottom-2 -rotate-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold text-slate-800 shadow-lg ring-1 ring-slate-200">
          Payment clear
        </span>
      </div>
    );
  }

  if (module.visual === 'paper' || module.visual === 'invoice') {
    return (
      <div className="relative mx-auto h-full max-w-[280px]" aria-hidden="true">
        <div className="absolute inset-x-8 top-2 h-[86%] -rotate-3 rounded-xl bg-violet-100" />
        <div className="relative mx-auto h-full w-52 -rotate-1 rounded-xl bg-white p-4 shadow-xl ring-1 ring-slate-200">
          <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: PURPLE }}>
            {module.visual === 'invoice' ? 'GST BILL' : 'QUOTATION'}
          </p>
          <div className="mt-2.5 space-y-2">
            <span className="block h-2 rounded bg-slate-200" />
            <span className="block h-2 w-4/5 rounded bg-slate-200" />
            <span className="block h-2 w-3/5 rounded bg-violet-200" />
          </div>
          <span className="absolute bottom-3 right-3 rounded-full px-2 py-1 text-[9px] font-extrabold text-white" style={{ backgroundColor: PURPLE }}>
            Ready
          </span>
        </div>
      </div>
    );
  }

  if (module.visual === 'payment') {
    return (
      <div className="flex h-full items-center justify-center gap-5 rounded-2xl bg-[#FAF8FF] px-4 ring-1 ring-violet-100" aria-hidden="true">
        <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full sm:h-24 sm:w-24" style={{ background: `conic-gradient(${PURPLE} 0 72%, #DDD6FE 72% 100%)` }}>
          <span className="grid h-[56px] w-[56px] place-items-center rounded-full bg-white text-center text-[11px] font-black leading-tight text-slate-900 sm:h-[68px] sm:w-[68px]">
            Paid
            <br />
            + pending
          </span>
        </div>
        <div className="space-y-2 text-xs font-extrabold text-slate-700">
          <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PURPLE }} /> Payment received</p>
          <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-violet-200" /> Balance pending</p>
        </div>
      </div>
    );
  }

  // people / timeline / roles: connected avatars + line
  return (
    <div className="relative flex h-full items-center rounded-2xl bg-[#FAF8FF] px-5 ring-1 ring-violet-100" aria-hidden="true">
      <span className="absolute left-10 right-10 top-1/2 h-1 -translate-y-1/2 rounded-full bg-violet-200" />
      <div className="relative flex w-full items-center justify-between">
        {['Owner', 'Team', 'Customer'].map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <span
              className="grid h-12 w-12 place-items-center rounded-full border-4 border-white text-white shadow-lg sm:h-14 sm:w-14"
              style={{ backgroundColor: i === 1 ? DEEP : PURPLE }}
            >
              <Users size={22} />
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-slate-700 ring-1 ring-slate-200">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── dashboard layer ───────────────────────── */

function DashboardLayer({ module, index }: { module: Module; index: number }) {
  const Icon = module.icon;
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5" style={{ backgroundColor: PURPLE }}>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/20 text-white sm:h-11 sm:w-11">
          <Icon size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-extrabold leading-tight sm:text-lg" style={{ color: '#FFFFFF' }}>
            {module.screenTitle}
          </p>
          <p className="truncate text-[12px] font-semibold leading-tight sm:text-[13px]" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {module.screenSub}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-white/20 px-3 py-1.5 text-[12px] font-extrabold text-white">
          {index + 1} / {N}
        </span>
      </div>

      <div className="min-h-0 flex-1 p-3 sm:p-4">
        <div className="h-[64px] sm:h-[92px]">
          <VisualGraphic module={module} />
        </div>
        <div className="mt-2.5 space-y-2 sm:mt-3.5 sm:space-y-2.5">
          {module.rows.map((row) => (
            <div key={row.label} className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 bg-white px-3 py-1.5 sm:px-3.5 sm:py-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-white sm:h-8 sm:w-8" style={{ backgroundColor: PURPLE }}>
                <Check size={14} strokeWidth={3.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-extrabold leading-tight text-slate-950 sm:text-[15px]">{row.label}</span>
                <span className="block truncate text-[11px] font-medium leading-tight text-slate-500 sm:text-[13px]">{row.sub}</span>
              </span>
              <span className="shrink-0 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-extrabold" style={{ color: DEEP }}>
                {row.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-2.5 sm:px-5 sm:py-3">
        <p className="flex items-center gap-2 text-[13px] font-extrabold leading-tight text-slate-800 sm:text-sm">
          <Check size={16} strokeWidth={3} style={{ color: PURPLE }} /> {module.footer}
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── module chip (scroll var bharte, button nahi) ───────────────────────── */

function ModuleChip({
  progress,
  module,
  index,
  active,
}: {
  progress: MotionValue<number>;
  module: Module;
  index: number;
  active: number;
}) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  const Icon = module.icon;
  const isActive = index === active;
  const joined = index < active;
  return (
    <div
      aria-hidden="true"
      className={`relative flex min-h-[52px] items-center gap-3 overflow-hidden rounded-2xl px-3.5 py-2.5 ring-1 transition-shadow duration-300 ${
        isActive ? 'shadow-[0_18px_34px_-18px_rgba(124,58,237,0.8)] ring-2' : 'ring-violet-100'
      }`}
      style={{ backgroundColor: '#FAF8FF', ['--tw-ring-color' as string]: isActive ? PURPLE : undefined }}
    >
      <motion.span
        className="absolute inset-0 origin-left"
        style={{ scaleX: fill, backgroundColor: '#EDE9FE' }}
      />
      <span
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-300"
        style={{
          backgroundColor: isActive || joined ? PURPLE : '#FFFFFF',
          color: isActive || joined ? '#FFFFFF' : PURPLE,
          boxShadow: isActive || joined ? undefined : 'inset 0 0 0 1px #EDE9FE',
        }}
      >
        <Icon size={19} />
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block truncate text-[15px] font-extrabold leading-snug text-slate-950">{module.title}</span>
        <span className="block truncate text-xs font-semibold leading-snug text-slate-500">{module.short}</span>
      </span>
      {(isActive || joined) && (
        <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ backgroundColor: PURPLE }}>
          <Check size={13} strokeWidth={3.5} />
        </span>
      )}
    </div>
  );
}

function ModuleIconChip({
  progress,
  module,
  index,
  active,
}: {
  progress: MotionValue<number>;
  module: Module;
  index: number;
  active: number;
}) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  const Icon = module.icon;
  const isActive = index === active;
  const joined = index < active;
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[50px] flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl ring-1 ring-violet-100"
      style={{ backgroundColor: '#FAF8FF', boxShadow: isActive ? `inset 0 0 0 2px ${PURPLE}` : undefined }}
    >
      <motion.span className="absolute inset-0 origin-left" style={{ scaleX: fill, backgroundColor: '#EDE9FE' }} />
      <span
        className="relative grid h-6 w-6 place-items-center rounded-lg transition-colors duration-300"
        style={{
          backgroundColor: isActive || joined ? PURPLE : '#FFFFFF',
          color: isActive || joined ? '#FFFFFF' : PURPLE,
        }}
      >
        <Icon size={15} />
      </span>
      <span className="relative w-full truncate px-1 text-center text-[9px] font-extrabold leading-none text-slate-700">
        {module.title}
      </span>
    </div>
  );
}

function DetailLayer({ module }: { module: Module }) {
  const Icon = module.icon;
  return (
    <div className="flex h-full flex-col justify-center rounded-3xl bg-[#F6F2FE] px-5 py-4 ring-1 ring-violet-100 sm:px-6">
      <p className="flex items-center gap-2 text-base font-extrabold text-slate-950 sm:text-lg">
        <Icon size={20} style={{ color: PURPLE }} aria-hidden="true" />
        {module.title}
      </p>
      <p className="mt-1 text-[13px] font-medium leading-snug text-slate-700 sm:text-[15px] sm:leading-relaxed">
        {module.detail}
      </p>
    </div>
  );
}

/* ───────────────────────── trust (pin nantar, scroll var yeto) ───────────────────────── */

function TrustCard({
  progress,
  index,
  total,
  children,
  className,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  children: React.ReactNode;
  className?: string;
}) {
  const from = index / (total + 1);
  const to = from + 0.55 / (total + 1);
  const opacity = useTransform(progress, [from, to], [0, 1]);
  const y = useTransform(progress, [from, to], [26, 0]);
  const rotate = useTransform(progress, [from, to], [index % 2 ? 1.2 : -1.2, 0]);
  return (
    <motion.div className={className} style={{ opacity, y, rotate }}>
      {children}
    </motion.div>
  );
}

function TrustBlock({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.45'] });
  const progress = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0, 0, 1, 1]);
  const ghostX = useTransform(progress, [0, 1], ['4%', '-10%']);
  const cards = TRUST.slice(1);

  const inner = (
    <div className="relative grid gap-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
          Time + trust
        </p>
        <h3 className="mt-2 text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl">
          Time decided after we see your project.
          <span className="block" style={{ color: PURPLE }}>Built around your work.</span>
        </h3>
        <div className="mt-5 flex items-end gap-1.5" aria-hidden="true">
          {[26, 34, 30, 42, 38, 50, 46, 58, 54, 66].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-md"
              style={{ height: h, backgroundColor: i < 6 ? PURPLE : '#C4B5FD', opacity: 0.45 + i * 0.06 }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
          <span>Excel + memory</span>
          <span>One clear system</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 min-[520px]:grid-cols-2 xl:grid-cols-3">
        {cards.map((item, i) => {
          const Icon = item.icon;
          const card = (
            <div className="h-full rounded-2xl bg-white p-4 shadow-[0_16px_32px_-22px_rgba(76,29,149,0.55)] ring-1 ring-violet-100">
              <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ backgroundColor: PURPLE }}>
                <Icon size={19} />
              </span>
              <p className="mt-3 text-[15px] font-extrabold leading-snug text-slate-950">{item.title}</p>
              <p className="mt-1 text-[13px] font-medium leading-relaxed text-slate-600">{item.line}</p>
            </div>
          );
          return reduce ? (
            <div key={item.title} className={i === 3 ? 'min-[520px]:col-span-2 xl:col-span-1' : undefined}>
              {card}
            </div>
          ) : (
            <TrustCard
              key={item.title}
              progress={progress}
              index={i}
              total={cards.length + 1}
              className={i === 3 ? 'min-[520px]:col-span-2 xl:col-span-1' : undefined}
            >
              {card}
            </TrustCard>
          );
        })}
        {reduce ? (
          <div className="flex items-center gap-3 rounded-2xl p-4 text-white shadow-[0_18px_34px_-20px_rgba(76,29,149,0.8)]" style={{ backgroundColor: DEEP }}>
            <CalendarClock size={28} className="shrink-0" />
            <p className="text-[15px] font-extrabold leading-snug" style={{ color: '#FFFFFF' }}>
              Price and time clear before we start.{' '}
              <span className="font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>No surprises later.</span>
            </p>
          </div>
        ) : (
          <TrustCard progress={progress} index={cards.length} total={cards.length + 1}>
            <div className="flex h-full items-center gap-3 rounded-2xl p-4 text-white shadow-[0_18px_34px_-20px_rgba(76,29,149,0.8)]" style={{ backgroundColor: DEEP }}>
              <CalendarClock size={28} className="shrink-0" />
              <p className="text-[15px] font-extrabold leading-snug" style={{ color: '#FFFFFF' }}>
                Price and time clear before we start.{' '}
                <span className="font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>No surprises later.</span>
              </p>
            </div>
          </TrustCard>
        )}
      </div>
    </div>
  );

  return (
    <div ref={ref} className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-6 sm:pb-20">
      <div className="relative overflow-hidden rounded-[28px] bg-[#F6F2FE] p-5 ring-1 ring-violet-100 sm:p-7">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-5 select-none text-[76px] font-black leading-none text-[#7C3AED]/[0.07] sm:text-[105px]"
          style={reduce ? undefined : { x: ghostX }}
        >
          YOURS
        </motion.div>
        {inner}
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function SoftwareIncluded() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const ghostX = useTransform(progress, [0, 1], ['3%', '-14%']);
  const stageRotateY = useTransform(progress, [0, 1], [7, 2]);

  const header = (
    <div className="relative z-10">
      <span className="block text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
        Everything it does
      </span>
      <h2 className="mt-2 max-w-3xl text-[1.4rem] font-extrabold leading-tight tracking-tight text-slate-950 sm:mt-2.5 sm:text-4xl">
        One system. <span style={{ color: PURPLE }}>Every part of your work.</span>
      </h2>
      <p className="mt-1.5 max-w-3xl text-[13px] font-medium leading-snug text-slate-600 sm:mt-2.5 sm:text-base sm:leading-relaxed">
        Keep scrolling — each part joins the dashboard one by one, customer to payment, godown to mobile.
      </p>
    </div>
  );

  return (
    <section
      id="software-included"
      className="relative scroll-mt-20 bg-white text-left"
      aria-label="Everything your business software does, with time and ownership"
    >
      <div className="sr-only">
        <p>Keep scrolling — each part joins the dashboard one by one, customer to payment, godown to mobile.</p>
        {MODULES.map((m) => (
          <div key={m.id}>
            <h3>
              {m.title}: {m.short}
            </h3>
            <p>{m.detail}</p>
            <ul>
              {m.rows.map((r) => (
                <li key={r.label}>
                  {r.label} — {r.sub} ({r.tag})
                </li>
              ))}
            </ul>
            <p>{m.footer}</p>
          </div>
        ))}
        <h3>Time decided after we see your project. Built around your work.</h3>
        <ul>
          {TRUST.map((t) => (
            <li key={t.title}>
              {t.title}: {t.line}
            </li>
          ))}
        </ul>
        <p>Price and time clear before we start. No surprises later.</p>
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 pt-16 sm:px-6 sm:pt-20">
          <div className="relative z-10 mx-auto max-w-6xl">
            {header}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {MODULES.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.id} className="rounded-3xl border border-purple-100 bg-white p-5 shadow-[0_20px_40px_-26px_rgba(76,29,149,0.5)]">
                    <p className="flex items-center gap-2.5 text-lg font-extrabold text-slate-950">
                      <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ backgroundColor: PURPLE }}>
                        <Icon size={19} />
                      </span>
                      {m.title}
                    </p>
                    <p className="mt-1 text-sm font-bold" style={{ color: PURPLE }}>{m.short}</p>
                    <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700">{m.detail}</p>
                    <ul className="mt-3 space-y-1.5">
                      {m.rows.map((r) => (
                        <li key={r.label} className="flex items-start gap-2 text-sm font-semibold text-slate-800">
                          <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0" style={{ color: PURPLE }} />
                          {r.label} — <span className="font-medium text-slate-500">{r.sub}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm font-extrabold text-slate-800">{m.footer}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-14">
            <TrustBlock reduce />
          </div>
        </div>
      ) : (
        <>
          <div ref={trackRef} className="relative h-[540dvh] lg:h-[620dvh]">
            <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 top-8 select-none whitespace-nowrap text-[90px] font-black leading-none tracking-tight text-[#7C3AED]/[0.055] sm:text-[165px]"
                style={{ x: ghostX }}
              >
                ALL WORK
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: 'radial-gradient(720px circle at 85% 15%, rgba(124,58,237,0.09), transparent 62%)' }}
              />

              <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[80px] pt-[80px] sm:px-6 sm:pb-12 lg:pt-[92px]">
                {header}

                <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 items-center gap-4 sm:mt-6 lg:grid-cols-2 lg:gap-12">
                  {/* dashboard pin */}
                  <div className="relative order-1 mx-auto w-full max-w-[560px] lg:order-2" style={{ perspective: 1250 }}>
                    <span className="absolute -top-3 right-3 z-30 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      Demo preview
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -left-2 top-16 z-30 hidden -rotate-3 items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-extrabold text-slate-800 shadow-lg ring-1 ring-slate-200 sm:flex"
                    >
                      <Smartphone size={14} style={{ color: PURPLE }} /> Mobile ready
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 bottom-16 z-30 hidden rotate-3 items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-extrabold text-white shadow-lg sm:flex"
                      style={{ backgroundColor: PURPLE }}
                    >
                      <KeyRound size={14} /> 100% yours
                    </span>

                    <motion.div className="relative" style={{ rotateY: stageRotateY, transformStyle: 'preserve-3d' }}>
                      <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px]" style={{ backgroundColor: PURPLE, opacity: 0.2 }} />
                      <div aria-hidden="true" className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-1 rounded-[28px] bg-violet-100" />
                      <div className="relative flex h-[318px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_38px_75px_-30px_rgba(76,29,149,0.5)] sm:h-[446px]">
                        {/* sidebar: module jodtat tase icon ujalto */}
                        <div className="flex w-[46px] shrink-0 flex-col items-center justify-center gap-1 border-r border-slate-100 bg-[#FAF8FF] py-3 sm:w-[54px] sm:gap-1.5" aria-hidden="true">
                          {MODULES.map((m, i) => {
                            const Icon = m.icon;
                            const on = i <= active;
                            return (
                              <span
                                key={m.id}
                                className="grid h-6 w-6 place-items-center rounded-lg transition-colors duration-300 sm:h-8 sm:w-8 sm:rounded-xl"
                                style={{
                                  backgroundColor: on ? PURPLE : 'transparent',
                                  color: on ? '#FFFFFF' : '#94A3B8',
                                }}
                              >
                                <Icon size={15} />
                              </span>
                            );
                          })}
                        </div>
                        <div className="relative min-w-0 flex-1">
                          {MODULES.map((m, i) => (
                            <SceneLayer key={m.id} progress={progress} index={i}>
                              <DashboardLayer module={m} index={i} />
                            </SceneLayer>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* module list + detail (desktop) */}
                  <div className="order-2 hidden min-w-0 lg:order-1 lg:block">
                    <div className="grid grid-cols-2 gap-2.5">
                      {MODULES.map((m, i) => (
                        <ModuleChip key={m.id} progress={progress} module={m} index={i} active={active} />
                      ))}
                    </div>
                    <div className="relative mt-3.5 h-[112px]">
                      {MODULES.map((m, i) => (
                        <SceneLayer key={m.id} progress={progress} index={i}>
                          <DetailLayer module={m} />
                        </SceneLayer>
                      ))}
                    </div>
                  </div>

                  {/* module icon grid + detail (mobile) */}
                  <div className="order-2 min-w-0 lg:hidden">
                    <div className="grid grid-cols-5 gap-2">
                      {MODULES.map((m, i) => (
                        <ModuleIconChip key={m.id} progress={progress} module={m} index={i} active={active} />
                      ))}
                    </div>
                    <div className="relative mt-2.5 h-[92px]">
                      {MODULES.map((m, i) => (
                        <SceneLayer key={m.id} progress={progress} index={i}>
                          <DetailLayer module={m} />
                        </SceneLayer>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <TrustBlock reduce={false} />
        </>
      )}
    </section>
  );
}

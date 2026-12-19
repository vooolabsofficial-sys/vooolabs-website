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
const EASING = [0.22, 1, 0.36, 1] as const;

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

function VisualGraphic({ module, reduce }: { module: Module; reduce: boolean }) {
  if (module.visual === 'chart') {
    return (
      <div className="flex h-24 items-end gap-2.5 rounded-2xl bg-[#FAF8FF] px-4 pb-3 pt-4 ring-1 ring-violet-100" aria-hidden="true">
        {[38, 58, 46, 74, 64, 92].map((h, i) => (
          <motion.span
            key={i}
            initial={reduce ? false : { height: 8 }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.65, delay: reduce ? 0 : i * 0.08, ease: EASING }}
            className="flex-1 rounded-t-lg"
            style={{ backgroundColor: i === 5 ? PURPLE : '#C4B5FD' }}
          />
        ))}
      </div>
    );
  }

  if (module.visual === 'pipeline') {
    return (
      <div className="rounded-2xl bg-[#FAF8FF] px-4 py-4 ring-1 ring-violet-100" aria-hidden="true">
        <div className="flex items-center">
          {['Enquiry', 'Order', 'Ready', 'Dispatch'].map((label, i) => (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <motion.span
                  initial={reduce ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 16, delay: reduce ? 0 : i * 0.16 }}
                  className="grid h-9 w-9 place-items-center rounded-full text-white shadow-md"
                  style={{ backgroundColor: i < 3 ? PURPLE : '#C4B5FD' }}
                >
                  <Check size={16} strokeWidth={3} />
                </motion.span>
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
      <div className="grid grid-cols-4 gap-2" aria-hidden="true">
        {[Boxes, Boxes, Boxes, BellRing].map((Icon, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { y: 14, opacity: 0, rotate: i % 2 ? 3 : -3 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.1, ease: EASING }}
            className={`grid h-20 place-items-center rounded-2xl ring-1 ${i === 3 ? 'bg-orange-50 text-orange-500 ring-orange-100' : 'bg-[#FAF8FF] text-[#7C3AED] ring-violet-100'}`}
          >
            <Icon size={30} />
          </motion.div>
        ))}
      </div>
    );
  }

  if (module.visual === 'mobile') {
    return (
      <div className="relative mx-auto h-28 w-40" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-28 w-[72px] -translate-x-1/2 rounded-[20px] border-[5px] border-slate-900 bg-white p-2 shadow-xl">
          <span className="mx-auto block h-1 w-8 rounded-full bg-slate-300" />
          <span className="mt-3 block rounded-lg px-1.5 py-1 text-center text-[9px] font-extrabold text-white" style={{ backgroundColor: PURPLE }}>
            Follow-up
          </span>
          <span className="mt-1.5 block h-2 rounded bg-violet-100" />
          <span className="mt-1 block h-2 w-4/5 rounded bg-violet-100" />
        </div>
        <motion.span
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-2 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white shadow-lg"
          style={{ backgroundColor: PURPLE }}
        >
          Order live
        </motion.span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-3 bottom-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold text-slate-800 shadow-lg ring-1 ring-slate-200"
        >
          Payment clear
        </motion.span>
      </div>
    );
  }

  if (module.visual === 'paper' || module.visual === 'invoice') {
    return (
      <div className="relative mx-auto h-28 max-w-[280px]" aria-hidden="true">
        <div className="absolute inset-x-8 top-2 h-24 rotate-[-3deg] rounded-xl bg-violet-100" />
        <motion.div
          initial={reduce ? false : { y: 12, rotate: 2, opacity: 0 }}
          animate={{ y: 0, rotate: -1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASING }}
          className="relative mx-auto h-28 w-52 rounded-xl bg-white p-4 shadow-xl ring-1 ring-slate-200"
        >
          <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: PURPLE }}>
            {module.visual === 'invoice' ? 'GST BILL' : 'QUOTATION'}
          </p>
          <div className="mt-3 space-y-2">
            <span className="block h-2 rounded bg-slate-200" />
            <span className="block h-2 w-4/5 rounded bg-slate-200" />
            <span className="block h-2 w-3/5 rounded bg-violet-200" />
          </div>
          <span className="absolute bottom-3 right-3 rounded-full px-2 py-1 text-[9px] font-extrabold text-white" style={{ backgroundColor: PURPLE }}>
            Ready
          </span>
        </motion.div>
      </div>
    );
  }

  if (module.visual === 'payment') {
    return (
      <div className="flex items-center justify-center gap-5 rounded-2xl bg-[#FAF8FF] px-4 py-3 ring-1 ring-violet-100" aria-hidden="true">
        <div className="relative grid h-24 w-24 place-items-center rounded-full" style={{ background: `conic-gradient(${PURPLE} 0 72%, #DDD6FE 72% 100%)` }}>
          <span className="grid h-[68px] w-[68px] place-items-center rounded-full bg-white text-center text-[11px] font-black leading-tight text-slate-900">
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
    <div className="relative rounded-2xl bg-[#FAF8FF] px-5 py-5 ring-1 ring-violet-100" aria-hidden="true">
      <span className="absolute left-10 right-10 top-1/2 h-1 -translate-y-1/2 rounded-full bg-violet-200" />
      <div className="relative flex items-center justify-between">
        {['Owner', 'Team', 'Customer'].map((label, i) => (
          <motion.div
            key={label}
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: reduce ? 0 : i * 0.14 }}
            className="flex flex-col items-center gap-1.5"
          >
            <span
              className="grid h-14 w-14 place-items-center rounded-full border-4 border-white text-white shadow-lg"
              style={{ backgroundColor: i === 1 ? DEEP : PURPLE }}
            >
              <Users size={22} />
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-slate-700 ring-1 ring-slate-200">{label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function SoftwareIncluded() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = MODULES[active];
  const CurrentIcon = current.icon;

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % MODULES.length), 3200);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [3, 11]), { stiffness: 120, damping: 17 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, 1]), { stiffness: 120, damping: 17 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="software-included"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 text-left sm:py-20"
      aria-label="Everything your business software does, with time and ownership"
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
        className="pointer-events-none absolute -right-3 top-5 select-none text-[105px] font-black leading-none tracking-tight text-[#7C3AED]/[0.055] sm:text-[165px]"
      >
        ALL WORK
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <span className="block text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
          Everything it does
        </span>
        <h2 className="mt-2.5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          One system. <span style={{ color: PURPLE }}>Every part of your work.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
          Tap any part. The dashboard shows exactly how that work becomes simple — customer to payment, godown to mobile.
        </p>

        <div className="mt-11 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-12">
          {/* module controls */}
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 gap-2.5 min-[430px]:grid-cols-2" role="tablist" aria-label="Software modules">
              {MODULES.map((m, i) => {
                const Icon = m.icon;
                const isActive = i === active;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActive(i);
                      setPaused(true);
                    }}
                    className={`flex min-h-[68px] items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                      isActive
                        ? 'text-white shadow-[0_20px_36px_-18px_rgba(124,58,237,0.85)]'
                        : 'bg-[#FAF8FF] text-slate-950 ring-1 ring-violet-100 hover:bg-violet-50 hover:ring-violet-200'
                    }`}
                    style={isActive ? { backgroundColor: PURPLE } : undefined}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${isActive ? 'bg-white/20 text-white' : 'bg-white ring-1 ring-violet-100'}`}>
                      <Icon size={19} style={isActive ? undefined : { color: PURPLE }} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-extrabold leading-snug">{m.title}</span>
                      <span className={`block text-xs font-semibold leading-snug ${isActive ? 'text-white/85' : 'text-slate-500'}`}>{m.short}</span>
                    </span>
                    {isActive && <Check className="ml-auto h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 min-h-[126px] rounded-3xl bg-[#F6F2FE] p-6 ring-1 ring-violet-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASING }}
                >
                  <p className="flex items-center gap-2 text-lg font-extrabold text-slate-950">
                    <CurrentIcon size={20} style={{ color: PURPLE }} aria-hidden="true" />
                    {current.title}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-slate-700">{current.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* interactive dashboard poster */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-24">
            <div
              ref={stageRef}
              onMouseMove={onMouseMove}
              className="relative mx-auto w-full max-w-[560px]"
              style={{ perspective: 1250 }}
            >
              <span className="absolute -top-3 right-3 z-20 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Demo preview
              </span>
              <motion.div
                animate={reduce ? undefined : { y: [0, -5, 0], rotate: -4 }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 top-16 z-20 hidden items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-extrabold text-slate-800 shadow-lg ring-1 ring-slate-200 sm:flex"
                aria-hidden="true"
              >
                <Smartphone size={14} style={{ color: PURPLE }} /> Mobile ready
              </motion.div>
              <motion.div
                animate={reduce ? undefined : { y: [0, 5, 0], rotate: 3 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-2 bottom-20 z-20 hidden items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-extrabold text-white shadow-lg sm:flex"
                style={{ backgroundColor: PURPLE }}
                aria-hidden="true"
              >
                <KeyRound size={14} /> 100% yours
              </motion.div>

              <motion.div style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }} className="relative">
                <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px]" style={{ backgroundColor: PURPLE, opacity: 0.2 }} />
                <div aria-hidden="true" className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-1 rounded-[28px] bg-violet-100" />

                <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_38px_75px_-30px_rgba(76,29,149,0.5)]">
                  <div className="flex items-center gap-3 px-5 py-4 text-white" style={{ backgroundColor: PURPLE }}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/20">
                      <CurrentIcon size={21} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={current.id + '-head'}
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -8 }}
                          transition={{ duration: 0.3, ease: EASING }}
                        >
                          <p className="text-lg font-extrabold leading-tight" style={{ color: '#FFFFFF' }}>{current.screenTitle}</p>
                          <p className="text-[13px] font-semibold leading-snug" style={{ color: 'rgba(255,255,255,0.85)' }}>{current.screenSub}</p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/20 px-3 py-1.5 text-[12px] font-extrabold">
                      {active + 1} / {MODULES.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-[52px_minmax(0,1fr)]">
                    <div className="flex flex-col items-center gap-2 border-r border-slate-100 bg-[#FAF8FF] py-4" aria-hidden="true">
                      {MODULES.slice(0, 7).map((m) => {
                        const Icon = m.icon;
                        const isActive = m.id === current.id;
                        return (
                          <span
                            key={m.id}
                            className={`grid h-9 w-9 place-items-center rounded-xl transition-all duration-300 ${isActive ? 'text-white shadow-md' : 'text-slate-400'}`}
                            style={isActive ? { backgroundColor: PURPLE } : undefined}
                          >
                            <Icon size={16} />
                          </span>
                        );
                      })}
                    </div>

                    <div className="min-w-0 p-4 sm:p-5">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={current.id + '-body'}
                          initial={reduce ? false : { opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={reduce ? undefined : { opacity: 0, x: -18 }}
                          transition={{ duration: 0.4, ease: EASING }}
                        >
                          <VisualGraphic module={current} reduce={reduce} />
                          <div className="mt-4 space-y-2.5">
                            {current.rows.map((row, i) => (
                              <motion.div
                                key={row.label}
                                initial={reduce ? false : { opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: reduce ? 0 : 0.1 + i * 0.12, ease: EASING }}
                                className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 bg-white px-3.5 py-3"
                              >
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white" style={{ backgroundColor: PURPLE }}>
                                  <Check size={15} strokeWidth={3.5} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block text-[14px] font-extrabold leading-snug text-slate-950 sm:text-[15px]">{row.label}</span>
                                  <span className="block text-[12px] font-medium leading-snug text-slate-500 sm:text-[13px]">{row.sub}</span>
                                </span>
                                <span className="shrink-0 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-extrabold" style={{ color: DEEP }}>
                                  {row.tag}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 px-5 py-3.5">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={current.id + '-footer'}
                        initial={reduce ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: EASING }}
                        className="flex items-center gap-2 text-sm font-extrabold text-slate-800"
                      >
                        <Check size={16} strokeWidth={3} style={{ color: PURPLE }} /> {current.footer}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

              <div className="mx-auto mt-7 h-1.5 max-w-[480px] overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: PURPLE }}
                  animate={{ width: `${((active + 1) / MODULES.length) * 100}%` }}
                  transition={{ duration: reduce ? 0 : 0.55, ease: EASING }}
                />
              </div>
              <p className="mt-2.5 text-center text-sm font-semibold text-slate-500">
                {current.title} · tap another part to see it work
              </p>
            </div>
          </div>
        </div>

        {/* time + trust, integrated */}
        <div className="relative mt-14 overflow-hidden rounded-[28px] bg-[#F6F2FE] p-5 ring-1 ring-violet-100 sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-5 select-none text-[76px] font-black leading-none text-[#7C3AED]/[0.07] sm:text-[105px]"
          >
            YOURS
          </div>
          <div className="relative grid gap-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: PURPLE }}>
                Time + trust
              </p>
              <h3 className="mt-2 text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl">
                Time decided after we see your project.
                <span className="block" style={{ color: PURPLE }}>Built around your work.</span>
              </h3>
              <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={reduce ? false : { scaleY: 0.25, opacity: 0.35 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.07, ease: EASING }}
                    className="h-9 flex-1 origin-bottom rounded-md"
                    style={{ backgroundColor: i < 6 ? PURPLE : '#C4B5FD' }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                <span>Week 1</span>
                <span>Launch step by step</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 min-[520px]:grid-cols-2 xl:grid-cols-3">
              {TRUST.slice(1).map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={reduce ? false : { opacity: 0, y: 16, rotate: i % 2 ? 1 : -1 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.09, ease: EASING }}
                    className={`rounded-2xl bg-white p-4 shadow-[0_16px_32px_-22px_rgba(76,29,149,0.55)] ring-1 ring-violet-100 ${i === 3 ? 'min-[520px]:col-span-2 xl:col-span-1' : ''}`}
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ backgroundColor: PURPLE }}>
                      <Icon size={19} />
                    </span>
                    <p className="mt-3 text-[15px] font-extrabold leading-snug text-slate-950">{item.title}</p>
                    <p className="mt-1 text-[13px] font-medium leading-relaxed text-slate-600">{item.line}</p>
                  </motion.div>
                );
              })}
              <div className="flex items-center gap-3 rounded-2xl p-4 text-white shadow-[0_18px_34px_-20px_rgba(76,29,149,0.8)]" style={{ backgroundColor: DEEP }}>
                <CalendarClock size={28} className="shrink-0" />
                <p className="text-[15px] font-extrabold leading-snug" style={{ color: '#FFFFFF' }}>
                  Price and time clear before we start. <span className="font-semibold text-white/80">No surprises later.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

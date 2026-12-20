import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  BadgeCheck,
  Check,
  Globe,
  KeyRound,
  Lock,
  MessageCircle,
  Server,
  SlidersHorizontal,
  Code2,
  ReceiptText,
} from 'lucide-react';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * ValueStrip — "Handover file ughadte" (1000x plan, shevatcha bhag).
 * Tab / Next / auto-cycle kahich nahi: page scroll kela ki file che
 * page ek-ek ultatat, mage scroll kela ki page mage yeto.
 * Content purna dislyavarach pudhcha page (hold plateau).
 */

interface ValueItem {
  id: string;
  index: string;
  ghost: string;
  icon: React.ElementType;
  title: string;
  description: string;
  accent: string;
  soft: string;
}

const VALUES: ValueItem[] = [
  {
    id: 'setup',
    index: '01',
    ghost: 'SETUP',
    icon: Server,
    title: 'We set up everything for you',
    description:
      'Your website address (domain), security lock (SSL) and hosting — all ready before launch. You do not touch any settings.',
    accent: '#4285F4',
    soft: '#EEF4FE',
  },
  {
    id: 'fit',
    index: '02',
    ghost: 'YOUR WORK',
    icon: SlidersHorizontal,
    title: 'Built around your daily work',
    description:
      'We first watch how your team works today, then build screens that match it. No ready-made template forced on you.',
    accent: '#5B5BD6',
    soft: '#F0F0FC',
  },
  {
    id: 'own',
    index: '03',
    ghost: 'YOURS',
    icon: Code2,
    title: 'Everything is in your name',
    description:
      'Domain, code, hosting and customer data — 100% yours. If you leave tomorrow, everything goes with you. Zero lock-in.',
    accent: '#7C3AED',
    soft: '#F4EFFD',
  },
  {
    id: 'company',
    index: '04',
    ghost: 'COMPANY',
    icon: ReceiptText,
    title: 'A company you can work with, step by step',
    description:
      'You message VOOO LABS and our team handles your project step by step. Every payment is billed properly through our own billing software.',
    accent: '#F97316',
    soft: '#FEF3E8',
  },
];

const N = VALUES.length;

/* ───────────────────────── scroll helpers ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: page purna vachlyavarach pudhe sarakto.
  return useTransform(raw, [0, 0.18, 0.82, 1], [0, 0.08, 0.92, 1]);
}

function Rise({
  p, from, to, className, children,
}: {
  p: MotionValue<number>; from: number; to: number;
  className?: string; children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [18, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

function CheckRow({
  p, from, label, sub, accent,
}: {
  p: MotionValue<number>; from: number; label: string; sub: string; accent: string;
}) {
  const tickScale = useTransform(p, [from + 0.08, from + 0.2], [0, 1]);
  return (
    <Rise p={p} from={from} to={from + 0.18}>
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 sm:py-3">
        <motion.span
          style={{ scale: tickScale, backgroundColor: accent }}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
        >
          <Check size={13} strokeWidth={3} />
        </motion.span>
        <span className="min-w-0">
          <span className="block text-sm font-bold leading-tight text-slate-900">{label}</span>
          <span className="block text-xs leading-tight text-slate-500">{sub}</span>
        </span>
      </div>
    </Rise>
  );
}

/* ───────────────────────── file pages ───────────────────────── */

function PageShell({
  item, children,
}: {
  item: ValueItem; children: React.ReactNode;
}) {
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white shadow-[0_28px_56px_-28px_rgba(10,15,30,0.35)]"
      aria-hidden="true"
    >
      <div
        className="flex items-center gap-2 px-5 py-3.5 sm:px-6"
        style={{ backgroundColor: item.soft }}
      >
        <BadgeCheck size={17} style={{ color: item.accent }} />
        <span className="text-[11px] font-black uppercase tracking-widest text-slate-700 sm:text-xs">
          Your handover file
        </span>
        <span
          className="ml-auto font-mono text-[11px] font-black"
          style={{ color: item.accent }}
        >
          Page {item.index} / 04
        </span>
      </div>
      {/* file che chhidra (binder holes) — page aslyacha feel */}
      <span className="pointer-events-none absolute left-2.5 top-1/2 flex -translate-y-1/2 flex-col gap-10" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <i key={i} className="h-2.5 w-2.5 rounded-full bg-slate-200 shadow-inner" />
        ))}
      </span>
      <div className="flex min-h-0 flex-1 flex-col justify-center px-6 py-5 pl-8 sm:px-8 sm:pl-10">
        {children}
      </div>
    </div>
  );
}

function SetupPage({ p, item }: { p: MotionValue<number>; item: ValueItem }) {
  const { accent } = item;
  return (
    <PageShell item={item}>
      <p className="mb-3.5 text-lg font-black tracking-tight text-slate-900 sm:text-xl">Ready before launch</p>
      <Rise p={p} from={0.05} to={0.22}>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
          <Lock size={14} style={{ color: accent }} />
          <span className="truncate text-sm font-bold text-slate-800">yourbusiness.in</span>
          <span
            className="ml-auto shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white"
            style={{ backgroundColor: accent }}
          >
            Live
          </span>
        </div>
      </Rise>
      <div className="mt-3.5 space-y-2.5">
        <CheckRow p={p} from={0.24} label="Website address booked" sub="In your business name" accent={accent} />
        <CheckRow p={p} from={0.44} label="Security lock on" sub="Customers see the padlock" accent={accent} />
        <CheckRow p={p} from={0.64} label="Hosting ready" sub="Fast on every phone" accent={accent} />
      </div>
      <Rise p={p} from={0.8} to={0.95}>
        <p className="mt-3.5 text-center text-xs font-semibold text-slate-500">
          You just approve. We handle every setting.
        </p>
      </Rise>
    </PageShell>
  );
}

function FitStep({
  p, from, index, label, accent, last,
}: {
  p: MotionValue<number>; from: number; index: number; label: string; accent: string; last: boolean;
}) {
  const lineScale = useTransform(p, [from + 0.1, from + 0.24], [0, 1]);
  const dotScale = useTransform(p, [from, from + 0.12], [0, 1]);
  return (
    <li className="relative flex gap-3 pb-3.5 last:pb-0">
      {!last && (
        <motion.span
          style={{ scaleY: lineScale, backgroundColor: `${accent}55` }}
          className="absolute left-[11px] top-6 h-[calc(100%-18px)] w-0.5 origin-top rounded-full"
          aria-hidden="true"
        />
      )}
      <motion.span
        style={{ scale: dotScale, backgroundColor: accent }}
        className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
      >
        {index + 1}
      </motion.span>
      <Rise p={p} from={from} to={from + 0.16}>
        <span className="block rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-bold text-slate-800">
          {label}
        </span>
      </Rise>
    </li>
  );
}

function FitPage({ p, item }: { p: MotionValue<number>; item: ValueItem }) {
  const steps = ['Enquiry comes', 'Follow-up reminder', 'Order done', 'Bill sent'];
  return (
    <PageShell item={item}>
      <p className="text-xs font-black uppercase tracking-widest text-slate-400">Your day, in order</p>
      <ol className="mt-3">
        {steps.map((step, i) => (
          <FitStep
            key={step}
            p={p}
            from={0.08 + i * 0.19}
            index={i}
            label={step}
            accent={item.accent}
            last={i === steps.length - 1}
          />
        ))}
      </ol>
      <Rise p={p} from={0.84} to={0.97}>
        <p className="mt-3.5 text-center text-xs font-semibold text-slate-500">
          Screens shaped around this flow — not the other way round.
        </p>
      </Rise>
    </PageShell>
  );
}

function OwnPage({ p, item }: { p: MotionValue<number>; item: ValueItem }) {
  const { accent } = item;
  const owned = [
    { label: 'Domain', sub: 'yourbusiness.in' },
    { label: 'Source code', sub: 'Full handover to you' },
    { label: 'Hosting', sub: 'Your own account' },
    { label: 'Customer data', sub: 'Always yours' },
  ];
  const stampOpacity = useTransform(p, [0.68, 0.8], [0, 1]);
  const stampScale = useTransform(p, [0.68, 0.8], [1.9, 1]);
  const stampRotate = useTransform(p, [0.68, 0.8], [-22, -10]);
  return (
    <PageShell item={item}>
      <div className="relative">
        <p className="mb-3.5 text-lg font-black tracking-tight text-slate-900 sm:text-xl">100% yours, from day one</p>
        <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
          {owned.map((row, i) => (
            <CheckRow key={row.label} p={p} from={0.08 + i * 0.14} label={row.label} sub={row.sub} accent={accent} />
          ))}
        </div>
        <motion.div
          style={{
            opacity: stampOpacity,
            scale: stampScale,
            rotate: stampRotate,
            borderColor: accent,
            color: accent,
            backgroundColor: 'rgba(255,255,255,0.85)',
          }}
          className="pointer-events-none absolute bottom-11 right-1 rounded-lg border-[3px] px-3 py-1.5 text-sm font-black uppercase tracking-widest"
          aria-hidden="true"
        >
          In your name
        </motion.div>
        <Rise p={p} from={0.84} to={0.97}>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-500">
            <KeyRound size={13} style={{ color: accent }} />
            Leave any time. The keys go with you.
          </p>
        </Rise>
      </div>
    </PageShell>
  );
}

function CompanyPage({ p, item }: { p: MotionValue<number>; item: ValueItem }) {
  const { accent } = item;
  return (
    <PageShell item={item}>
      <div className="flex items-center gap-4">
        <span
          className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-3xl bg-white ring-4 sm:h-[76px] sm:w-[76px]"
          style={{ ['--tw-ring-color' as string]: `${accent}33` }}
        >
          <img src="/images/vooolabs-logo.png" alt="" width={1203} height={201} className="w-14 sm:w-16" />
        </span>
        <div className="min-w-0">
          <p className="text-base font-black leading-tight text-slate-900">VOOO LABS</p>
          <p className="mt-0.5 text-xs font-bold" style={{ color: accent }}>
            Udyam Registered MSME · Online, Maharashtra
          </p>
          <p className="mt-1 text-xs leading-snug text-slate-500">
            Proper billing for every payment, through our own billing software.
          </p>
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        <Rise p={p} from={0.18} to={0.36}>
          <p
            className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            I need a website for my shop.
          </p>
        </Rise>
        <Rise p={p} from={0.48} to={0.68}>
          <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800">
            Tell us how your shop works today. Our team will share a clear price and time.
          </p>
        </Rise>
      </div>
      <Rise p={p} from={0.8} to={0.95}>
        <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-500">
          <MessageCircle size={13} style={{ color: accent }} />
          Your message reaches our team.
        </p>
      </Rise>
    </PageShell>
  );
}

const PAGES = [SetupPage, FitPage, OwnPage, CompanyPage];

/**
 * Page ultnyacha feel: pudhcha page davikadun vakun yeto (rotateY),
 * mageel page tyach veli ultun nighun jaato. Fakt transform/opacity.
 */
function PageFlipShell({
  progress, index, children,
}: {
  progress: MotionValue<number>; index: number; children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.022;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.7];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade * 0.7, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const rotateY = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [0, 0, 0, -58] : index === N - 1 ? [26, 0, 0, 0] : [26, 0, 0, -58],
  );
  const x = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [0, 0, 0, -46] : index === N - 1 ? [34, 0, 0, 0] : [34, 0, 0, -46],
  );
  const scale = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0.96] : index === N - 1 ? [0.97, 1, 1, 1] : [0.97, 1, 1, 0.96],
  );
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{
        opacity,
        x,
        scale,
        rotateY,
        visibility,
        zIndex: index,
        transformOrigin: 'left center',
        transformPerspective: 1100,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────── text + progress ───────────────────────── */

function ValueText({ index }: { index: number }) {
  const item = VALUES[index];
  const Icon = item.icon;
  return (
    <article
      className="flex h-full flex-col justify-center rounded-[1.7rem] border border-slate-200 p-4 shadow-[0_24px_55px_-34px_rgba(10,15,30,0.35)] sm:p-6"
      style={{ backgroundColor: item.soft }}
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white sm:h-11 sm:w-11"
          style={{ color: item.accent }}
        >
          <Icon size={20} />
        </span>
        <p
          className="font-mono text-[10px] font-black uppercase tracking-[0.16em] sm:text-[11px]"
          style={{ color: item.accent }}
        >
          Point {item.index} of 04
        </p>
      </div>
      <h3 className="mt-3 text-xl font-black leading-tight tracking-tight text-slate-950 sm:text-3xl">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
        {item.description}
      </p>
    </article>
  );
}

function ProgressRail({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div aria-hidden="true">
      <div className="flex items-center justify-between gap-2">
        {VALUES.map((v, i) => (
          <span
            key={v.id}
            className="text-[10px] font-black uppercase tracking-wide transition-colors duration-300 sm:text-xs"
            style={{ color: i === active ? v.accent : '#94A3B8' }}
          >
            {v.ghost}
          </span>
        ))}
      </div>
      <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#4285F4,#5B5BD6,#7C3AED,#F97316)]"
          style={{ scaleX: fill }}
        />
      </div>
    </div>
  );
}

function StaticValue({ index }: { index: number }) {
  const p = useMotionValue(1);
  const Page = PAGES[index];
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
      <ValueText index={index} />
      <div className="relative min-h-[320px]">
        <Page p={p} item={VALUES[index]} />
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function Slide2_ValueStrip() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry / exit hold: pahila page purna dislyavarach ulto,
  // shevatcha page vachun zalyavarach section sutto.
  const progress = useTransform(scrollYProgress, [0, 0.045, 0.955, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const local0 = useLocal(progress, 0);
  const local1 = useLocal(progress, 1);
  const local2 = useLocal(progress, 2);
  const local3 = useLocal(progress, 3);
  const locals = [local0, local1, local2, local3];
  const item = VALUES[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-6%']);

  return (
    <section
      id="why-vooo-labs"
      className="relative border-b border-slate-200/80 bg-[#F8F9FC]"
      aria-label="Why businesses choose VOOO LABS"
    >
      {/* full copy for crawlers / screen readers */}
      <ol className="sr-only">
        {VALUES.map((v) => (
          <li key={v.id}>{v.title}. {v.description}</li>
        ))}
      </ol>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="text-left sm:text-center"
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
            Why businesses choose VOOO LABS
          </span>
          <h2
            id="why-custom-engineering"
            className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            No lock-in. <span className="text-blue-600">Everything stays in your name.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Keep scrolling — your handover file opens page by page: setup, daily work, ownership and proper billing.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="relative mx-auto max-w-6xl space-y-12 px-5 py-14 sm:px-6">
          {VALUES.map((v, i) => <StaticValue key={v.id} index={i} />)}
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[340dvh] lg:h-[360dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 transition-[background] duration-500"
              style={{ background: `radial-gradient(720px circle at 84% 14%, ${item.accent}12, transparent 62%)` }}
              aria-hidden="true"
            />
            <motion.span
              className="pointer-events-none absolute left-0 top-[54%] select-none whitespace-nowrap text-[19vw] font-black leading-none tracking-tight lg:text-[13rem]"
              style={{ x: ghostX, color: `${item.accent}0D` }}
              aria-hidden="true"
            >
              {item.ghost}
            </motion.span>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[92px] pt-[88px] sm:px-6 lg:pt-[100px]">
              <ProgressRail progress={progress} active={active} />

              <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] items-stretch gap-3 pt-4 sm:gap-5 sm:pt-5 lg:grid-cols-2 lg:grid-rows-1 lg:gap-8">
                <div className="min-h-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.36, ease: EASING }}
                      className="h-full"
                    >
                      <ValueText index={active} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative min-h-[270px] sm:min-h-[330px] lg:min-h-0">
                  {/* file cha mageel thar (depth) */}
                  <div
                    className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[1.7rem] border border-slate-200 bg-slate-100"
                    aria-hidden="true"
                  />
                  {VALUES.map((v, i) => {
                    const Page = PAGES[i];
                    return (
                      <PageFlipShell key={v.id} progress={progress} index={i}>
                        <Page p={locals[i]} item={v} />
                      </PageFlipShell>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 hidden items-center justify-center gap-2 text-center text-sm font-semibold text-slate-500 lg:flex">
                <Globe size={15} className="shrink-0 text-blue-600" />
                Online studio serving Maharashtra — zero templates, zero lock-in.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

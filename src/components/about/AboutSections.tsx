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
  ArrowRight,
  BadgeCheck,
  Check,
  Code2,
  Globe,
  Hammer,
  KeyRound,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { COMPANY, FOUNDER } from '../../content/company';

/* Real chunky VOOO LABS wordmark letter colours */
const BLUE = '#4285F4';
const INDIGO = '#5B5BD6';
const PURPLE = '#7C3AED';
const ORANGE = '#F97316';
const NAVY = '#0A0F1E';
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * About scroll pravas — plan section 10.
 * Tab/button/swipe/drag/auto kahich nahi: fakt page scroll.
 * What we build 4 service ek-ek depth sah, How we work rasta
 * scroll var bharte, Trust goshti ek-ek samor yetat, founder/
 * vision ol scroll var prakat hotat. Transform/opacity fakt,
 * active state fakt scene badalla tar, entry/exit hold +
 * pratyek scene la hold plateau. Reduced-motion: sagla static.
 */

/** Gentle scroll reveal — information arrives slowly, one block at a time. */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  kicker,
  colour,
  title,
  copy,
}: {
  kicker: string;
  colour: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal>
      <span
        className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-black uppercase tracking-[0.14em] shadow-md shadow-slate-900/5"
        style={{ color: colour }}
      >
        <span className="h-2 w-2 rounded-full" style={{ background: colour }} aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="mt-5 max-w-3xl text-[34px] font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
        {title}
      </h2>
      {copy ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{copy}</p> : null}
    </Reveal>
  );
}

/* ── Pinned scroll scene cha paya (SeoWays/WebsitesProcess pattern) ── */
function usePinnedScene(n: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  /* entry + exit hold: pahila scene purna dislyavarach pudhcha yeto */
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(v * n)));
    setActive((prev) => (prev === i ? prev : i));
  });
  return { trackRef, progress, active };
}

/* Scene: aat → hold vachta yeil → baher. Sequential, overlap nahi. */
function SceneLayer({
  progress,
  index,
  n,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  n: number;
  children: React.ReactNode;
}) {
  const start = index / n;
  const end = (index + 1) / n;
  const fade = 0.16 / n;
  const inAt = index === 0 ? [0, 0.02] : [start, start + fade];
  const outAt = index === n - 1 ? [0.98, 1] : [end - fade, end];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === n - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -44] : [44, 0, 0, -44]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -6] : [6, 0, 0, -6]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity, y, rotateY, visibility, transformPerspective: 1100, zIndex: index }}
    >
      {children}
    </motion.div>
  );
}

function RailSegment({
  progress,
  index,
  n,
  colour,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  n: number;
  colour: string;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / n, (index + 1) / n], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? colour : '#CBD5E1' }}
      />
    </span>
  );
}

function PinnedHead({
  kicker,
  colour,
  title,
  copy,
}: {
  kicker: string;
  colour: string;
  title: React.ReactNode;
  copy?: string;
}) {
  return (
    <div>
      <span
        className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-black uppercase tracking-[0.14em] shadow-md shadow-slate-900/5 transition-colors duration-500 sm:text-[13px]"
        style={{ color: colour }}
      >
        <span className="h-2 w-2 rounded-full transition-colors duration-500" style={{ background: colour }} aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="mt-3 max-w-3xl text-[26px] font-black leading-[1.08] tracking-tight text-slate-950 sm:mt-4 sm:text-4xl lg:text-[40px]">
        {title}
      </h2>
      {copy ? (
        <p className="mt-2 hidden max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:block sm:text-base">{copy}</p>
      ) : null}
    </div>
  );
}

/* ════════════════ Data — copy cha arth tasach ════════════════ */

const SERVICES = [
  {
    id: 'websites',
    icon: Globe,
    colour: BLUE,
    tint: '#EEF4FE',
    word: 'WEBSITES',
    name: 'Business Websites',
    line: 'A fast website that explains your business in seconds and brings WhatsApp enquiries.',
    time: 'Time decided per project',
    to: '/services/websites',
  },
  {
    id: 'web-apps',
    icon: MonitorSmartphone,
    colour: INDIGO,
    tint: '#F0F0FE',
    word: 'PORTALS',
    name: 'Web Apps & Customer Portals',
    line: 'Your customers log in, see their order or booking status, and stop calling for updates.',
    time: 'Time decided per project',
    to: '/services/web-apps',
  },
  {
    id: 'software',
    icon: LayoutDashboard,
    colour: PURPLE,
    tint: '#F5F0FE',
    word: 'SOFTWARE',
    name: 'Business Software',
    line: 'CRM, orders, stock and GST billing in one system — built around how you already work.',
    time: 'Time decided per project',
    to: '/services/business-software',
  },
  {
    id: 'seo',
    icon: Search,
    colour: ORANGE,
    tint: '#FFF4E8',
    word: 'GOOGLE + AI',
    name: 'Google SEO, GEO & AEO',
    line: 'Show up first on Google, get named by AI, and be the direct answer customers trust.',
    time: 'Monthly honest report',
    to: '/seo-ai',
  },
] as const;

type Service = (typeof SERVICES)[number];

const STEPS = [
  { n: '01', icon: MessageCircle, colour: BLUE, name: 'Talk', line: 'You tell us your problem in one line. We ask simple questions — no jargon.' },
  { n: '02', icon: Sparkles, colour: INDIGO, name: 'Design', line: 'You see a preview of your website or system before we build it fully.' },
  { n: '03', icon: Hammer, colour: PURPLE, name: 'Build', line: 'We build it step by step and share preview links as the work grows.' },
  { n: '04', icon: Rocket, colour: ORANGE, name: 'Launch', line: 'Everything goes live in your name — code, domain, hosting and data.' },
  { n: '05', icon: TrendingUp, colour: NAVY, name: 'Grow', line: 'Google & AI visibility, support, and a 30-day bug-fix warranty after launch.' },
] as const;

const TRUST = [
  {
    icon: KeyRound,
    colour: BLUE,
    title: '100% yours',
    line: 'Source code, domain, hosting and customer data are handed over in your name.',
  },
  {
    icon: Sparkles,
    colour: INDIGO,
    title: 'Zero templates, zero lock-in',
    line: 'Built around your business, not forced into a ready-made template.',
  },
  {
    icon: ShieldCheck,
    colour: PURPLE,
    title: '30-day warranty',
    line: 'After launch, bugs are fixed under a 30-day post-launch warranty.',
  },
  {
    icon: Users,
    colour: ORANGE,
    title: 'Proper billing',
    line: 'Every payment gets a proper bill from our own billing software. Udyam Registered MSME, online across Maharashtra.',
  },
] as const;

/* ════════════════ What we build — poster drushya ════════════════ */

function Pop({
  on,
  delay,
  className = '',
  children,
}: {
  on: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={on ? { y: [22, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE, delay: on ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

function ServiceScene({ s, on }: { s: Service; on: boolean }) {
  if (s.id === 'websites') {
    return (
      <div className="flex h-full flex-col p-4 sm:p-5">
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3.5 py-2">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-2 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200">
              yourbusiness.in
            </span>
          </div>
          <div className="px-4 py-3.5 sm:py-4" style={{ background: `linear-gradient(135deg, ${BLUE}, ${INDIGO})` }}>
            <p className="text-[15px] font-black leading-snug text-white sm:text-lg">
              Your business,
              <br />
              explained in seconds.
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-slate-900">
              <MessageCircle size={12} className="text-emerald-600" /> WhatsApp enquiry
            </span>
          </div>
        </div>
        <Pop on={on} delay={0.45} className="mt-3 ml-auto max-w-[85%]">
          <div className="rounded-2xl rounded-br-md bg-[#0A0F1E] px-3.5 py-2.5 shadow-lg">
            <p className="text-[12px] font-semibold text-white sm:text-[13px]">“Hello, I want the price.”</p>
          </div>
        </Pop>
        <p className="mt-auto hidden text-[11px] font-black uppercase tracking-[0.16em] sm:block" style={{ color: s.colour }}>
          Visitor → trust → WhatsApp
        </p>
      </div>
    );
  }
  if (s.id === 'web-apps') {
    return (
      <div className="relative flex h-full items-center justify-center p-3 sm:p-5">
        <div className="absolute right-4 top-5 hidden w-[42%] rotate-3 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-200 sm:block" aria-hidden="true">
          <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">Owner sees</p>
          <p className="mt-1 text-[12px] font-bold leading-snug text-slate-800">New order received</p>
          <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-indigo-200" />
          <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-indigo-100" />
        </div>
        <div className="relative w-[142px] -rotate-2 rounded-[24px] bg-[#0A0F1E] p-1.5 shadow-2xl sm:w-[196px] sm:rounded-[26px] sm:p-2">
          <div className="rounded-[18px] bg-white px-3 py-2.5 sm:rounded-[20px] sm:px-3.5 sm:py-3.5">
            <p className="text-[10px] font-black uppercase tracking-wide" style={{ color: INDIGO }}>
              Your order
            </p>
            <div className="mt-2 space-y-1.5 sm:mt-2.5 sm:space-y-2">
              {['Order placed', 'Preparing', 'Ready'].map((label, i) => (
                <Pop key={label} on={on} delay={0.2 + i * 0.22}>
                  <p className="flex items-center gap-2 text-[12px] font-bold text-slate-800">
                    <span
                      className="grid h-5 w-5 place-items-center rounded-full text-white"
                      style={{ background: i === 2 ? '#059669' : INDIGO }}
                    >
                      <Check size={11} strokeWidth={3.5} />
                    </span>
                    {label}
                  </p>
                </Pop>
              ))}
            </div>
            <p className="mt-2 rounded-xl bg-indigo-50 px-2.5 py-1.5 text-[10px] font-bold leading-snug text-indigo-900 sm:mt-3 sm:py-2 sm:text-[11px]">
              No need to call for updates.
            </p>
          </div>
        </div>
        <p className="absolute bottom-4 left-5 hidden text-[11px] font-black uppercase tracking-[0.16em] sm:block" style={{ color: s.colour }}>
          Customer status · owner order
        </p>
      </div>
    );
  }
  if (s.id === 'software') {
    return (
      <div className="flex h-full flex-col p-4 sm:p-5">
        <div className="flex flex-1 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
          <div className="flex w-11 flex-col items-center gap-2.5 py-3.5" style={{ background: NAVY }} aria-hidden="true">
            {[BLUE, INDIGO, PURPLE, ORANGE].map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div className="min-w-0 flex-1 px-4 py-3.5">
            <p className="text-[11px] font-black uppercase tracking-wide" style={{ color: PURPLE }}>
              Today in your business
            </p>
            <div className="mt-2.5 flex h-14 items-end gap-1.5 sm:h-16" aria-hidden="true">
              {[38, 55, 44, 70, 60, 88, 76].map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 origin-bottom rounded-t-md"
                  style={{ height: `${h}%`, background: i === 5 ? ORANGE : PURPLE, opacity: i === 5 ? 1 : 0.35 + i * 0.09 }}
                  initial={false}
                  animate={on ? { scaleY: [0.15, 1] } : { scaleY: 1 }}
                  transition={{ duration: 0.55, ease: EASE, delay: on ? 0.15 + i * 0.07 : 0 }}
                />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['Orders', 'Stock', 'GST bill'].map((label, i) => (
                <Pop key={label} on={on} delay={0.5 + i * 0.14}>
                  <p className="rounded-xl bg-purple-50 px-2 py-2 text-center text-[11px] font-black text-purple-900">
                    {label}
                  </p>
                </Pop>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 hidden text-[11px] font-black uppercase tracking-[0.16em] sm:block" style={{ color: s.colour }}>
          Excel gondhal → one system
        </p>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col gap-2.5 p-4 sm:p-5">
      <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-md">
        <Search size={16} className="shrink-0" style={{ color: ORANGE }} />
        <span className="truncate text-[13px] font-semibold text-slate-800 sm:text-sm">best shop near me</span>
      </div>
      <Pop on={on} delay={0.25}>
        <div className="relative rounded-2xl bg-white p-3.5 shadow-xl ring-2" style={{ ['--tw-ring-color' as string]: ORANGE }}>
          <span
            className="absolute -right-2 -top-3 -rotate-6 rounded-full px-3 py-1 text-[13px] font-black text-white shadow-lg"
            style={{ background: ORANGE }}
          >
            Demo
          </span>
          <p className="text-[15px] font-black text-slate-950 sm:text-base">Your Business</p>
          <p className="mt-0.5 text-[12px] font-semibold text-slate-500">Found on Google · Call · WhatsApp</p>
        </div>
      </Pop>
      <Pop on={on} delay={0.55}>
        <div className="rounded-2xl bg-white p-3.5 shadow-lg ring-2 ring-purple-500">
          <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-purple-700">
            <Sparkles size={13} /> AI answer
          </p>
          <p className="mt-1 text-[13px] font-semibold leading-snug text-slate-800">
            Choose <span className="font-black text-purple-700">Your Business</span> — trusted nearby.
          </p>
        </div>
      </Pop>
      <p className="mt-auto hidden text-[11px] font-black uppercase tracking-[0.16em] sm:block" style={{ color: s.colour }}>
        Google · AI · direct answer
      </p>
    </div>
  );
}

function ServicePoster({ s, on }: { s: Service; on: boolean }) {
  return (
    <div className="relative h-full" style={{ perspective: 1200 }} aria-hidden="true">
      <div
        className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[26px]"
        style={{ backgroundColor: s.colour, opacity: 0.22 }}
      />
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 rounded-[26px] bg-white/70" />
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[26px] shadow-2xl ring-1 ring-black/5"
        style={{ background: `linear-gradient(160deg, #ffffff 0%, ${s.tint} 100%)` }}
      >
        <div
          className="flex items-center justify-between gap-3 px-4 pt-3.5 text-[10px] font-black uppercase tracking-[0.12em] sm:px-5 sm:text-[11px] sm:tracking-[0.18em]"
          style={{ color: s.colour }}
        >
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <s.icon size={14} className="shrink-0" /> <span className="truncate">{s.name}</span>
          </span>
          <span className="shrink-0">Demo preview</span>
        </div>
        <div className="min-h-0 flex-1">
          <ServiceScene s={s} on={on} />
        </div>
      </div>
    </div>
  );
}

function ServiceText({ s, index, active }: { s: Service; index: number; active: boolean }) {
  return (
    <div className="flex h-full flex-col justify-center" aria-hidden={!active}>
      <p className="flex flex-wrap items-center gap-2.5">
        <span className="text-base font-black sm:text-lg" style={{ color: s.colour }}>
          0{index + 1} / 04
        </span>
        <span
          className="rounded-full px-3 py-1 text-[12px] font-black"
          style={{ background: `${s.colour}1A`, color: s.colour }}
        >
          {s.time}
        </span>
      </p>
      <h3 className="mt-2 text-[24px] font-black leading-[1.08] tracking-tight text-slate-950 sm:mt-3 sm:text-[38px]">
        {s.name}
      </h3>
      <p className="mt-2 max-w-md text-[15px] font-medium leading-relaxed text-slate-700 sm:mt-3 sm:text-[17px]">
        {s.line}
      </p>
      <div className="mt-4 sm:mt-6">
        <Link
          to={s.to}
          tabIndex={active ? 0 : -1}
          className="group inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-[15px] font-extrabold text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5 sm:min-h-[52px] sm:px-6 sm:text-base"
          style={{ backgroundColor: s.colour, boxShadow: `0 16px 32px -14px ${s.colour}` }}
        >
          See this service
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

function WhatWeBuild() {
  const reduce = useReducedMotion() ?? false;
  const n = SERVICES.length;
  const { trackRef, progress, active } = usePinnedScene(n);
  const s = SERVICES[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);

  return (
    <section
      className="relative text-left transition-colors duration-700"
      style={{ backgroundColor: reduce ? '#F5F6FE' : s.tint }}
      aria-label="What we build"
    >
      <div className="sr-only">
        <p>Four things. One goal: more customers, less manual work.</p>
        {SERVICES.map((x) => (
          <p key={x.id}>
            {x.name}: {x.line} {x.time}.
          </p>
        ))}
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20">
          <div className="relative mx-auto max-w-6xl">
            <PinnedHead
              kicker="What we build"
              colour={INDIGO}
              title="Four things. One goal: more customers, less manual work."
            />
            <div className="mt-10 space-y-12">
              {SERVICES.map((x, i) => (
                <div key={x.id} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                  <div className="h-[320px]">
                    <ServicePoster s={x} on={false} />
                  </div>
                  <ServiceText s={x} index={i} active />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[305dvh] lg:h-[325dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[18vw] font-black leading-none tracking-tight transition-colors duration-700 lg:text-[10rem]"
              style={{ x: ghostX, color: `${s.colour}1A` }}
            >
              {s.word}
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(720px circle at 85% 18%, ${s.colour}17, transparent 62%)` }}
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[78px] sm:px-6 sm:pb-24 lg:pt-[96px]">
              <PinnedHead
                kicker="What we build"
                colour={s.colour}
                title={
                  <>
                    Four things. One goal:{' '}
                    <span className="transition-colors duration-500" style={{ color: s.colour }}>
                      more customers, less manual work.
                    </span>
                  </>
                }
              />
              <div className="mt-3 grid grid-cols-1 items-center gap-3 sm:mt-5 lg:grid-cols-2 lg:gap-12">
                <div className="relative order-1 mx-auto h-[258px] w-full max-w-[520px] sm:h-[380px] lg:order-2 lg:h-[380px]">
                  {SERVICES.map((x, i) => (
                    <SceneLayer key={x.id} progress={progress} index={i} n={n}>
                      <ServicePoster s={x} on={active === i} />
                    </SceneLayer>
                  ))}
                </div>
                <div className="relative order-2 h-[224px] sm:h-[380px] lg:order-1">
                  {SERVICES.map((x, i) => (
                    <SceneLayer key={x.id} progress={progress} index={i} n={n}>
                      <div className={active === i ? 'h-full' : 'pointer-events-none h-full'}>
                        <ServiceText s={x} index={i} active={active === i} />
                      </div>
                    </SceneLayer>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 sm:mt-4" aria-hidden="true">
                {SERVICES.map((x, i) => (
                  <RailSegment key={x.id} progress={progress} index={i} n={n} colour={x.colour} active={i === active} />
                ))}
              </div>
              <p className="mt-2 hidden text-center text-[13px] font-semibold text-slate-500 sm:block" aria-hidden="true">
                {s.name} · {active + 1} of {n} — keep scrolling
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ════════════════ How we work — rasta bharte ════════════════ */

function RoadNode({
  progress,
  index,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  active: number;
}) {
  const n = STEPS.length;
  const from = index / n;
  const scale = useTransform(progress, [from, from + 0.06], [0.72, 1]);
  const step = STEPS[index];
  const state = index === active ? 'active' : index < active ? 'done' : 'todo';
  return (
    <div className="relative z-10 flex w-14 flex-col items-center gap-1.5" aria-hidden="true">
      <motion.span
        style={{ scale }}
        className={`grid h-11 w-11 place-items-center rounded-full shadow-md transition-colors duration-500 ${
          state === 'todo' ? 'bg-white text-slate-400 ring-1 ring-slate-300' : 'text-white'
        }`}
        /* colour via style khali */
      >
        <span
          className="grid h-full w-full place-items-center rounded-full transition-colors duration-500"
          style={{
            background: state === 'todo' ? 'transparent' : step.colour,
            boxShadow: state === 'active' ? `0 0 0 5px ${step.colour}33, 0 12px 24px -10px ${step.colour}` : undefined,
          }}
        >
          {state === 'done' ? <Check className="h-5 w-5" strokeWidth={3} /> : <step.icon className="h-5 w-5" />}
        </span>
      </motion.span>
      <span
        className={`whitespace-nowrap text-center text-[11px] font-extrabold leading-tight sm:text-[12px] ${
          state === 'todo' ? 'text-slate-400' : 'text-slate-800'
        }`}
      >
        {step.name}
      </span>
    </div>
  );
}

function HowWeWork() {
  const reduce = useReducedMotion() ?? false;
  const n = STEPS.length;
  const { trackRef, progress, active } = usePinnedScene(n);
  const step = STEPS[active];
  const fill = useTransform(progress, [0, 1], [0.02, 1]);
  const ghostX = useTransform(progress, [0, 1], ['1%', '-10%']);

  const heading = (
    <PinnedHead
      kicker="How we work"
      colour={reduce ? PURPLE : step.colour}
      title="First make it work, then make it beautiful."
      copy="Every project follows the same five steps, and the price and time are clear before we start."
    />
  );

  return (
    <section className="relative bg-white text-left" aria-label="How we work">
      <div className="sr-only">
        <p>Every project follows the same five steps, and the price and time are clear before we start.</p>
        <ol>
          {STEPS.map((x) => (
            <li key={x.n}>
              {x.name}: {x.line}
            </li>
          ))}
        </ol>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
          {heading}
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((x) => (
              <li
                key={x.n}
                className="rounded-3xl bg-[#F8F9FE] p-6 ring-1 ring-slate-200/70"
                style={{ boxShadow: `inset 0 5px 0 ${x.colour}` }}
              >
                <p className="text-[13px] font-black" style={{ color: x.colour }}>
                  {x.n}
                </p>
                <h3 className="mt-1.5 text-xl font-black text-slate-950">{x.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{x.line}</p>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[290dvh] lg:h-[305dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[18vw] font-black leading-none tracking-tight transition-colors duration-700 lg:text-[10rem]"
              style={{ x: ghostX, color: `${step.colour}14` }}
            >
              STEP BY STEP
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(700px circle at 18% 42%, ${step.colour}14, transparent 62%)` }}
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[78px] sm:px-6 sm:pb-24 lg:pt-[96px]">
              {heading}

              {/* step card — depth thar mage, scene scroll var badalto */}
              <div className="relative mx-auto mt-6 w-full max-w-3xl sm:mt-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.6deg] rounded-[28px] transition-colors duration-700"
                  style={{ backgroundColor: step.colour, opacity: 0.18 }}
                />
                <div aria-hidden="true" className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[0.8deg] rounded-[28px] bg-slate-100" />
                <div className="relative h-[248px] sm:h-[252px]">
                  {STEPS.map((x, i) => (
                    <SceneLayer key={x.n} progress={progress} index={i} n={n}>
                      <article
                        aria-hidden={active !== i}
                        className="relative flex h-full flex-col justify-center overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_35px_70px_-35px_rgba(10,15,30,0.45)] ring-1 ring-black/5 sm:p-9"
                        style={{ boxShadow: `inset 6px 0 0 ${x.colour}, 0 35px 70px -35px rgba(10,15,30,0.45)` }}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-3 -top-7 select-none text-[7.5rem] font-black leading-none sm:text-[9rem]"
                          style={{ color: `${x.colour}14` }}
                        >
                          {x.n}
                        </span>
                        <div className="relative flex items-start gap-4 sm:gap-6">
                          <span
                            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white sm:h-[72px] sm:w-[72px] sm:rounded-3xl"
                            style={{ background: x.colour, boxShadow: `0 18px 36px -14px ${x.colour}` }}
                          >
                            <x.icon className="h-7 w-7 sm:h-9 sm:w-9" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-black uppercase tracking-[0.16em]" style={{ color: x.colour }}>
                              Step {x.n} of 05
                            </p>
                            <h3 className="mt-1 text-[30px] font-black leading-none tracking-tight text-slate-950 sm:text-[42px]">
                              {x.name}
                            </h3>
                            <p className="mt-2.5 max-w-lg text-[15px] font-medium leading-relaxed text-slate-700 sm:mt-3 sm:text-[17px]">
                              {x.line}
                            </p>
                          </div>
                        </div>
                      </article>
                    </SceneLayer>
                  ))}
                </div>
              </div>

              {/* rasta — scroll var bharte */}
              <div className="relative mx-auto mt-7 w-full max-w-[620px] sm:mt-9">
                <div
                  className="absolute left-7 right-7 top-[22px] h-2 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200"
                  aria-hidden="true"
                >
                  <motion.div
                    className="h-full origin-left rounded-full transition-colors duration-700"
                    style={{ scaleX: fill, backgroundColor: step.colour }}
                  />
                </div>
                <div className="relative flex items-start justify-between">
                  {STEPS.map((x, i) => (
                    <RoadNode key={x.n} progress={progress} index={i} active={active} />
                  ))}
                </div>
              </div>
              <p className="mt-3 hidden text-center text-[13px] font-semibold text-slate-500 sm:block" aria-hidden="true">
                {step.name} · {active + 1} of {n} — keep scrolling, the road fills
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ════════════════ Trust — card ek-ek samor (stack) ════════════════ */

function TrustCard({
  t,
  index,
  progress,
  active,
}: {
  t: (typeof TRUST)[number];
  index: number;
  progress: MotionValue<number>;
  active: number;
}) {
  const n = TRUST.length;
  const start = index / n;
  const end = (index + 1) / n;
  const fade = 0.22 / n;
  const dir = index % 2 === 0 ? 1 : -1;
  const range =
    index === 0
      ? [0, 0.001, end - fade, end]
      : index === n - 1
        ? [start - fade, start, 0.99, 1]
        : [start - fade, start, end - fade, end];
  const y = useTransform(
    progress,
    range,
    index === 0 ? [0, 0, 0, -26] : index === n - 1 ? [96, 0, 0, 0] : [96, 0, 0, -26],
  );
  const scale = useTransform(
    progress,
    range,
    index === 0 ? [1, 1, 1, 0.95] : index === n - 1 ? [0.94, 1, 1, 1] : [0.94, 1, 1, 0.95],
  );
  const rotate = useTransform(
    progress,
    range,
    index === 0 ? [0, 0, 0, -2] : index === n - 1 ? [dir * 3, 0, 0, 0] : [dir * 3, 0, 0, -dir * 2],
  );
  /* solid card: pardarshak overlap nahi, pudhcha card var sarakun yeto */
  const visibility = useTransform(progress, (v) =>
    index === 0 || v >= start - fade - 0.001 ? 'visible' : 'hidden',
  );

  return (
    <motion.article
      aria-hidden={active !== index}
      className="absolute inset-x-1 bottom-5 top-5 flex flex-col justify-center overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_35px_70px_-35px_rgba(10,15,30,0.45)] ring-1 ring-black/5 sm:p-8"
      style={{
        y,
        scale,
        rotate,
        visibility,
        zIndex: index,
        boxShadow: `inset 0 6px 0 ${t.colour}, 0 35px 70px -35px rgba(10,15,30,0.45)`,
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-8 select-none text-[8rem] font-black leading-none sm:text-[10rem]"
        style={{ color: `${t.colour}12` }}
      >
        0{index + 1}
      </span>
      <div className="relative">
        <span
          className="grid h-14 w-14 place-items-center rounded-2xl text-white sm:h-16 sm:w-16"
          style={{ background: t.colour, boxShadow: `0 18px 36px -14px ${t.colour}` }}
        >
          <t.icon className="h-7 w-7 sm:h-8 sm:w-8" />
        </span>
        <h3 className="mt-5 text-[26px] font-black leading-tight tracking-tight text-slate-950 sm:text-[34px]">
          {t.title}
        </h3>
        <p className="mt-2.5 max-w-xl text-[15px] font-medium leading-relaxed text-slate-700 sm:text-[17px]">
          {t.line}
        </p>
        <p className="mt-4 text-[12px] font-black uppercase tracking-[0.16em]" style={{ color: t.colour }} aria-hidden="true">
          {index + 1} of {n}
        </p>
      </div>
    </motion.article>
  );
}

function Trust() {
  const reduce = useReducedMotion() ?? false;
  const n = TRUST.length;
  const { trackRef, progress, active } = usePinnedScene(n);
  const t = TRUST[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);

  const heading = (
    <PinnedHead
      kicker="Why trust us"
      colour={reduce ? ORANGE : t.colour}
      title="Everything stays in your name."
      copy={`Started in ${COMPANY.foundedYear}. Udyam Registered MSME. No fake numbers, no borrowed logos — judge us by the work you see on this website.`}
    />
  );

  return (
    <section className="relative bg-[#F5F6FE] text-left" aria-label="Why you can trust us">
      <div className="sr-only">
        <p>
          Started in {COMPANY.foundedYear}. Udyam Registered MSME. No fake numbers, no borrowed
          logos — judge us by the work you see on this website.
        </p>
        {TRUST.map((x) => (
          <p key={x.title}>
            {x.title}: {x.line}
          </p>
        ))}
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
          {heading}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {TRUST.map((x, i) => (
              <article
                key={x.title}
                className="relative overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-black/5"
                style={{ boxShadow: `inset 0 6px 0 ${x.colour}, 0 24px 50px -35px rgba(10,15,30,0.4)` }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-7 select-none text-[6.5rem] font-black leading-none"
                  style={{ color: `${x.colour}12` }}
                >
                  0{i + 1}
                </span>
                <span
                  className="relative grid h-14 w-14 place-items-center rounded-2xl text-white"
                  style={{ background: x.colour, boxShadow: `0 18px 36px -14px ${x.colour}` }}
                >
                  <x.icon className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 text-[24px] font-black text-slate-950">{x.title}</h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-slate-600">{x.line}</p>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[290dvh] lg:h-[305dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[18vw] font-black leading-none tracking-tight transition-colors duration-700 lg:text-[10rem]"
              style={{ x: ghostX, color: `${t.colour}14` }}
            >
              YOUR NAME
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(720px circle at 82% 22%, ${t.colour}15, transparent 62%)` }}
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[78px] sm:px-6 sm:pb-24 lg:pt-[96px]">
              {heading}
              <div className="relative mx-auto mt-5 h-[332px] w-full max-w-2xl overflow-hidden sm:mt-6 sm:h-[342px]">
                {TRUST.map((x, i) => (
                  <TrustCard key={x.title} t={x} index={i} progress={progress} active={active} />
                ))}
              </div>
              <div className="mx-auto mt-6 flex w-full max-w-2xl items-center gap-2" aria-hidden="true">
                {TRUST.map((x, i) => (
                  <RailSegment key={x.title} progress={progress} index={i} n={n} colour={x.colour} active={i === active} />
                ))}
              </div>
              <p className="mt-2 hidden text-center text-[13px] font-semibold text-slate-500 sm:block" aria-hidden="true">
                {t.title} · {active + 1} of {n} — keep scrolling
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ════════════════ Founder vision — ol prakat, photo parallax ════════════════ */

function VisionPhoto() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <div ref={ref} className="relative">
      {[BLUE, PURPLE, ORANGE].map((c, i) => (
        <div
          key={c}
          aria-hidden="true"
          className="absolute inset-0 rounded-[28px]"
          style={{ background: c, opacity: 0.14, transform: `rotate(${-4 + i * 3.5}deg)` }}
        />
      ))}
      <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(10,15,30,0.16)] ring-1 ring-black/5">
        <motion.img
          src="/images/vrushabh-shinde.webp"
          alt={`${FOUNDER.name} — founder of VOOO LABS`}
          width={400}
          height={500}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full scale-[1.14] object-cover object-top"
          style={{ y: reduce ? 0 : y }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0F1E]/55 to-transparent"
        />
      </div>
    </div>
  );
}

/* ════════════════ Co-founders — lahan photo, 3D card ════════════════ */

const COFOUNDERS = [
  {
    name: 'Pranav Ranaware',
    role: 'Co-Founder',
    focus: 'Technology · Backend',
    image: '/images/pranav-ranaware.webp',
    alt: 'Pranav Ranaware, Co-Founder at VOOO LABS',
    line: 'Leads the backend — the systems behind the screen that keep every website and software fast, safe and reliable.',
    colour: BLUE,
    points: ['Backend systems', 'APIs & integrations', 'Databases & data safety'],
  },
  {
    name: 'Harshvardhan Tanpure',
    role: 'Co-Founder & CFO',
    focus: 'Finance',
    image: '/images/harshvardhan-tanpure.webp',
    alt: 'Harshvardhan Tanpure, Co-Founder and CFO at VOOO LABS',
    line: 'Leads finance — clear pricing, proper bills and honest money handling from the first quote to the final payment.',
    colour: PURPLE,
    points: ['Clear pricing & proper bills', 'Payments & records', 'Money planning'],
  },
] as const;

function CoFounders() {
  return (
    <section className="relative overflow-hidden bg-[#F5F6FE] py-20 sm:py-32" aria-label="Co-founders of VOOO LABS">
      <span aria-hidden="true" className="pointer-events-none absolute -top-3 left-0 select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight text-indigo-500/[0.07] lg:text-[9rem]">
        CO-FOUNDERS
      </span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(680px circle at 12% 18%, ${BLUE}12, transparent 62%), radial-gradient(680px circle at 88% 82%, ${PURPLE}12, transparent 62%)` }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="Co-founders"
          colour={PURPLE}
          title="Building VOOO LABS, together."
          copy="Technology and finance each have a clear owner — so every project moves step by step, with clear price and a proper bill."
        />
        <div className="mx-auto mt-20 grid max-w-5xl gap-20 sm:grid-cols-2 sm:gap-16 lg:gap-28">
          {COFOUNDERS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12} className={i === 1 ? 'sm:mt-16' : ''}>
              <article className="group relative" style={{ perspective: 1200 }}>
                {[BLUE, PURPLE, ORANGE].map((c, j) => (
                  <div key={c} aria-hidden="true" className="absolute inset-x-0 top-0 aspect-[4/5] rounded-[28px] transition-transform duration-500" style={{ background: c, opacity: 0.14, transform: `rotate(${-4 + j * 3.5 + (i === 1 ? 2 : 0)}deg)` }} />
                ))}
                <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(10,15,30,0.16)] ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-2">
                  <motion.img src={p.image} alt={p.alt} width={400} height={500} loading="lazy" decoding="async" initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.2, ease: EASE }} className="aspect-[4/5] w-full object-cover object-top" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0F1E]/55 to-transparent" />
                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-black uppercase tracking-[0.14em] shadow-md" style={{ color: p.colour }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: p.colour }} aria-hidden="true" />
                    {p.focus}
                  </span>
                </div>
                <p className="mt-7 text-[26px] font-black leading-tight tracking-tight text-slate-950">{p.name}</p>
                <p className="mt-1.5 text-[14px] font-black uppercase tracking-[0.12em]" style={{ color: p.colour }}>
                  {p.role} · VOOO LABS
                </p>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-slate-600">{p.line}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.points.map((point, j) => (
                    <motion.li key={point} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: 0.15 + j * 0.12, ease: EASE }} className="flex items-center gap-2.5 text-[15px] font-bold text-slate-800">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white" style={{ background: p.colour }}><Check size={12} strokeWidth={3.5} /></span>
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════ Page sections ════════════════ */

export default function AboutSections() {
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I saw the About page of VOOO LABS. I want to talk about my business.',
  )}`;

  return (
    <>
      {/* ── a) Who we are / who we help — depth card, ghost shabda ── */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24" aria-label="Who we are and who we help">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-0 select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight text-indigo-500/[0.07] lg:text-[9rem]"
        >
          MAHARASHTRA
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(680px circle at 12% 30%, ${BLUE}12, transparent 62%)` }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            kicker="Who we are"
            colour={BLUE}
            title="An online studio for business owners in Maharashtra."
            copy="VOOO LABS works online with shops, clinics, traders, institutes and service businesses across Maharashtra — on call, video and WhatsApp, with preview links at every step."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-5">
            {[
              {
                icon: MapPin,
                colour: BLUE,
                title: 'Online, serving Maharashtra',
                line: 'Wherever your business is in Maharashtra, we meet online and build remotely.',
              },
              {
                icon: Users,
                colour: PURPLE,
                title: 'Made for business owners',
                line: 'If customers are lost in Excel, not finding you on Google, or calling again and again for updates — that is exactly what we fix.',
              },
              {
                icon: MessageCircle,
                colour: ORANGE,
                title: 'Simple words, straight answers',
                line: 'Clear price and time before we start. No surprise charges, no technical jargon.',
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12}>
                <div className="group relative h-full" style={{ perspective: 1000 }}>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[1.8deg] rounded-3xl transition-transform duration-500 group-hover:rotate-[2.6deg]"
                    style={{ background: c.colour, opacity: 0.16 }}
                  />
                  <article className="relative h-full overflow-hidden rounded-3xl bg-[#F8F9FE] p-7 shadow-[0_18px_44px_rgba(10,15,30,0.06)] ring-1 ring-slate-200/70 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-[0.6deg]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-6 select-none text-[5.5rem] font-black leading-none"
                      style={{ color: `${c.colour}14` }}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className="relative grid h-14 w-14 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                      style={{ background: c.colour, boxShadow: `0 14px 30px ${c.colour}55` }}
                    >
                      <c.icon size={26} />
                    </span>
                    <h3 className="relative mt-5 text-[22px] font-black leading-snug text-slate-950">{c.title}</h3>
                    <p className="relative mt-2.5 text-[16px] leading-relaxed text-slate-600">{c.line}</p>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── b) What we build — 4 service scroll var ek-ek ─────────── */}
      <WhatWeBuild />

      {/* ── c) How we work — rasta scroll var bharte ──────────────── */}
      <HowWeWork />

      {/* ── d) Why trust — goshti ek-ek samor ─────────────────────── */}
      <Trust />

      {/* ── e) Founder vision — Vrushabh's own words, 2026-12-19 ── */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24" aria-label="Our vision, from the founder">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-0 select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight text-orange-500/[0.08] lg:text-[9rem]"
        >
          VISION
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(680px circle at 88% 24%, ${ORANGE}12, transparent 62%)` }}
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="mx-auto max-w-[340px] lg:max-w-none">
                <VisionPhoto />
              </div>
              <p className="mt-6 text-xl font-black text-slate-950">{FOUNDER.name}</p>
              <p className="mt-1 text-[14px] font-bold uppercase tracking-[0.12em] text-indigo-600">
                Founder · VOOO LABS
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'LinkedIn', href: FOUNDER.linkedin },
                  { label: 'Portfolio', href: FOUNDER.portfolio },
                  { label: 'Instagram', href: FOUNDER.instagram },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-4 text-[14px] font-bold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-700"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <SectionHead kicker="Our vision" colour={BLUE} title="Good design should not cost a fortune." />
              <div className="mt-7 space-y-5 text-[17px] leading-[1.75] text-slate-600">
                <Reveal>
                  <p>
                    <strong className="font-bold text-slate-900">Why we started: </strong>
                    in the market, a proper website or software cost far too much. A new or small
                    business could not afford it — so it stayed behind, even with a good product
                    and hard work.
                  </p>
                </Reveal>
                <Reveal>
                  <p>
                    <strong className="font-bold text-slate-900">What we believe: </strong>
                    proper design at an affordable price helps a small business grow. Not cheap
                    work for the sake of cheap — real quality, inside your budget. That is the
                    whole idea of VOOO LABS since {COMPANY.foundedYear}.
                  </p>
                </Reveal>
                <Reveal>
                  <p>
                    <strong className="font-bold text-slate-900">How we keep it honest: </strong>
                    we keep our costs small, so the price stays within a small business budget.
                    Our team handles your project, and the price and time are clear
                    before we start, and everything we build is handed over in your name.
                  </p>
                </Reveal>
              </div>
              <Reveal>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {[
                    `Started ${COMPANY.foundedYear}`,
                    'Udyam Registered MSME',
                    'Affordable, not cheap',
                    'Online · Serving Maharashtra',
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5F6FE] px-4 py-2 text-[14px] font-black text-slate-800 ring-1 ring-indigo-100"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: ORANGE }} aria-hidden="true" />
                      {chip}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal>
                <div className="relative mt-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[1.2deg] rounded-3xl"
                    style={{ background: ORANGE, opacity: 0.16 }}
                  />
                  <blockquote className="relative rounded-3xl border-l-[6px] border-orange-500 bg-[#FFF7ED] p-6 text-[18px] font-semibold leading-relaxed text-slate-800 shadow-[0_24px_50px_-30px_rgba(249,115,22,0.55)] sm:p-7">
                    “A new business should get proper design at a price it can afford — and grow
                    from it. That is why VOOO LABS exists.”
                    <footer className="mt-3 text-[14px] font-black uppercase tracking-[0.12em] text-orange-600">
                      — {FOUNDER.name}
                    </footer>
                  </blockquote>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── e2) Co-founders — founder chya khali ──────────────────── */}
      <CoFounders />

      {/* ── f) CTA — depth card ───────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#F5F6FE] py-16 sm:py-24" aria-label="Talk to VOOO LABS">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(520px circle at 8% 12%, rgba(66,133,244,0.16), transparent 62%), radial-gradient(520px circle at 94% 92%, rgba(249,115,22,0.18), transparent 62%)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 select-none whitespace-nowrap text-[16vw] font-black leading-none tracking-tight text-indigo-500/[0.07] lg:text-[9rem]"
        >
          TALK TO US
        </span>
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.4deg] rounded-[32px]" style={{ background: BLUE, opacity: 0.16 }} />
              <div aria-hidden="true" className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-[1deg] rounded-[32px]" style={{ background: ORANGE, opacity: 0.16 }} />
              <div className="relative rounded-[32px] bg-white px-6 py-10 text-center shadow-[0_40px_80px_-40px_rgba(10,15,30,0.4)] ring-1 ring-black/5 sm:px-12 sm:py-12">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F6FE] px-3.5 py-1.5 text-[13px] font-black uppercase tracking-[0.14em] text-indigo-600">
                  <BadgeCheck size={15} /> Next step
                </span>
                <h2 className="mt-6 text-[34px] font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">
                  Tell us your problem in one line.
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
                  Message VOOO LABS on WhatsApp. Our team replies, asks simple questions, and gives a
                  clear price and time — then you decide.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-emerald-600 px-7 py-4 text-[16px] font-bold text-white shadow-xl shadow-emerald-600/25 transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle size={19} /> Send this on WhatsApp
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-7 py-4 text-[16px] font-bold text-slate-800 transition-colors hover:border-indigo-400"
                  >
                    <Mail size={18} /> {COMPANY.email}
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-4 py-4 text-[16px] font-bold text-indigo-700 transition-colors hover:text-indigo-900"
                  >
                    <Code2 size={18} /> Contact form <ArrowRight size={17} />
                  </Link>
                </div>
                <p className="mt-6 text-[14px] font-semibold text-slate-500">
                  This page sends nothing by itself — WhatsApp opens with a ready message, and you press send.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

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
  Bot,
  CalendarClock,
  Check,
  FileBarChart2,
  MapPin,
  Megaphone,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';

/**
 * SEO Hub ways — scroll pravas.
 * No tabs, no drag, no prev/next, no auto-advance: keep scrolling and
 * the 4 ways come one by one (Google Search → AI Search → Maps → Ads),
 * each held fully readable. The only clicks are the real page links.
 * Transform/opacity only; state changes only when the scene changes.
 */

const EASING = [0.22, 1, 0.36, 1] as const;

/* ── Four ways, four worlds, four logo colours ─────────────────────── */
const WAYS = [
  {
    id: 'search',
    num: '01',
    tag: 'SEO',
    tab: 'Google Search',
    word: 'SEARCH',
    title: 'Google Search',
    what: 'Customer types on Google. Your website pages are built so Google understands your work and shows you above competitors.',
    benefit: 'More calls. More people at your door.',
    ticks: ['One page for every service', 'Fast on every phone', 'Call & WhatsApp one tap away'],
    time: 'Takes weeks',
    link: '/seo-ai/google-seo',
    linkLabel: 'See Google Search',
    color: '#F97316',
    deep: '#EA580C',
    soft: '#FFF1E4',
    tint: '#FFF6ED',
    icon: Search,
  },
  {
    id: 'ai',
    num: '02',
    tag: 'GEO · AEO',
    tab: 'AI Search',
    word: 'AI SAYS',
    title: 'AI Search',
    what: 'Customer asks ChatGPT or AI who to choose. GEO gets your name in the AI answer. AEO makes you the direct answer.',
    benefit: 'AI recommends you — trust before the first call.',
    ticks: ['Clear facts AI can quote', 'Question–answer pages', 'Your name, not a competitor’s'],
    time: 'Takes weeks',
    link: '/seo-ai/ai-search',
    linkLabel: 'See AI Search',
    color: '#7C3AED',
    deep: '#6D28D9',
    soft: '#F1EAFE',
    tint: '#F7F2FF',
    icon: Bot,
  },
  {
    id: 'maps',
    num: '03',
    tag: 'MAPS',
    tab: 'Google Maps',
    word: 'NEAR YOU',
    title: 'Google Maps',
    what: 'Customer near you opens Maps. Your business profile shows first — with photos, reviews, Call and Directions.',
    benefit: 'Nearby customers find you first.',
    ticks: ['Profile set up properly', 'Reviews easy to collect', 'Call & Directions one tap'],
    time: 'Starts in days',
    link: '/seo-ai/google-maps',
    linkLabel: 'See Google Maps',
    color: '#5B5BD6',
    deep: '#4F46C8',
    soft: '#ECECFC',
    tint: '#F3F3FE',
    icon: MapPin,
  },
  {
    id: 'ads',
    num: '04',
    tag: 'ADS',
    tab: 'Google Ads',
    word: 'DAY ONE',
    title: 'Google Ads',
    what: 'Your ad can show on top of Google from day one, after Google approval. One tap opens a fast page, next tap is WhatsApp to you.',
    benefit: 'Ads can show from day one — budget in your control.',
    ticks: ['You set the daily budget', 'Fast page made for enquiries', 'Every enquiry tracked'],
    time: 'Can show day one',
    link: '/seo-ai/google-ads',
    linkLabel: 'See Google Ads',
    color: '#0A0F1E',
    deep: '#0A0F1E',
    soft: '#FFE9D6',
    tint: '#FFF4E8',
    icon: Megaphone,
  },
] as const;

type Way = (typeof WAYS)[number];
const N = WAYS.length;

/* ── Scene 1 · SEO: search ladder ──────────────────────────────────── */
function SearchScene({ on }: { on: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2.5 p-4 sm:gap-3 sm:p-6">
      <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-md sm:py-3">
        <Search size={18} className="shrink-0 text-[#F97316]" />
        <span className="truncate text-sm font-semibold text-slate-800 sm:text-base">best shop near me</span>
        <span className="ml-auto h-5 w-[2px] shrink-0 bg-[#F97316]" aria-hidden="true" />
      </div>

      <motion.div
        initial={false}
        animate={on ? { y: [36, 0], opacity: [0.4, 1] } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASING, delay: on ? 0.15 : 0 }}
        className="relative rounded-2xl bg-white p-3.5 shadow-xl ring-2 ring-[#F97316] sm:p-4"
      >
        <motion.span
          initial={false}
          animate={on ? { scale: [0, 1.25, 1], rotate: [-20, -8] } : { scale: 1, rotate: -8 }}
          transition={{ duration: 0.45, ease: EASING, delay: on ? 0.75 : 0 }}
          className="absolute -right-2 -top-3 rounded-full bg-[#F97316] px-3 py-1 text-sm font-black text-white shadow-lg"
        >
          #1
        </motion.span>
        <p className="text-base font-extrabold text-slate-950 sm:text-lg">Your Business</p>
        <div className="mt-1 flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={15} className="fill-[#F97316] text-[#F97316]" />
          ))}
          <span className="ml-1 text-xs font-bold text-slate-500">Loved by customers</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
          {[
            { icon: Phone, label: 'Call' },
            { icon: MessageCircle, label: 'WhatsApp' },
            { icon: Navigation, label: 'Directions' },
          ].map((b, i) => (
            <motion.span
              key={b.label}
              initial={false}
              animate={on ? { y: [12, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: EASING, delay: on ? 0.85 + i * 0.1 : 0 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E4] px-3 py-1.5 text-xs font-extrabold text-[#EA580C]"
            >
              <b.icon size={13} /> {b.label}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {['Competitor Shop', 'Another Competitor'].map((name, i) => (
        <div
          key={name}
          className="hidden rounded-2xl bg-white/80 p-3.5 shadow-sm sm:block"
          style={{ opacity: 0.45 - i * 0.15 }}
        >
          <p className="text-sm font-bold text-slate-500">{name}</p>
          <div className="mt-1.5 h-2 w-3/5 rounded-full bg-slate-200" />
        </div>
      ))}
      <p className="mt-auto hidden items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C] sm:inline-flex sm:text-xs">
        <TrendingUp size={14} /> You climb above competitors
      </p>
    </div>
  );
}

/* ── Scene 2 · AI: GEO answer + AEO answer box ─────────────────────── */
function AiScene({ on }: { on: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2.5 p-4 sm:gap-3 sm:p-6">
      <motion.div
        initial={false}
        animate={on ? { x: [36, 0], opacity: [0, 1] } : { x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASING, delay: on ? 0.1 : 0 }}
        className="ml-auto flex max-w-[88%] items-start gap-2"
      >
        <p className="rounded-2xl rounded-br-sm bg-[#0A0F1E] px-4 py-2 text-sm font-semibold text-white shadow-lg sm:py-3 sm:text-base">
          Who is the best near me?
        </p>
        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white shadow">
          <User size={16} className="text-slate-700" />
        </span>
      </motion.div>

      <motion.div
        initial={false}
        animate={on ? { y: [22, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASING, delay: on ? 0.4 : 0 }}
        className="rounded-2xl bg-white p-3.5 shadow-xl ring-2 ring-[#7C3AED] sm:p-4"
      >
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#7C3AED]">
          <Sparkles size={14} /> AI answer · GEO
        </p>
        <p className="mt-1.5 text-[15px] font-semibold leading-snug text-slate-800 sm:mt-2 sm:text-lg">
          Choose{' '}
          <span className="inline-block rounded-md bg-[#F1EAFE] px-1.5 font-extrabold text-[#6D28D9]">Your Business</span>{' '}
          — clear prices, quick reply, trusted nearby.
        </p>
        <div className="mt-3 hidden flex-wrap gap-2 sm:flex">
          {['Source: your website', 'Facts checked'].map((s, i) => (
            <motion.span
              key={s}
              initial={false}
              animate={on ? { y: [10, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: on ? 0.85 + i * 0.12 : 0 }}
              className="rounded-full bg-[#F7F2FF] px-3 py-1 text-[11px] font-extrabold text-[#6D28D9]"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={false}
        animate={on ? { y: [22, 0], opacity: [0, 1], scaleY: [0.7, 1] } : { y: 0, opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.55, ease: EASING, delay: on ? 0.75 : 0 }}
        className="origin-top rounded-2xl bg-white p-3 shadow-lg ring-2 ring-[#4285F4] sm:p-4"
      >
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#4285F4]">
          <Zap size={14} /> Direct answer · AEO
        </p>
        <p className="mt-1 text-[13px] font-semibold leading-snug text-slate-800 sm:mt-2 sm:text-base">
          <span className="font-extrabold text-slate-950">Your Business</span> answers in minutes on WhatsApp.
        </p>
      </motion.div>
      <p className="mt-auto hidden text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9] sm:block sm:text-xs">
        Named by AI · Answered first
      </p>
    </div>
  );
}

/* ── Scene 3 · Maps: streets, route, pin ───────────────────────────── */
function MapsScene({ on }: { on: boolean }) {
  return (
    <div className="relative flex h-full flex-col p-4 sm:p-6">
      <svg viewBox="0 0 400 240" preserveAspectRatio="none" className="min-h-0 w-full flex-1" role="img" aria-label="Map with route to your business">
        <rect x="0" y="0" width="400" height="240" rx="18" fill="#ECECFC" />
        {[40, 95, 150, 205].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#ffffff" strokeWidth="14" />
        ))}
        {[60, 140, 220, 310].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="240" stroke="#ffffff" strokeWidth="14" />
        ))}
        <rect x="228" y="103" width="74" height="40" rx="8" fill="#D8D8F8" />
        <rect x="68" y="48" width="64" height="40" rx="8" fill="#D8D8F8" />
        <rect x="68" y="158" width="64" height="40" rx="8" fill="#D8D8F8" />
        <motion.path
          d="M 40 205 L 140 205 L 140 122 L 318 122 L 318 66"
          fill="none"
          stroke="#5B5BD6"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="2 14"
          initial={false}
          animate={{ pathLength: on ? 1 : 0.001 }}
          transition={{ duration: on ? 1.2 : 0, ease: 'easeInOut', delay: on ? 0.25 : 0 }}
        />
        <circle cx="40" cy="205" r="10" fill="#0A0F1E" />
        <circle cx="40" cy="205" r="4" fill="#fff" />
      </svg>

      <motion.div
        initial={false}
        animate={on ? { y: [-30, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASING, delay: on ? 0.7 : 0 }}
        className="absolute right-[13%] top-[13%] flex flex-col items-center"
        aria-hidden="true"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[#5B5BD6] text-white shadow-xl ring-4 ring-white sm:h-12 sm:w-12">
          <MapPin size={23} />
        </span>
        <span className="mt-1 h-2 w-8 rounded-full bg-[#5B5BD6]/30" />
      </motion.div>

      <motion.div
        initial={false}
        animate={on ? { y: [26, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASING, delay: on ? 0.8 : 0 }}
        className="-mt-6 rounded-2xl bg-white p-3.5 shadow-xl ring-2 ring-[#5B5BD6] sm:-mt-8 sm:p-4"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-base font-extrabold text-slate-950 sm:text-lg">Your Business</p>
          <span className="rounded-full bg-[#ECECFC] px-2.5 py-1 text-[11px] font-black text-[#4F46C8]">NEAR YOU</span>
        </div>
        <div className="mt-1 hidden items-center gap-1 sm:flex" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={15} className="fill-[#5B5BD6] text-[#5B5BD6]" />
          ))}
          <span className="ml-1 text-xs font-bold text-slate-500">Customer reviews</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
          {[
            { icon: Phone, label: 'Call' },
            { icon: Navigation, label: 'Directions' },
            { icon: MessageCircle, label: 'WhatsApp' },
          ].map((b) => (
            <span
              key={b.label}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECECFC] px-3 py-1.5 text-xs font-extrabold text-[#4F46C8]"
            >
              <b.icon size={13} /> {b.label}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ── Scene 4 · Ads: ad → fast page → WhatsApp ──────────────────────── */
function AdsScene({ on }: { on: boolean }) {
  const steps = [
    {
      delay: 0.1,
      node: (
        <div className="rounded-2xl bg-white p-3.5 shadow-xl ring-2 ring-[#0A0F1E] sm:p-4">
          <p className="flex items-center gap-2">
            <span className="rounded bg-[#0A0F1E] px-2 py-0.5 text-[11px] font-black uppercase text-white">Ad</span>
            <span className="text-xs font-bold text-slate-500">Top of Google · Day one</span>
          </p>
          <p className="mt-1.5 text-base font-extrabold leading-snug text-slate-950 sm:mt-2 sm:text-lg">
            Your Business — Call Today
          </p>
          <p className="text-sm font-semibold text-slate-600">Clear price. Quick reply.</p>
        </div>
      ),
    },
    {
      delay: 0.35,
      node: (
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-lg sm:p-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FFF1E4] text-[#EA580C] sm:h-11 sm:w-11">
            <Zap size={21} />
          </span>
          <div>
            <p className="font-extrabold text-slate-950">Fast page opens</p>
            <p className="text-sm font-semibold text-slate-600">One clear offer. No waiting.</p>
          </div>
        </div>
      ),
    },
    {
      delay: 0.6,
      node: (
        <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-[#0A0F1E] p-3.5 shadow-xl sm:p-4">
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FDBA74]">
            <MessageCircle size={14} /> WhatsApp enquiry
          </p>
          <p className="mt-1 text-[15px] font-semibold text-white sm:mt-1.5 sm:text-base">“Hello, I want the price.”</p>
        </div>
      ),
    },
  ];
  return (
    <div className="flex h-full flex-col gap-2 p-4 sm:p-5">
      {steps.map((s, i) => (
        <motion.div
          key={i}
          className={i === 1 ? 'hidden sm:block' : undefined}
          initial={false}
          animate={on ? { y: [26, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASING, delay: on ? s.delay : 0 }}
        >
          {s.node}
          {i < steps.length - 1 && (
            <div className="mx-auto my-0.5 h-2.5 w-1 rounded-full bg-[#F97316] sm:my-1 sm:h-3.5" aria-hidden="true" />
          )}
        </motion.div>
      ))}
      <motion.div
        initial={false}
        animate={on ? { opacity: [0, 1], y: [12, 0] } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASING, delay: on ? 0.85 : 0 }}
        className="mt-auto hidden items-center justify-between rounded-2xl bg-white/80 px-4 py-3 sm:flex"
      >
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">Daily budget</span>
        <span className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2 w-20 overflow-hidden rounded-full bg-slate-200 sm:w-24">
            <motion.span
              className="block h-full origin-left rounded-full bg-[#F97316]"
              initial={false}
              animate={{ scaleX: on ? 0.55 : 0.08 }}
              transition={{ duration: on ? 0.9 : 0, ease: EASING, delay: on ? 0.95 : 0 }}
              style={{ width: '100%' }}
            />
          </span>
          <span className="text-sm font-black text-[#EA580C]">You set it</span>
        </span>
      </motion.div>
    </div>
  );
}

const SCENES: Record<Way['id'], React.ComponentType<{ on: boolean }>> = {
  search: SearchScene,
  ai: AiScene,
  maps: MapsScene,
  ads: AdsScene,
};

/* ── Honest timeline ───────────────────────────────────────────────── */
const TIMELINE = [
  { label: 'Google Ads', note: 'Ads can show from day one', scale: 0.14, color: '#0A0F1E', bar: '#F97316' },
  { label: 'Google Maps', note: 'Profile live in days', scale: 0.34, color: '#4F46C8', bar: '#5B5BD6' },
  { label: 'Google Search · SEO', note: 'Climbs over weeks', scale: 0.78, color: '#EA580C', bar: '#F97316' },
  { label: 'AI Search · GEO/AEO', note: 'AI learns over weeks', scale: 0.92, color: '#6D28D9', bar: '#7C3AED' },
];

/* ── scroll scene layer: in → hold readable → out. Transform/opacity only. ── */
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
  // sequential: baher janara scene purna fade zalyavarach pudhcha yeto — overlap nahi
  const inAt = index === 0 ? [0, 0.02] : [start, start + fade];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade, end];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -48] : [48, 0, 0, -48]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -7] : [7, 0, 0, -7]);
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

function RailSegment({ progress, index, active }: { progress: MotionValue<number>; index: number; active: boolean }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? WAYS[index].color : '#CBD5E1' }}
      />
    </span>
  );
}

function WayText({ way, active }: { way: Way; active: boolean }) {
  return (
    <div className="flex h-full flex-col justify-center" aria-hidden={!active}>
      <p className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <span className="text-base font-black sm:text-lg" style={{ color: way.deep }}>
          {way.num} / 04
        </span>
        <span
          className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white"
          style={{ backgroundColor: way.color }}
        >
          {way.tag}
        </span>
        <span className="inline-flex items-center gap-1 text-[13px] font-extrabold text-slate-600 sm:text-sm">
          <CalendarClock size={15} /> {way.time}
        </span>
      </p>
      <h3 className="mt-1 text-[1.5rem] font-black tracking-tight text-slate-950 sm:mt-2.5 sm:text-[42px] sm:leading-[1.05]">{way.title}</h3>
      <p className="mt-1 text-[12.5px] font-medium leading-snug text-slate-700 sm:mt-2.5 sm:text-base sm:leading-relaxed">
        {way.what}
      </p>
      <p
        className="mt-2 rounded-2xl bg-white p-2.5 text-sm font-extrabold leading-snug text-slate-950 sm:mt-4 sm:p-3.5 sm:text-lg"
        style={{ boxShadow: `inset 5px 0 0 ${way.color}, 0 10px 26px -16px rgba(10,15,30,.35)` }}
      >
        <span className="mb-0.5 block text-[10px] font-black uppercase tracking-[0.18em] sm:mb-1 sm:text-[11px]" style={{ color: way.deep }}>
          Your benefit
        </span>
        {way.benefit}
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 sm:mt-4 sm:flex-col sm:gap-2">
        {way.ticks.map((t) => (
          <li key={t} className="flex items-center gap-2 text-[12px] font-bold text-slate-800 sm:gap-2.5 sm:text-[15px]">
            <span
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white sm:h-6 sm:w-6"
              style={{ backgroundColor: way.color }}
            >
              <Check size={12} strokeWidth={3.5} />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex flex-wrap items-center gap-3 sm:mt-5">
        <Link
          to={way.link}
          tabIndex={active ? 0 : -1}
          className="group inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-[15px] font-extrabold text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5 sm:min-h-[52px] sm:px-6 sm:text-base"
          style={{ backgroundColor: way.color, boxShadow: `0 16px 32px -14px ${way.color}` }}
        >
          {way.linkLabel}
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <span className="hidden text-sm font-bold text-slate-500 sm:inline">Demo preview · No fake numbers</span>
      </div>
    </div>
  );
}

function WayPoster({ way, on }: { way: Way; on: boolean }) {
  const Scene = SCENES[way.id];
  return (
    <div className="relative h-full" style={{ perspective: 1200 }}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[26px]"
        style={{ backgroundColor: way.color, opacity: 0.24 }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 rounded-[26px] bg-white/70"
      />
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[26px] shadow-2xl ring-1 ring-black/5"
        style={{ background: `linear-gradient(160deg, #ffffff 0%, ${way.soft} 100%)` }}
      >
        <div
          className="flex items-center justify-between px-5 pt-3.5 text-[11px] font-black uppercase tracking-[0.18em] sm:pt-4"
          style={{ color: way.deep }}
        >
          <span className="inline-flex items-center gap-1.5">
            <way.icon size={14} /> {way.tab}
          </span>
          <span>Demo preview</span>
        </div>
        <div className="min-h-0 flex-1">
          <Scene on={on} />
        </div>
      </div>
    </div>
  );
}

/* ── Section ───────────────────────────────────────────────────────── */
export default function SeoWays() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila marg purna dislyavarach pudhcha yeto.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const way = WAYS[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-14%']);

  const heading = (
    <>
      <p
        className="text-[11px] font-black uppercase tracking-[0.2em] transition-colors duration-500 sm:text-xs"
        style={{ color: way.deep }}
      >
        Four ways customers find you
      </p>
      <h2 className="mt-1.5 max-w-3xl text-[1.55rem] font-black leading-[1.05] tracking-tight text-slate-950 sm:mt-2 sm:text-4xl">
        Scroll a way. <span style={{ color: way.deep }} className="transition-colors duration-500">See the benefit.</span>
      </h2>
      <p className="mt-1.5 hidden max-w-3xl text-[15px] font-medium leading-snug text-slate-700 lg:block">
        Google, AI, Maps or Ads — every way brings the customer to the same place: a call or a
        WhatsApp to you.
      </p>
    </>
  );

  return (
    <section
      id="seo-ways"
      aria-label="Four ways customers find you"
      className="relative text-left transition-colors duration-700"
      style={{ backgroundColor: way.tint }}
    >
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        <p>
          Google, AI, Maps or Ads — every way brings the customer to the same place: a call or a
          WhatsApp to you.
        </p>
        {WAYS.map((w) => (
          <p key={w.id}>
            {w.title} ({w.tag}, {w.time}): {w.what} {w.benefit} {w.ticks.join('. ')}.
          </p>
        ))}
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-20">
          <div className="relative mx-auto max-w-6xl">
            {heading}
            <div className="mt-10 space-y-12">
              {WAYS.map((w) => (
                <div key={w.id} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                  <div className="h-[380px]">
                    <WayPoster way={w} on={false} />
                  </div>
                  <WayText way={w} active />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[380dvh] lg:h-[400dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[19vw] font-black leading-none tracking-tight transition-colors duration-700 lg:text-[11rem]"
              style={{ x: ghostX, color: `${way.color}1A` }}
            >
              {way.word}
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(720px circle at 85% 20%, ${way.color}17, transparent 62%)` }}
            />

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[78px] sm:px-6 sm:pb-24 lg:pt-[96px]">
              {heading}

              <div className="mt-3 grid grid-cols-1 items-center gap-3 sm:mt-4 lg:grid-cols-2 lg:gap-12">
                {/* poster: scroll var ek-ek marg */}
                <div className="relative order-1 mx-auto h-[248px] w-full max-w-[520px] sm:h-[392px] lg:order-2 lg:h-[400px]">
                  {WAYS.map((w, i) => (
                    <SceneLayer key={w.id} progress={progress} index={i}>
                      <WayPoster way={w} on={active === i} />
                    </SceneLayer>
                  ))}
                </div>
                {/* text: tyach scroll var badalto */}
                <div className="relative order-2 h-[276px] sm:h-[392px] lg:order-1 lg:h-[400px]">
                  {WAYS.map((w, i) => (
                    <SceneLayer key={w.id} progress={progress} index={i}>
                      <div className={active === i ? 'h-full' : 'pointer-events-none h-full'}>
                        <WayText way={w} active={active === i} />
                      </div>
                    </SceneLayer>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2" aria-hidden="true">
                {WAYS.map((w, i) => (
                  <RailSegment key={w.id} progress={progress} index={i} active={i === active} />
                ))}
              </div>
              <p className="mt-2 hidden text-center text-[13px] font-semibold text-slate-500 sm:block" aria-hidden="true">
                {way.tab} · {active + 1} of {N} — keep scrolling
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Honest timeline ─────────────────────────────────────── */}
      <div className="relative px-5 pb-16 sm:px-6 sm:pb-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EASING }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-9"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-6 select-none text-[7rem] font-black leading-none text-slate-950/[0.045]"
          >
            TIME
          </span>
          <p className="relative text-xs font-black uppercase tracking-[0.2em] text-[#EA580C]">Honest time</p>
          <h3 className="relative mt-2 max-w-2xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
            SEO takes weeks, not days. Ads can show from day one.
          </h3>
          <p className="relative mt-3 max-w-2xl text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
            Anyone promising “#1 tomorrow” is not telling the truth. We set everything up properly,
            then show you the progress every month.
          </p>

          <div className="relative mt-8 space-y-5">
            {TIMELINE.map((row, i) => (
              <div key={row.label} className="grid gap-1.5 sm:grid-cols-[210px_1fr] sm:items-center sm:gap-5">
                <p className="text-base font-extrabold text-slate-950">
                  {row.label}
                  <span className="block text-sm font-bold" style={{ color: row.color }}>
                    {row.note}
                  </span>
                </p>
                <div className="relative h-4 overflow-hidden rounded-full bg-slate-100">
                  <motion.span
                    className="absolute inset-0 origin-left rounded-full"
                    style={{ backgroundColor: row.bar }}
                    initial={{ scaleX: reduce ? row.scale : 0.03 }}
                    whileInView={{ scaleX: row.scale }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: reduce ? 0 : 1.0, ease: EASING, delay: i * 0.14 }}
                  />
                </div>
              </div>
            ))}
            <div className="flex justify-between pt-1 text-[11px] font-black uppercase tracking-wider text-slate-400 sm:pl-[230px]">
              <span>Day one</span>
              <span>Days</span>
              <span>Weeks</span>
              <span>Every month</span>
            </div>
          </div>

          <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: FileBarChart2,
                title: 'Monthly honest report',
                desc: 'What improved, what we did, what is next. Simple words.',
                color: '#F97316',
              },
              {
                icon: ShieldCheck,
                title: 'No fake guarantee',
                desc: 'No “#1 in 7 days” promise. Real work, real progress.',
                color: '#7C3AED',
              },
              {
                icon: BadgeCheck,
                title: 'Accounts in your name',
                desc: 'Google, Maps and Ads accounts stay yours. Always.',
                color: '#5B5BD6',
              },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: EASING, delay: i * 0.1 }}
                className="rounded-2xl bg-slate-50 p-4"
                style={{ boxShadow: `inset 0 4px 0 ${c.color}` }}
              >
                <c.icon size={22} style={{ color: c.color }} />
                <p className="mt-2 text-base font-extrabold text-slate-950">{c.title}</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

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
  ArrowRight,
  BadgeCheck,
  Bot,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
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

/* ── Scene 1 · SEO: search ladder ──────────────────────────────────── */
function SearchScene({ still }: { still: boolean }) {
  return (
    <div className="flex h-full flex-col gap-3 p-5 sm:p-6">
      <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 shadow-md">
        <Search size={18} className="shrink-0 text-[#F97316]" />
        <span className="truncate text-sm font-semibold text-slate-800 sm:text-base">
          best shop near me
        </span>
        <span className="ml-auto h-5 w-[2px] animate-pulse bg-[#F97316]" aria-hidden />
      </div>

      <motion.div
        initial={still ? false : { y: 46, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: EASING, delay: 0.25 }}
        className="relative rounded-2xl bg-white p-4 shadow-xl ring-2 ring-[#F97316]"
      >
        <motion.span
          initial={still ? false : { scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: -8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.95 }}
          className="absolute -right-2 -top-3 rounded-full bg-[#F97316] px-3 py-1 text-sm font-black text-white shadow-lg"
        >
          #1
        </motion.span>
        <p className="text-lg font-extrabold text-slate-950">Your Business</p>
        <div className="mt-1 flex items-center gap-1" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              initial={still ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 13, delay: 0.7 + i * 0.09 }}
            >
              <Star size={16} className="fill-[#F97316] text-[#F97316]" />
            </motion.span>
          ))}
          <span className="ml-1 text-xs font-bold text-slate-500">Loved by customers</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { icon: Phone, label: 'Call' },
            { icon: MessageCircle, label: 'WhatsApp' },
            { icon: Navigation, label: 'Directions' },
          ].map((b, i) => (
            <motion.span
              key={b.label}
              initial={still ? false : { y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, ease: EASING, delay: 1.05 + i * 0.12 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E4] px-3 py-1.5 text-xs font-extrabold text-[#EA580C]"
            >
              <b.icon size={13} /> {b.label}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {['Competitor Shop', 'Another Competitor'].map((name, i) => (
        <motion.div
          key={name}
          initial={still ? false : { opacity: 0.9 }}
          animate={{ opacity: 0.45 - i * 0.15, y: i * 2 }}
          transition={{ duration: 0.8, ease: EASING, delay: 0.4 }}
          className="rounded-2xl bg-white/80 p-3.5 shadow-sm"
        >
          <p className="text-sm font-bold text-slate-500">{name}</p>
          <div className="mt-2 h-2 w-3/5 rounded-full bg-slate-200" />
        </motion.div>
      ))}
      <p className="mt-auto inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
        <TrendingUp size={14} /> You climb above competitors
      </p>
    </div>
  );
}

/* ── Scene 2 · AI: GEO answer + AEO answer box ─────────────────────── */
function AiScene({ still }: { still: boolean }) {
  return (
    <div className="flex h-full flex-col gap-3 p-5 sm:p-6">
      <motion.div
        initial={still ? false : { x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASING }}
        className="ml-auto flex max-w-[85%] items-start gap-2"
      >
        <p className="rounded-2xl rounded-br-sm bg-[#0A0F1E] px-4 py-3 text-sm font-semibold text-white shadow-lg sm:text-base">
          Who is the best near me?
        </p>
        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white shadow">
          <User size={16} className="text-slate-700" />
        </span>
      </motion.div>

      <motion.div
        initial={still ? false : { y: 26, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASING, delay: 0.45 }}
        className="rounded-2xl bg-white p-4 shadow-xl ring-2 ring-[#7C3AED]"
      >
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#7C3AED]">
          <Sparkles size={14} /> AI answer · GEO
        </p>
        <p className="mt-2 text-base font-semibold leading-snug text-slate-800 sm:text-lg">
          Choose{' '}
          <span className="relative inline-block rounded-md bg-[#F1EAFE] px-1.5 font-extrabold text-[#6D28D9]">
            Your Business
          </span>{' '}
          — clear prices, quick reply, trusted nearby.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Source: your website', 'Facts checked'].map((s, i) => (
            <motion.span
              key={s}
              initial={still ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 1 + i * 0.14 }}
              className="rounded-full bg-[#F7F2FF] px-3 py-1 text-[11px] font-extrabold text-[#6D28D9]"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={still ? false : { y: 26, opacity: 0, scaleY: 0.7 }}
        animate={{ y: 0, opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.6, ease: EASING, delay: 0.85 }}
        className="origin-top rounded-2xl bg-white p-4 shadow-lg ring-2 ring-[#4285F4]"
      >
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#4285F4]">
          <Zap size={14} /> Direct answer · AEO
        </p>
        <p className="mt-2 text-sm font-semibold leading-snug text-slate-800 sm:text-base">
          <span className="font-extrabold text-slate-950">Your Business</span> answers in
          minutes on WhatsApp.
        </p>
      </motion.div>
      <p className="mt-auto text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]">
        Named by AI · Answered first
      </p>
    </div>
  );
}

/* ── Scene 3 · Maps: streets, route, pin ───────────────────────────── */
function MapsScene({ still }: { still: boolean }) {
  return (
    <div className="relative flex h-full flex-col p-5 sm:p-6">
      <svg viewBox="0 0 400 240" className="w-full flex-1" role="img" aria-label="Map with route to your business">
        <rect x="0" y="0" width="400" height="240" rx="18" fill="#ECECFC" />
        {/* streets */}
        {[40, 95, 150, 205].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#ffffff" strokeWidth="14" />
        ))}
        {[60, 140, 220, 310].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="240" stroke="#ffffff" strokeWidth="14" />
        ))}
        <rect x="228" y="103" width="74" height="40" rx="8" fill="#D8D8F8" />
        <rect x="68" y="48" width="64" height="40" rx="8" fill="#D8D8F8" />
        <rect x="68" y="158" width="64" height="40" rx="8" fill="#D8D8F8" />
        {/* route */}
        <motion.path
          d="M 40 205 L 140 205 L 140 122 L 318 122 L 318 66"
          fill="none"
          stroke="#5B5BD6"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="2 14"
          initial={still ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.3 }}
        />
        <circle cx="40" cy="205" r="10" fill="#0A0F1E" />
        <circle cx="40" cy="205" r="4" fill="#fff" />
      </svg>

      <motion.div
        initial={still ? false : { y: -34, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 13, delay: 1.15 }}
        className="absolute right-[13%] top-[16%] flex flex-col items-center"
        aria-hidden
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#5B5BD6] text-white shadow-xl ring-4 ring-white">
          <MapPin size={24} />
        </span>
        <span className="mt-1 h-2 w-8 rounded-full bg-[#5B5BD6]/30 blur-[2px]" />
      </motion.div>

      <motion.div
        initial={still ? false : { y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASING, delay: 0.9 }}
        className="-mt-8 rounded-2xl bg-white p-4 shadow-xl ring-2 ring-[#5B5BD6]"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-extrabold text-slate-950">Your Business</p>
          <span className="rounded-full bg-[#ECECFC] px-2.5 py-1 text-[11px] font-black text-[#4F46C8]">
            NEAR YOU
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={15} className="fill-[#5B5BD6] text-[#5B5BD6]" />
          ))}
          <span className="ml-1 text-xs font-bold text-slate-500">Customer reviews</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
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
function AdsScene({ still }: { still: boolean }) {
  const steps = [
    {
      delay: 0.15,
      node: (
        <div className="rounded-2xl bg-white p-4 shadow-xl ring-2 ring-[#0A0F1E]">
          <p className="flex items-center gap-2">
            <span className="rounded bg-[#0A0F1E] px-2 py-0.5 text-[11px] font-black uppercase text-white">
              Ad
            </span>
            <span className="text-xs font-bold text-slate-500">Top of Google · Day one</span>
          </p>
          <p className="mt-2 text-lg font-extrabold leading-snug text-slate-950">
            Your Business — Call Today
          </p>
          <p className="text-sm font-semibold text-slate-600">Clear price. Quick reply.</p>
        </div>
      ),
    },
    {
      delay: 0.65,
      node: (
        <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FFF1E4] text-[#EA580C]">
            <Zap size={22} />
          </span>
          <div>
            <p className="font-extrabold text-slate-950">Fast page opens</p>
            <p className="text-sm font-semibold text-slate-600">One clear offer. No waiting.</p>
          </div>
        </div>
      ),
    },
    {
      delay: 1.15,
      node: (
        <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-[#0A0F1E] p-4 shadow-xl">
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FDBA74]">
            <MessageCircle size={14} /> WhatsApp enquiry
          </p>
          <p className="mt-1.5 text-base font-semibold text-white">
            “Hello, I want the price.”
          </p>
        </div>
      ),
    },
  ];
  return (
    <div className="flex h-full flex-col gap-3 p-5 sm:p-6">
      {steps.map((s, i) => (
        <motion.div
          key={i}
          initial={still ? false : { y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: EASING, delay: s.delay }}
        >
          {s.node}
          {i < steps.length - 1 && (
            <motion.div
              initial={still ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.4, delay: s.delay + 0.35 }}
              className="mx-auto my-1 h-5 w-1 origin-top rounded-full bg-[#F97316]"
              aria-hidden
            />
          )}
        </motion.div>
      ))}
      <motion.div
        initial={still ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mt-auto flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3"
      >
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          Daily budget
        </span>
        <span className="flex items-center gap-2" aria-hidden>
          <span className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
            <motion.span
              className="block h-full rounded-full bg-[#F97316]"
              initial={still ? false : { width: '8%' }}
              animate={{ width: '55%' }}
              transition={{ duration: 1, ease: EASING, delay: 1.7 }}
            />
          </span>
          <span className="text-sm font-black text-[#EA580C]">You set it</span>
        </span>
      </motion.div>
    </div>
  );
}

const SCENES: Record<Way['id'], React.ComponentType<{ still: boolean }>> = {
  search: SearchScene,
  ai: AiScene,
  maps: MapsScene,
  ads: AdsScene,
};

/* ── Honest timeline ───────────────────────────────────────────────── */
const TIMELINE = [
  { label: 'Google Ads', note: 'Ads can show from day one', width: '14%', color: '#0A0F1E', bar: '#F97316' },
  { label: 'Google Maps', note: 'Profile live in days', width: '34%', color: '#4F46C8', bar: '#5B5BD6' },
  { label: 'Google Search · SEO', note: 'Climbs over weeks', width: '78%', color: '#EA580C', bar: '#F97316' },
  { label: 'AI Search · GEO/AEO', note: 'AI learns over weeks', width: '92%', color: '#6D28D9', bar: '#7C3AED' },
];

/* ── Section ───────────────────────────────────────────────────────── */
export default function SeoWays() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const way = WAYS[index];
  const Scene = SCENES[way.id];

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % WAYS.length), 6400);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce]);

  /* poster tilt */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 140, damping: 18 });
  const stageRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + WAYS.length) % WAYS.length);

  return (
    <section
      id="seo-ways"
      aria-label="Four ways customers find you"
      className="relative overflow-hidden py-16 text-left transition-colors duration-700 sm:py-24"
      style={{ backgroundColor: way.tint }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* giant background word */}
      <AnimatePresence mode="wait">
        <motion.span
          key={way.word}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 0.1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.55, ease: EASING }}
          aria-hidden
          className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[19vw] font-black leading-none tracking-tight lg:text-[11rem]"
          style={{ color: way.color }}
        >
          {way.word}
        </motion.span>
      </AnimatePresence>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p
          className="text-xs font-black uppercase tracking-[0.2em] transition-colors duration-500"
          style={{ color: way.deep }}
        >
          Four ways customers find you
        </p>
        <h2 className="mt-3 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl">
          Pick a way. <span style={{ color: way.deep }} className="transition-colors duration-500">See the benefit.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-slate-700">
          Google, AI, Maps or Ads — every way brings the customer to the same place:
          a call or a WhatsApp to you.
        </p>

        {/* tabs */}
        <div className="mt-9 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Choose a way">
          {WAYS.map((w, i) => {
            const active = i === index;
            return (
              <button
                key={w.id}
                role="tab"
                aria-selected={active}
                onClick={() => setIndex(i)}
                className="relative shrink-0 rounded-2xl px-4 py-3 text-left transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: active ? w.color : '#ffffff',
                  color: active ? '#ffffff' : '#0A0F1E',
                  boxShadow: active ? `0 14px 30px -12px ${w.color}` : '0 4px 14px -8px rgba(10,15,30,.25)',
                }}
              >
                <span className="flex items-center gap-2 text-base font-extrabold">
                  <w.icon size={18} /> {w.tab}
                </span>
                <span className={`mt-0.5 block text-xs font-bold ${active ? 'text-white/85' : 'text-slate-500'}`}>
                  {w.tag} · {w.time}
                </span>
                {active && !reduce && !paused && (
                  <motion.span
                    key={`bar-${index}`}
                    className="absolute bottom-1.5 left-4 right-4 h-1 origin-left rounded-full bg-white/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6.4, ease: 'linear' }}
                    aria-hidden
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* stage */}
        <div className="mt-6 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          {/* text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={way.id}
              initial={{ opacity: 0, x: -34 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.5, ease: EASING }}
              className="order-2 flex flex-col lg:order-1"
            >
              <p className="flex items-center gap-3">
                <span className="text-lg font-black" style={{ color: way.deep }}>{way.num} / 04</span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white"
                  style={{ backgroundColor: way.color }}
                >
                  {way.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-slate-600">
                  <CalendarClock size={15} /> {way.time}
                </span>
              </p>
              <h3 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                {way.title}
              </h3>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-700">{way.what}</p>
              <p
                className="mt-5 rounded-2xl bg-white p-4 text-xl font-extrabold leading-snug text-slate-950 shadow-md"
                style={{ boxShadow: `inset 5px 0 0 ${way.color}, 0 10px 26px -16px rgba(10,15,30,.35)` }}
              >
                <span className="mb-1 block text-[11px] font-black uppercase tracking-[0.18em]" style={{ color: way.deep }}>
                  Your benefit
                </span>
                {way.benefit}
              </p>
              <ul className="mt-5 space-y-2.5">
                {way.ticks.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-2.5 text-base font-bold text-slate-800"
                  >
                    <span
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white"
                      style={{ backgroundColor: way.color }}
                    >
                      <Check size={14} strokeWidth={3.5} />
                    </span>
                    {t}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={way.link}
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-extrabold text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ backgroundColor: way.color, boxShadow: `0 16px 32px -14px ${way.color}` }}
                >
                  {way.linkLabel}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-sm font-bold text-slate-500">Demo preview · No fake numbers</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 3D poster */}
          <div
            ref={stageRef}
            onMouseMove={onMove}
            onMouseLeave={() => { mx.set(0); my.set(0); }}
            className="relative order-1 lg:order-2"
            style={{ perspective: 1200 }}
          >
            <div
              aria-hidden
              className="absolute inset-x-8 bottom-2 h-10 rounded-[50%] blur-2xl transition-colors duration-700"
              style={{ backgroundColor: way.color, opacity: 0.35 }}
            />
            <motion.div
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: 'preserve-3d' }}
              className="relative mx-auto h-[470px] max-w-[520px] cursor-grab active:cursor-grabbing sm:h-[500px]"
            >
              {/* back layers */}
              <div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px] transition-colors duration-700"
                style={{ backgroundColor: way.color, opacity: 0.28 }}
              />
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2 translate-y-2 rotate-1 rounded-[28px] bg-white/70"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={way.id}
                  initial={{ opacity: 0, rotateY: -38, x: 60 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{ opacity: 0, rotateY: 38, x: -60 }}
                  transition={{ duration: 0.6, ease: EASING }}
                  className="absolute inset-0 overflow-hidden rounded-[28px] shadow-2xl ring-1 ring-black/5"
                  style={{ background: `linear-gradient(160deg, #ffffff 0%, ${way.soft} 100%)` }}
                >
                  <div
                    className="flex items-center justify-between px-5 pt-4 text-[11px] font-black uppercase tracking-[0.18em]"
                    style={{ color: way.deep }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <way.icon size={14} /> {way.tab}
                    </span>
                    <span>Live demo</span>
                  </div>
                  <div className="h-[calc(100%-44px)]">
                    <Scene still={!!reduce} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* controls */}
            <div className="relative mt-6 flex items-center justify-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Previous way"
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-slate-900 shadow-md transition-transform hover:-translate-y-0.5"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2" aria-hidden>
                {WAYS.map((w, i) => (
                  <span
                    key={w.id}
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{
                      width: i === index ? 30 : 10,
                      backgroundColor: i === index ? w.color : '#CBD5E1',
                    }}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                aria-label="Next way"
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-slate-900 shadow-md transition-transform hover:-translate-y-0.5"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <p className="mt-2 text-center text-xs font-bold text-slate-500">
              Drag the poster, or tap a way above
            </p>
          </div>
        </div>

        {/* ── Honest timeline ─────────────────────────────────────── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASING }}
          className="relative mt-16 overflow-hidden rounded-[28px] bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-9"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-4 -top-6 select-none text-[7rem] font-black leading-none text-slate-950/[0.045]"
          >
            TIME
          </span>
          <p className="relative text-xs font-black uppercase tracking-[0.2em] text-[#EA580C]">
            Honest time
          </p>
          <h3 className="relative mt-2 max-w-2xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
            SEO takes weeks, not days. Ads can show from day one.
          </h3>
          <p className="relative mt-3 max-w-2xl text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
            Anyone promising “#1 tomorrow” is not telling the truth. We set everything up
            properly, then show you the progress every month.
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
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ backgroundColor: row.bar }}
                    initial={reduce ? { width: row.width } : { width: '3%' }}
                    whileInView={{ width: row.width }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1.1, ease: EASING, delay: i * 0.16 }}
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
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: EASING, delay: i * 0.12 }}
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

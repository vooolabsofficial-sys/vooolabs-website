import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
  ArrowLeft,
  EyeOff,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  BadgeCheck,
  Search,
  ShieldCheck,
  Star,
  Store,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Google Maps hero — scroll route.
 * No drag, no business tabs, no auto-advance: page scroll runs the journey
 * search → route draws → pin lands → call card. Each scene holds fully
 * readable before the next. Shop / service-area is a real choice and stays.
 * Transform/opacity only; state changes only when the scene changes.
 */

const INDIGO = '#5B5BD6';
const DEEP = '#4444B8';
const EASING = [0.22, 1, 0.36, 1] as const;
const N = 4;

const SCENES = [
  {
    id: 'search',
    title: '1 · Customer searches “near me”',
    desc: 'A nearby customer opens Google Maps and searches for exactly what you do.',
  },
  {
    id: 'route',
    title: '2 · The route leads to you',
    desc: 'Your complete profile is on the map — correct name, phone, timings and photos.',
  },
  {
    id: 'pin',
    title: '3 · Your pin is found',
    desc: 'Shop or no shop, customers see where you serve. No shop? Your home address stays hidden.',
  },
  {
    id: 'call',
    title: '4 · One tap to call you',
    desc: 'Call, Directions and WhatsApp sit right on your profile. The customer reaches you, not a competitor.',
  },
] as const;

const MODES = {
  shop: {
    label: 'I have a shop',
    icon: Store,
    query: 'electronics shop near me',
    name: 'Your Electronics Shop',
    detail: 'TVs, fridges, washing machines',
    place: 'Near you · Open now',
    pinLabel: 'Your shop',
  },
  area: {
    label: 'I go to customers',
    icon: Navigation,
    query: 'AC repair near me',
    name: 'Your AC Service',
    detail: 'Home visit, clear charges',
    place: 'Serves your area · Address hidden',
    pinLabel: 'Your service area',
  },
} as const;

type ModeId = keyof typeof MODES;

function RailSegment({ progress, index, active }: { progress: MotionValue<number>; index: number; active: boolean }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? INDIGO : '#C7C7EC' }}
      />
    </span>
  );
}

/* ── The big map: route draws on scroll, pin lands, call card rises ── */
function MapStage({ progress, mode, active }: { progress: MotionValue<number>; mode: ModeId; active: number }) {
  const m = MODES[mode];
  // Scene holds: search holds, route draws in scene 2, pin in scene 3, card in scene 4.
  const routeLength = useTransform(progress, [0.3, 0.46], [0, 1]);
  const dotX = useTransform(progress, [0.3, 0.38, 0.46], ['13%', '50%', '79%']);
  const dotY = useTransform(progress, [0.3, 0.38, 0.46], ['79%', '50%', '24%']);
  const dotOpacity = useTransform(progress, [0.26, 0.32, 0.52, 0.6], [0, 1, 1, 0]);
  const pinScale = useTransform(progress, [0.56, 0.64, 0.72], [0, 1.3, 1]);
  const pinOpacity = useTransform(progress, [0.56, 0.62], [0, 1]);
  const ringScale = useTransform(progress, [0.66, 0.8], [0.4, 1.7]);
  const ringOpacity = useTransform(progress, [0.66, 0.8], [0.55, 0]);
  const cardY = useTransform(progress, [0.8, 0.9], [56, 0]);
  const cardOpacity = useTransform(progress, [0.8, 0.88], [0, 1]);
  const searchScale = useTransform(progress, [0, 0.08, 0.22, 0.3], [1, 1.04, 1.04, 1]);

  return (
    <div
      className="relative h-full overflow-hidden rounded-[28px] border border-indigo-200 bg-gradient-to-br from-[#ECECFA] via-[#F4F4FD] to-white shadow-[0_40px_70px_-32px_rgba(91,91,214,0.65)]"
      role="img"
      aria-label={`Demo map: a customer searches “${m.query}”, the route leads to ${m.name}, and they tap Call.`}
    >
      {/* streets */}
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none">
        <path d="M-10 70 H410 M-10 160 H410 M-10 250 H410" stroke="#FFFFFF" strokeWidth="16" />
        <path d="M70 -10 V310 M190 -10 V310 M310 -10 V310" stroke="#FFFFFF" strokeWidth="14" />
        <path d="M-10 115 C120 90 260 140 410 105" stroke="#DCDCF6" strokeWidth="7" fill="none" />
        <circle cx="118" cy="96" r="26" fill="#D9F2E3" />
        <circle cx="330" cy="215" r="34" fill="#D9F2E3" />
        <circle cx="52" cy="205" r="18" fill="#FFE8D6" />
        {/* grey competitor pins */}
        <g fill="#B9BDD1">
          <circle cx="150" cy="205" r="6" />
          <circle cx="262" cy="88" r="6" />
          <circle cx="96" cy="128" r="5" />
        </g>
        {/* the route */}
        <path
          d="M52 238 C120 200 130 150 200 150 S292 112 316 72"
          stroke="#C7C7EC"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="2 12"
        />
        <motion.path
          d="M52 238 C120 200 130 150 200 150 S292 112 316 72"
          stroke={INDIGO}
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
          style={{ pathLength: routeLength }}
        />
      </svg>

      {/* search bar */}
      <motion.div
        style={{ scale: searchScale }}
        className={`absolute left-4 top-4 flex max-w-[66%] sm:max-w-[82%] items-center gap-2.5 rounded-full bg-white px-4 py-3 shadow-[0_18px_36px_-16px_rgba(91,91,214,0.7)] ring-2 transition-shadow duration-500 sm:left-5 sm:top-5 ${
          active === 0 ? 'ring-[#5B5BD6]' : 'ring-transparent'
        }`}
      >
        <Search size={18} className="shrink-0" style={{ color: INDIGO }} />
        <span className="truncate text-[15px] font-bold text-slate-800 sm:text-base">{m.query}</span>
        <span className="ml-1 hidden shrink-0 gap-1 sm:flex" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
        </span>
      </motion.div>

      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500 sm:right-5 sm:top-5">
        Demo preview
      </span>

      {/* customer dot travelling the route */}
      <motion.div
        aria-hidden="true"
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ left: dotX, top: dotY, opacity: dotOpacity }}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#0A0F1E] text-white shadow-xl">
          <Navigation size={18} />
        </span>
        <span className="mt-1 block whitespace-nowrap rounded-full bg-[#0A0F1E] px-2 py-0.5 text-center text-[11px] font-black text-white">
          Customer
        </span>
      </motion.div>

      {/* your pin / service area */}
      <div aria-hidden="true" className="absolute z-10" style={{ left: '79%', top: '24%' }}>
        <motion.span
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-4"
          style={{ scale: ringScale, opacity: ringOpacity, borderColor: INDIGO }}
        />
        <motion.div className="-translate-x-1/2 -translate-y-full text-center" style={{ scale: pinScale, opacity: pinOpacity }}>
          <span
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white text-white shadow-[0_20px_36px_-12px_rgba(91,91,214,0.9)]"
            style={{ background: `radial-gradient(circle at 32% 28%, #8B8BE8, ${INDIGO} 62%, ${DEEP})` }}
          >
            {mode === 'shop' ? <MapPin size={26} strokeWidth={2.6} /> : <Navigation size={24} strokeWidth={2.6} />}
          </span>
          <span
            className="mt-1.5 inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-black text-white shadow-lg"
            style={{ background: INDIGO }}
          >
            {m.pinLabel}
          </span>
        </motion.div>
      </div>

      {/* profile / call card */}
      <motion.div
        style={{ y: cardY, opacity: cardOpacity }}
        className="absolute inset-x-4 bottom-4 rounded-3xl bg-white p-4 shadow-[0_30px_55px_-24px_rgba(10,15,30,0.55)] ring-1 ring-indigo-100 sm:inset-x-5 sm:bottom-5 sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-lg font-black text-slate-950 sm:text-xl">{m.name}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[13px] font-bold text-slate-500">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={14} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1">Genuine reviews</span>
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-slate-500">
              {mode === 'area' ? <EyeOff size={14} style={{ color: INDIGO }} /> : <MapPin size={14} style={{ color: INDIGO }} />}
              {m.place} · {m.detail}
            </p>
          </div>
          <span
            className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black text-white"
            style={{ background: INDIGO }}
          >
            <ShieldCheck size={12} /> Verified
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm font-black">
          <span className="flex items-center justify-center gap-1.5 rounded-full py-2.5 text-white" style={{ background: INDIGO }}>
            <Phone size={15} /> Call
          </span>
          <span className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-slate-800">
            <Navigation size={15} /> Directions
          </span>
          <span className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-slate-800">
            <MessageCircle size={15} /> WhatsApp
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function GoogleMapsHero() {
  const reduce = useReducedMotion() ?? false;
  const [mode, setMode] = useState<ModeId>('shop');
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: first scene fully seen before the route moves.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['3%', '-12%']);
  const staticProgress = useMotionValue(1);

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want my business found on Google Maps. Please share price and time.',
  )}`;

  const modeChoice = (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Your business type">
      {(Object.keys(MODES) as ModeId[]).map((id) => {
        const Icon = MODES[id].icon;
        const on = mode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={on}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[15px] font-black transition-all duration-300 ${
              on ? 'text-white shadow-lg' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-indigo-300'
            }`}
            style={on ? { background: INDIGO } : undefined}
          >
            <Icon size={17} /> {MODES[id].label}
          </button>
        );
      })}
    </div>
  );

  const copy = (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <Link to="/seo-ai" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950">
          <ArrowLeft size={15} /> <span>All 4 ways</span>
        </Link>
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest sm:text-xs" style={{ color: DEEP }}>
          Google Maps · Nearby customers
        </span>
      </div>
      <h1 className="mt-2 text-[1.65rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-slate-950 sm:mt-3 sm:text-5xl lg:text-[52px]">
        Nearby customers.
        <span className="block">Straight to your door.</span>
      </h1>
    </>
  );

  const sceneText = (
    <div className="relative min-h-[76px] sm:min-h-[96px]">
      <AnimatePresence>
        <motion.div
          key={SCENES[active].id}
          className="absolute inset-x-0 top-0"
          initial={reduce ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: -10, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASING }}
        >
          <p className="text-lg font-extrabold tracking-tight sm:text-[26px]" style={{ color: DEEP }}>
            {SCENES[active].title}
          </p>
          <p className="mt-1 max-w-xl text-[14px] leading-snug text-slate-600 sm:text-base sm:leading-relaxed">
            {SCENES[active].desc}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );

  const actions = (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0A0F1E] px-5 text-[15px] font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:min-h-[52px] sm:px-6 sm:text-base"
      >
        <MessageCircle size={18} /> Ask price &amp; time on WhatsApp
      </a>
      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600">
        <BadgeCheck size={16} style={{ color: INDIGO }} /> Profile in your name
      </span>
    </div>
  );

  const srText = (
    <div className="sr-only">
      <p>
        Google Maps setup by VOOO LABS. {SCENES.map((s) => `${s.title}. ${s.desc}`).join(' ')} Choose “I have a shop” or
        “I go to customers”: for service-area businesses the home address stays hidden and only the areas served are
        shown. Demo preview — your business details will show here.
      </p>
    </div>
  );

  if (reduce) {
    return (
      <section className="relative overflow-hidden bg-[#F4F4FD]" aria-label="Google Maps overview">
        {srText}
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              {copy}
              <ol className="mt-5 space-y-3">
                {SCENES.map((s) => (
                  <li key={s.id}>
                    <p className="text-lg font-extrabold" style={{ color: DEEP }}>{s.title}</p>
                    <p className="text-slate-600">{s.desc}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-5">{modeChoice}</div>
              <div className="mt-5">{actions}</div>
            </div>
            <div className="h-[420px]">
              <MapStage progress={staticProgress} mode={mode} active={3} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-[#F4F4FD]" aria-label="Google Maps overview">
      {srText}
      <div ref={trackRef} className="relative h-[290dvh] lg:h-[305dvh]">
        <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-14 select-none overflow-hidden sm:top-16" style={{ x: ghostX }}>
            <div className="whitespace-nowrap text-center text-[84px] font-black leading-none tracking-tight sm:text-[160px]" style={{ color: `${INDIGO}14` }}>
              NEAR ME
            </div>
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(760px circle at 85% 18%, ${INDIGO}1F, transparent 62%), radial-gradient(560px circle at 8% 88%, ${INDIGO}14, transparent 60%)` }}
          />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-16 pt-[72px] sm:px-6 lg:pb-14 lg:pt-[96px]">
            <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-2 lg:gap-10">
              <div className="min-w-0">
                {copy}
                <div className="mt-2 sm:mt-3">{sceneText}</div>
                <div className="hidden lg:block">
                  {modeChoice}
                  <div className="mt-5">{actions}</div>
                  <p className="mt-3 text-[13px] font-semibold text-slate-500">
                    Demo preview — keep scrolling, the route draws itself.
                  </p>
                </div>
              </div>
              <div className="relative mx-auto h-[300px] w-full max-w-[560px] sm:h-[380px] lg:h-[460px]">
                <MapStage progress={progress} mode={mode} active={active} />
              </div>
              <div className="min-w-0 lg:hidden">
                {modeChoice}
                <div className="mt-3">{actions}</div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2" aria-hidden="true">
              {SCENES.map((s, i) => (
                <RailSegment key={s.id} progress={progress} index={i} active={i === active} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

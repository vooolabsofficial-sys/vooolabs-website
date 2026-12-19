import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CalendarClock,
  Check,
  Gauge,
  Globe,
  KeyRound,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

type Part = {
  id: string;
  icon: typeof Gauge;
  title: string;
  short: string;
  detail: string;
};

const PARTS: Part[] = [
  {
    id: 'fast',
    icon: Gauge,
    title: 'Fast on every phone',
    short: 'Opens quickly, even on slow internet',
    detail:
      'Lightweight code, no heavy template bloat. Your page opens fast on any phone, so customers stay instead of leaving.',
  },
  {
    id: 'clear',
    icon: Sparkles,
    title: 'Clear in 5 seconds',
    short: 'What you sell, said simply',
    detail:
      'One clear message on the first screen: what you sell, who it is for, and why you. No confusing words.',
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    title: 'One-tap WhatsApp & Call',
    short: 'Always in sight, never hidden',
    detail:
      'Big WhatsApp and Call buttons stay in sight on every page. One tap and the customer is talking to you.',
  },
  {
    id: 'seo',
    icon: Search,
    title: 'Google SEO setup',
    short: 'Built so Google can find you',
    detail:
      'Proper titles, page structure and business details are set up from day one, so Google and AI search can read and show your website.',
  },
  {
    id: 'maps',
    icon: MapPin,
    title: 'Google Maps connected',
    short: 'Customers reach you easily',
    detail:
      'Your location and directions are connected, so nearby customers can find your shop and reach you without asking.',
  },
  {
    id: 'ssl',
    icon: Lock,
    title: 'SSL security lock',
    short: 'The lock sign customers trust',
    detail:
      'Your website opens with the secure lock sign. Customers see it is safe, and Google trusts it more.',
  },
  {
    id: 'domain',
    icon: Globe,
    title: 'Domain & hosting setup',
    short: 'We set up everything for you',
    detail:
      'Domain name, hosting and all technical setup is done by us, in your name. You do not touch any settings.',
  },
  {
    id: 'code',
    icon: KeyRound,
    title: '100% code is yours',
    short: 'No lock-in, ever',
    detail:
      'The full source code, domain and hosting stay in your name. You are never locked to us or anyone else.',
  },
  {
    id: 'time',
    icon: CalendarClock,
    title: 'Live in 2–3 weeks',
    short: 'Clear time before we start',
    detail:
      'A business website typically goes live in 2–3 weeks. Price and time are clear before work begins. No surprises.',
  },
  {
    id: 'warranty',
    icon: ShieldCheck,
    title: '30-day warranty',
    short: 'Support after launch',
    detail:
      'After launch, any bug is fixed free for 30 days. You talk directly to the person who built your website.',
  },
];

function zone(active: boolean) {
  return `relative rounded-2xl transition-all duration-500 ${
    active
      ? 'ring-[3px] ring-[#4285F4] ring-offset-2 ring-offset-white scale-[1.03] shadow-[0_18px_35px_-18px_rgba(66,133,244,0.65)] z-10'
      : 'ring-1 ring-slate-200'
  }`;
}

function PhoneAnatomy({ activeId, reduce }: { activeId: string; reduce: boolean }) {
  const on = (id: string) => activeId === id;
  return (
    <div className="relative mx-auto w-[300px] max-w-full [perspective:1100px]">
      {/* floating badges: ownership / time / warranty */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -6, 0], rotate: on('code') ? -3 : -6 }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -left-20 top-10 z-20 hidden items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-extrabold shadow-lg transition-colors duration-500 sm:flex ${
          on('code') ? 'bg-[#4285F4] text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200'
        }`}
        aria-hidden="true"
      >
        <KeyRound className="h-3.5 w-3.5" /> 100% code yours
      </motion.div>
      <motion.div
        animate={reduce ? undefined : { y: [0, 6, 0], rotate: on('time') ? 2 : 5 }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -right-20 top-44 z-20 hidden items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-extrabold shadow-lg transition-colors duration-500 sm:flex ${
          on('time') ? 'bg-[#4285F4] text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200'
        }`}
        aria-hidden="true"
      >
        <CalendarClock className="h-3.5 w-3.5" /> Live in 2–3 weeks
      </motion.div>
      <motion.div
        animate={reduce ? undefined : { y: [0, -5, 0], rotate: on('warranty') ? 2 : -4 }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -left-[4.5rem] bottom-16 z-20 hidden items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-extrabold shadow-lg transition-colors duration-500 sm:flex ${
          on('warranty') ? 'bg-[#4285F4] text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200'
        }`}
        aria-hidden="true"
      >
        <ShieldCheck className="h-3.5 w-3.5" /> 30-day warranty
      </motion.div>

      <div
        className="relative rounded-[38px] border border-slate-300 bg-white p-2.5 shadow-[0_45px_80px_-35px_rgba(15,23,42,0.5)] [transform:rotateY(-7deg)_rotateX(3deg)]"
        role="img"
        aria-label="A business website on a phone, with each included part highlighted"
      >
        <div className="absolute left-1/2 top-2.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-slate-900/85" aria-hidden="true" />
        <div className="space-y-2.5 overflow-hidden rounded-[30px] bg-slate-50 px-3 pb-3 pt-8" aria-hidden="true">
          {/* address bar: SSL + domain */}
          <div className={`${zone(on('ssl') || on('domain'))} flex items-center gap-1.5 bg-white px-3 py-2`}>
            <Lock className={`h-3.5 w-3.5 shrink-0 ${on('ssl') ? 'text-[#4285F4]' : 'text-emerald-600'}`} />
            <span className="truncate text-[11px] font-bold text-slate-700">yourbusiness.in</span>
            {on('ssl') && <span className="ml-auto text-[9px] font-extrabold uppercase tracking-wide text-[#4285F4]">Secure</span>}
            {on('domain') && <span className="ml-auto text-[9px] font-extrabold uppercase tracking-wide text-[#4285F4]">In your name</span>}
          </div>

          {/* hero: clear message + fast badge */}
          <div className={`${zone(on('clear') || on('fast'))} bg-[#4285F4] px-4 py-4 text-white`}>
            <div className="flex items-start justify-between gap-2">
              <p className="text-[15px] font-extrabold leading-snug">
                TVs, fridges &amp; more,
                <br />
                at honest prices.
              </p>
              <span
                className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-extrabold transition-colors duration-500 ${
                  on('fast') ? 'bg-white text-[#4285F4]' : 'bg-white/20 text-white'
                }`}
              >
                <Gauge className="h-3 w-3" /> FAST
              </span>
            </div>
            <p className="mt-1 text-[10px] font-medium text-white/85">Sharma Electronics · Open today till 9 PM</p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold text-[#4285F4]">See products</span>
              <span className="rounded-full bg-white/20 px-3 py-1.5 text-[10px] font-bold text-white">★ Trusted shop</span>
            </div>
          </div>

          {/* Google search card */}
          <div className={`${zone(on('seo'))} bg-white px-3.5 py-3`}>
            <p className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
              <Search className="h-3 w-3" /> best electronics shop near me
            </p>
            <p className="mt-1.5 text-[12px] font-extrabold text-[#4285F4]">Your Business — Sharma Electronics</p>
            <p className="text-[10px] text-slate-500">yourbusiness.in · TVs, fridges, washing machines</p>
          </div>

          {/* maps strip */}
          <div className={`${zone(on('maps'))} relative overflow-hidden bg-blue-50 px-3.5 py-3`}>
            <svg viewBox="0 0 240 44" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M0 34 C60 34 80 10 140 12 L240 12" fill="none" stroke="#BFDBFE" strokeWidth="7" strokeLinecap="round" />
              <path d="M20 44 C40 24 90 26 150 20" fill="none" stroke="#DBEAFE" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <p className="relative flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800">
              <motion.span
                animate={reduce ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="grid h-6 w-6 place-items-center rounded-full bg-[#F97316] text-white shadow"
              >
                <MapPin className="h-3.5 w-3.5" />
              </motion.span>
              Find us on Google Maps
            </p>
            <p className="relative mt-0.5 pl-8 text-[10px] font-medium text-slate-500">Tap for directions to the shop</p>
          </div>

          {/* whatsapp / call dock */}
          <div className={`${zone(on('whatsapp'))} flex gap-2 bg-white p-2`}>
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[12px] font-extrabold text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </span>
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-[12px] font-extrabold text-white">
              <Phone className="h-4 w-4" /> Call now
            </span>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-5 left-8 right-8 h-5 rounded-full bg-slate-900/15 blur-lg" aria-hidden="true" />
    </div>
  );
}

export default function WebsitesIncluded() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % PARTS.length), 3000);
    return () => clearInterval(t);
  }, [reduce, paused]);

  const part = PARTS[active];
  const Icon = part.icon;

  return (
    <section
      id="website-included"
      className="relative scroll-mt-24 overflow-hidden bg-white py-16 text-left sm:py-20"
      aria-label="Everything included in your website"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        className="pointer-events-none absolute -top-4 right-0 select-none text-[120px] font-black leading-none tracking-tight text-blue-50 sm:text-[170px]"
        aria-hidden="true"
      >
        ALL IN
      </span>
      <div className="relative mx-auto max-w-6xl px-6">
        <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest" style={{ color: BLUE }}>
          Everything included
        </span>
        <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Fast. Found on Google. One-tap WhatsApp.
        </h2>
        <p className="mt-3 max-w-xl text-base font-medium text-slate-600">
          Tap any part below. See exactly where it works on your website — nothing is extra, nothing is hidden.
        </p>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-28">
            <PhoneAnatomy activeId={part.id} reduce={reduce} />
            <p className="mt-8 text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Demo preview · your website, part by part
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="tablist" aria-label="Parts included in your website">
              {PARTS.map((p, i) => {
                const PIcon = p.icon;
                const isActive = i === active;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActive(i);
                      setPaused(true);
                    }}
                    className={`flex min-h-[64px] items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                      isActive
                        ? 'bg-[#4285F4] text-white shadow-[0_20px_35px_-18px_rgba(66,133,244,0.8)]'
                        : 'bg-slate-50 text-slate-900 ring-1 ring-slate-200 hover:bg-blue-50 hover:ring-blue-200'
                    }`}
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-[#4285F4] ring-1 ring-slate-200'
                      }`}
                    >
                      <PIcon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-extrabold leading-snug">{p.title}</span>
                      <span className={`block truncate text-xs font-medium ${isActive ? 'text-white/85' : 'text-slate-500'}`}>
                        {p.short}
                      </span>
                    </span>
                    {isActive && <Check className="ml-auto h-5 w-5 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 min-h-[118px] rounded-3xl bg-blue-50/70 p-6 ring-1 ring-blue-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={part.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASING }}
                >
                  <p className="flex items-center gap-2 text-lg font-extrabold text-slate-950">
                    <Icon className="h-5 w-5" style={{ color: BLUE }} aria-hidden="true" />
                    {part.title}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-slate-700">{part.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-sm font-semibold text-slate-600">
              All ten parts are included in every website we build — setup, security, Google, ownership and support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

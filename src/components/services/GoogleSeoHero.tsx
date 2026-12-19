import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  FileBarChart2,
  Gauge,
  Hand,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PhoneCall,
  Search,
  ShieldCheck,
  Star,
  Store,
  TrendingUp,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const ORANGE = '#F97316';

/* ── Business examples: query + result change together ───────────── */
const BUSINESSES = [
  {
    id: 'shop',
    label: 'Shop / Showroom',
    query: 'best electronics shop near me',
    name: 'Your Electronics Shop',
    snippet: 'TVs, fridges, washing machines — prices, offers and directions in one tap.',
    rivals: ['Another electronics shop', 'City home appliances', 'Old listing, no photos'],
  },
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    query: 'best dentist near me',
    name: 'Your Dental Clinic',
    snippet: 'Treatments, timings and appointment booking — clear before the first call.',
    rivals: ['Another dental clinic', 'City smile centre', 'Old listing, no timings'],
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    query: '12th science classes near me',
    name: 'Your Science Classes',
    snippet: 'Batches, fees and results — parents see everything before they visit.',
    rivals: ['Another coaching class', 'City science academy', 'Old listing, no fees'],
  },
] as const;

const STEPS = [
  { label: 'Page 3', sub: 'Nobody sees you', target: 0 },
  { label: 'Page 2', sub: 'Climbing up', target: 0.5 },
  { label: 'Page 1 · #1', sub: 'Seen first', target: 1 },
] as const;

const JOURNEY = [
  { icon: Search, label: 'Customer searches on Google' },
  { icon: TrendingUp, label: 'You appear first' },
  { icon: PhoneCall, label: 'Taps Call or WhatsApp' },
  { icon: Store, label: 'New customer at your door' },
] as const;

/* Competitor card: fades and sinks as your card passes it */
function RivalCard({
  progress,
  top,
  passAt,
  name,
}: {
  progress: MotionValue<number>;
  top: number;
  passAt: number;
  name: string;
}) {
  const opacity = useTransform(progress, [passAt, passAt + 0.18], [1, 0.35]);
  const y = useTransform(progress, [passAt, passAt + 0.18], [0, 14]);
  const scale = useTransform(progress, [passAt, passAt + 0.18], [1, 0.97]);
  return (
    <motion.div
      style={{ top, opacity, y, scale }}
      className="absolute left-0 right-0 rounded-2xl border border-slate-200 bg-white px-4 py-3"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="truncate text-[15px] font-semibold text-slate-500">{name}</p>
        <span className="flex shrink-0 gap-0.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={12} className="fill-slate-200 text-slate-200" />
          ))}
        </span>
      </div>
      <div className="mt-2 space-y-1.5" aria-hidden="true">
        <div className="h-2 w-4/5 rounded-full bg-slate-100" />
        <div className="h-2 w-3/5 rounded-full bg-slate-100" />
      </div>
    </motion.div>
  );
}

export default function GoogleSeoHero() {
  const reduce = useReducedMotion();
  const [biz, setBiz] = useState<(typeof BUSINESSES)[number]>(BUSINESSES[0]);
  const [stage, setStage] = useState(0); // 0 Page 3 · 1 Page 2 · 2 Page 1
  const [slider, setSlider] = useState(0);
  const interacted = useRef(false);
  const hovering = useRef(false);
  const controls = useRef<ReturnType<typeof animate> | null>(null);

  const raw = useMotionValue(0);
  const progress = useSpring(raw, { stiffness: 55, damping: 16, mass: 0.9 });

  /* Your card climbs the results list */
  const cardY = useTransform(progress, [0, 1], [192, 0]);
  const cardScale = useTransform(progress, [0, 1], [0.96, 1.02]);
  const cardShadow = useTransform(
    progress,
    [0, 1],
    ['0 6px 18px rgba(249,115,22,0.10)', '0 24px 48px rgba(249,115,22,0.35)'],
  );
  const badgeScale = useTransform(progress, [0.78, 0.92, 1], [0, 1.25, 1]);
  const actionsOpacity = useTransform(progress, [0.72, 0.9], [0.25, 1]);
  const speedWidth = useTransform(progress, [0, 1], ['18%', '96%']);
  const speedColor = useTransform(progress, [0, 0.6, 1], ['#CBD5E1', '#FDBA74', ORANGE]);
  const journeyFill = useTransform(progress, [0, 1], ['0%', '100%']);
  const toastOpacity = useTransform(progress, [0.8, 0.95], [0, 1]);
  const toastY = useTransform(progress, [0.8, 0.95], [24, 0]);
  const glowOpacity = useTransform(progress, [0, 1], [0.25, 0.8]);

  /* Mouse parallax tilt on the 3D stage */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [7, -3]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-13, -4]), { stiffness: 120, damping: 18 });

  useMotionValueEvent(progress, 'change', (v) => {
    setSlider(Math.round(v * 100));
    setStage(v < 0.28 ? 0 : v < 0.78 ? 1 : 2);
  });

  const goTo = (target: number, slow = false) => {
    controls.current?.stop();
    controls.current = animate(raw, target, {
      duration: slow ? 2.6 : 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
  };

  /* Auto climb loop until the visitor takes over */
  useEffect(() => {
    if (reduce) {
      raw.set(1);
      return;
    }
    const first = setTimeout(() => {
      if (!interacted.current) goTo(1, true);
    }, 700);
    const loop = setInterval(() => {
      if (interacted.current || hovering.current) return;
      goTo(raw.get() > 0.5 ? 0 : 1, true);
    }, 5600);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      controls.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const takeOver = () => {
    interacted.current = true;
    controls.current?.stop();
  };

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want my business to show up first on Google. Please share price and time.',
  )}`;

  return (
    <section
      className="relative overflow-hidden bg-[#FFF6ED] pt-28 pb-14 sm:pt-32"
      aria-label="Google SEO — from Page 3 to the first call"
    >
      {/* dotted grid + orbs + giant word */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'radial-gradient(rgba(249,115,22,0.16) 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-orange-300/40 blur-[120px]"
      />
      <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-indigo-200/50 blur-[100px]" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-0 select-none text-[19vw] font-black leading-none tracking-tighter text-orange-500/[0.07] lg:text-[220px]"
      >
        PAGE 1
      </p>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          to="/seo-ai"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} /> Back to SEO, GEO &amp; AI Hub
        </Link>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* ── Left: words ─────────────────────────────────────── */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] shadow-sm ring-1 ring-orange-200">
              <Search size={14} /> Google SEO · Search
            </span>
            <h1 className="mt-5 text-[42px] font-black leading-[1.04] tracking-tight text-slate-950 sm:text-6xl">
              From Page 3 to the{' '}
              <span className="relative inline-block text-[#EA580C]">
                first call.
                <svg aria-hidden="true" viewBox="0 0 220 12" className="absolute -bottom-2 left-0 w-full">
                  <path d="M3 9 C 60 2, 160 2, 217 8" fill="none" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              Customers search on Google and call the first business they see. We make your
              website fast and clear, so Google puts <strong className="text-slate-900">you</strong> on
              top — above competitors.
            </p>

            {/* business selector */}
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Choose your business type">
              {BUSINESSES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBiz(b)}
                  aria-pressed={biz.id === b.id}
                  className={`min-h-[44px] rounded-full px-5 text-[15px] font-bold transition-all ${
                    biz.id === b.id
                      ? 'bg-[#0A0F1E] text-white shadow-lg'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-orange-300'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {/* honest chips */}
            <ul className="mt-7 flex flex-wrap gap-2.5 text-sm font-bold text-slate-700">
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-orange-100">
                <CalendarClock size={15} className="text-[#EA580C]" /> Takes weeks, not days
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-orange-100">
                <ShieldCheck size={15} className="text-[#EA580C]" /> No fake #1 guarantee
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-orange-100">
                <FileBarChart2 size={15} className="text-[#EA580C]" /> Monthly honest report
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#F97316] px-7 text-base font-extrabold text-white shadow-xl shadow-orange-500/30 transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={19} /> Ask price &amp; time on WhatsApp
              </a>
              <a
                href="#gseo-benefit"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 text-base font-extrabold text-slate-900 ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5"
              >
                See the benefit <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* ── Right: the climb stage ──────────────────────────── */}
          <div
            onMouseEnter={() => (hovering.current = true)}
            onMouseLeave={() => {
              hovering.current = false;
              mx.set(0);
              my.set(0);
            }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
          >
            <div className="relative mx-auto max-w-[520px]" style={{ perspective: 1200 }}>
              {/* stacked layers behind */}
              <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-6 rotate-2 rounded-[28px] bg-indigo-500/25" />
              <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-1 rounded-[28px] bg-orange-400/35" />

              <motion.div
                style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
                className="relative rounded-[28px] bg-white p-5 shadow-2xl shadow-orange-900/15 ring-1 ring-orange-100 sm:p-6"
              >
                {/* browser bar */}
                <div className="flex items-center gap-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <i className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <i className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <i className="h-2.5 w-2.5 rounded-full bg-orange-300" />
                  </span>
                  <span className="truncate rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-500">
                    google.com/search
                  </span>
                  <span
                    className={`ml-auto shrink-0 rounded-full px-3 py-1 text-xs font-extrabold transition-colors duration-500 ${
                      stage === 2 ? 'bg-[#F97316] text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {stage === 0 ? 'Page 3' : stage === 1 ? 'Page 2' : 'Page 1 · #1'}
                  </span>
                </div>

                {/* search bar */}
                <div className="mt-4 flex items-center gap-2.5 rounded-full border-2 border-orange-200 bg-orange-50/60 px-4 py-3">
                  <Search size={18} className="shrink-0 text-[#EA580C]" />
                  <span key={biz.id} className="truncate text-[15px] font-semibold text-slate-800 sm:text-base">
                    {biz.query}
                  </span>
                  <span aria-hidden="true" className="ml-0.5 h-5 w-[2px] shrink-0 animate-pulse bg-[#F97316]" />
                </div>

                {/* results ladder */}
                <div className="relative mt-4 h-[340px]" aria-label="Demo: your business climbing Google results">
                  {biz.rivals.map((name, i) => (
                    <RivalCard
                      key={`${biz.id}-${name}`}
                      progress={progress}
                      top={i * 76}
                      passAt={[0.62, 0.38, 0.14][i]}
                      name={name}
                    />
                  ))}

                  {/* YOUR card */}
                  <motion.div
                    style={{ y: cardY, scale: cardScale, boxShadow: cardShadow }}
                    className="absolute left-0 right-0 top-0 z-10 rounded-2xl border-2 border-[#F97316] bg-white px-4 py-3.5"
                  >
                    <motion.span
                      style={{ scale: badgeScale }}
                      className="absolute -right-2 -top-3 flex items-center gap-1 rounded-full bg-[#F97316] px-2.5 py-1 text-xs font-black text-white shadow-lg shadow-orange-500/40"
                    >
                      <BadgeCheck size={13} /> #1
                    </motion.span>
                    <div className="flex items-center justify-between gap-3">
                      <p key={biz.id} className="truncate text-base font-extrabold text-slate-950 sm:text-lg">
                        {biz.name}
                      </p>
                      <span className="flex shrink-0 gap-0.5" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star key={i} size={13} className="fill-[#F97316] text-[#F97316]" />
                        ))}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm leading-snug text-slate-600">{biz.snippet}</p>
                    <motion.div style={{ opacity: actionsOpacity }} className="mt-3 flex gap-2">
                      <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F97316] py-2 text-sm font-extrabold text-white">
                        <Phone size={14} /> Call
                      </span>
                      <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0A0F1E] py-2 text-sm font-extrabold text-white">
                        <MessageCircle size={14} /> WhatsApp
                      </span>
                      <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-orange-50 py-2 text-sm font-extrabold text-[#EA580C] ring-1 ring-orange-200">
                        <Navigation size={14} /> Directions
                      </span>
                    </motion.div>
                  </motion.div>
                  {/* enquiry toast fills the stage once you reach #1 */}
                  <motion.div
                    style={{ opacity: toastOpacity, y: toastY }}
                    className="absolute bottom-0 left-0 right-0 flex items-center gap-3 rounded-2xl bg-[#0A0F1E] px-4 py-3 text-white shadow-xl"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F97316]">
                      <MessageCircle size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-extrabold">New enquiry on WhatsApp</span>
                      <span className="block truncate text-sm text-slate-300">"Price and timing please" — from a Google search</span>
                    </span>
                    <span className="ml-auto shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-orange-300">Just now</span>
                  </motion.div>
                </div>

                {/* speed */}
                <div className="mt-2 flex items-center gap-3">
                  <Gauge size={18} className="shrink-0 text-[#EA580C]" />
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <motion.div style={{ width: speedWidth, backgroundColor: speedColor }} className="h-full rounded-full" />
                  </div>
                  <span className="shrink-0 text-sm font-bold text-slate-600">
                    {stage === 2 ? 'Fast on every phone' : stage === 1 ? 'Getting faster…' : 'Slow page, left behind'}
                  </span>
                </div>
                <p className="mt-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Demo preview
                </p>
              </motion.div>

              {/* floating chips */}
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 left-8 hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-extrabold text-slate-800 shadow-xl ring-1 ring-orange-100 sm:inline-flex"
              >
                <MapPin size={15} className="text-[#EA580C]" /> Near you
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-7 top-[44%] hidden items-center gap-1.5 rounded-full bg-[#0A0F1E] px-3.5 py-2 text-sm font-extrabold text-white shadow-xl sm:inline-flex"
              >
                <PhoneCall size={15} className="text-orange-400" /> First call is yours
              </motion.span>
            </div>

            {/* climb controls */}
            <div className="mx-auto mt-7 max-w-[520px]">
              <div className="flex items-center gap-3">
                <Hand size={18} className="shrink-0 text-[#EA580C]" aria-hidden="true" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={slider}
                  aria-label="Drag the climb from Page 3 to Page 1"
                  onChange={(e) => {
                    takeOver();
                    raw.set(Number(e.target.value) / 100);
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                    e.preventDefault();
                    takeOver();
                    const next = Math.min(1, Math.max(0, raw.get() + (e.key === 'ArrowRight' ? 0.08 : -0.08)));
                    raw.set(next);
                  }}
                  className="h-2.5 w-full cursor-grab appearance-none rounded-full bg-orange-200 accent-[#F97316] active:cursor-grabbing [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#F97316] [&::-webkit-slider-thumb]:shadow-lg"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {STEPS.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      interacted.current = true;
                      goTo(s.target);
                    }}
                    aria-pressed={stage === i}
                    className={`min-h-[48px] rounded-2xl px-2 py-2 text-center transition-all ${
                      stage === i
                        ? 'bg-[#F97316] text-white shadow-lg shadow-orange-500/30'
                        : 'bg-white text-slate-600 ring-1 ring-orange-100 hover:ring-orange-300'
                    }`}
                  >
                    <span className="block text-sm font-extrabold leading-tight">{s.label}</span>
                    <span className={`block text-[11px] font-semibold ${stage === i ? 'text-orange-100' : 'text-slate-400'}`}>
                      {s.sub}
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-center text-xs font-semibold text-slate-400">
                Drag the climb — watch competitors fall behind
              </p>
            </div>
          </div>
        </div>

        {/* ── Benefit strip ─────────────────────────────────────── */}
        <div id="gseo-benefit" className="mt-14 scroll-mt-28 rounded-[28px] bg-white p-6 shadow-xl shadow-orange-900/5 ring-1 ring-orange-100 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C]">
                What happens next · The benefit
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                More calls. More people at your door.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-slate-600">
              Seen first means chosen first — the call, the WhatsApp and the visit come to you,
              not to the competitor below.
            </p>
          </div>

          <div className="relative mt-8">
            <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-1 rounded-full bg-orange-100 sm:block" />
            <motion.div
              aria-hidden="true"
              style={{ width: journeyFill }}
              className="absolute left-0 top-6 hidden h-1 rounded-full bg-[#F97316] sm:block"
            />
            <ol className="relative grid grid-cols-2 gap-5 sm:grid-cols-4">
              {JOURNEY.map((j, i) => {
                const lit = slider >= [0, 45, 75, 95][i];
                return (
                  <li key={j.label} className="flex flex-col items-start gap-2.5">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md transition-all duration-500 ${
                        lit ? 'scale-110 bg-[#F97316] text-white shadow-orange-500/40' : 'bg-orange-50 text-[#EA580C] ring-1 ring-orange-100'
                      }`}
                    >
                      <j.icon size={21} />
                    </span>
                    <span className={`text-[15px] font-bold leading-snug ${lit ? 'text-slate-950' : 'text-slate-500'}`}>
                      {j.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

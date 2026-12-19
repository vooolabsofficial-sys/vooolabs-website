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
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  EyeOff,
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
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const INDIGO = '#5B5BD6';

/* ── Business examples: search + profile change together ─────────── */
const BUSINESSES = [
  {
    id: 'shop',
    label: 'Shop / Showroom',
    query: 'electronics shop near me',
    name: 'Your Electronics Shop',
    detail: 'TVs, fridges, washing machines',
    review: 'Good price, home delivery on time.',
  },
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    query: 'dentist near me',
    name: 'Your Dental Clinic',
    detail: 'Treatments, timings, appointments',
    review: 'Clean clinic, doctor explained everything.',
  },
  {
    id: 'service',
    label: 'Service / Repair',
    query: 'AC repair near me',
    name: 'Your AC Service',
    detail: 'Same-day visit, clear charges',
    review: 'Came on time, work done properly.',
  },
] as const;

const STEPS = [
  { label: 'Searches “near me”', target: 0 },
  { label: 'Route to you', target: 0.55 },
  { label: 'Calls you', target: 1 },
] as const;

const JOURNEY = [
  { icon: Search, label: 'Customer searches “near me”' },
  { icon: MapPin, label: 'Your pin comes first' },
  { icon: PhoneCall, label: 'Taps Call or Directions' },
  { icon: Store, label: 'New customer reaches you' },
] as const;

export default function GoogleMapsHero() {
  const reduce = useReducedMotion();
  const [biz, setBiz] = useState<(typeof BUSINESSES)[number]>(BUSINESSES[0]);
  const [serviceArea, setServiceArea] = useState(false);
  const [stage, setStage] = useState(0);
  const [slider, setSlider] = useState(0);
  const interacted = useRef(false);
  const hovering = useRef(false);
  const controls = useRef<ReturnType<typeof animate> | null>(null);

  const raw = useMotionValue(0);
  const progress = useSpring(raw, { stiffness: 55, damping: 16, mass: 0.9 });

  /* Route draws, customer dot travels, pin pops, profile rises */
  const routeLength = useTransform(progress, [0.08, 0.75], [0, 1]);
  const dotX = useTransform(progress, [0.08, 0.38, 0.75], ['13%', '42%', '84%']);
  const dotY = useTransform(progress, [0.08, 0.38, 0.75], ['76%', '53%', '24%']);
  const dotLabelOpacity = useTransform(progress, [0.45, 0.65], [1, 0]);
  const pinScale = useTransform(progress, [0.62, 0.8, 0.92], [0, 1.3, 1]);
  const pinY = useTransform(progress, [0.62, 0.92], [-34, 0]);
  const ringScale = useTransform(progress, [0.75, 1], [0.4, 1.6]);
  const ringOpacity = useTransform(progress, [0.75, 1], [0.55, 0]);
  const cardY = useTransform(progress, [0.55, 0.9], [46, 0]);
  const cardOpacity = useTransform(progress, [0.55, 0.85], [0.25, 1]);
  const actionsOpacity = useTransform(progress, [0.78, 0.95], [0.3, 1]);
  const toastOpacity = useTransform(progress, [0.85, 1], [0, 1]);
  const toastY = useTransform(progress, [0.85, 1], [22, 0]);
  const journeyFill = useTransform(progress, [0, 1], ['0%', '100%']);
  const glowOpacity = useTransform(progress, [0, 1], [0.3, 0.85]);

  /* Mouse parallax tilt on the 3D map stage */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [8, -2]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, -4]), { stiffness: 120, damping: 18 });

  useMotionValueEvent(progress, 'change', (v) => {
    setSlider(Math.round(v * 100));
    setStage(v < 0.3 ? 0 : v < 0.82 ? 1 : 2);
  });

  const goTo = (target: number, slow = false) => {
    controls.current?.stop();
    controls.current = animate(raw, target, {
      duration: slow ? 2.8 : 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
  };

  /* Auto journey loop until the visitor takes over */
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
    }, 6000);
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
    'Hello VOOO LABS, I want nearby customers to find my business on Google Maps. Please share price and time.',
  )}`;

  return (
    <section
      className="relative overflow-hidden bg-[#F0F0FD] pt-28 pb-14 sm:pt-32"
      aria-label="Google Maps — nearby customers find you first"
    >
      {/* dotted grid + orbs + giant word */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'radial-gradient(rgba(91,91,214,0.16) 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-indigo-300/40 blur-[120px]"
      />
      <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-200/50 blur-[100px]" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-0 select-none text-[19vw] font-black leading-none tracking-tighter text-indigo-500/[0.07] lg:text-[220px]"
      >
        NEAR YOU
      </p>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          to="/seo-ai"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} /> Back to SEO, GEO &amp; AI
        </Link>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
          {/* ── Left: words ─────────────────────────────────────── */}
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-bold text-white shadow-lg"
              style={{ background: INDIGO, boxShadow: '0 10px 24px rgba(91,91,214,0.35)' }}
            >
              <MapPin size={15} /> Google Maps
            </span>
            <h1 className="mt-5 text-[42px] font-black leading-[1.04] tracking-tight text-slate-950 sm:text-6xl">
              Nearby customers{' '}
              <span style={{ color: INDIGO }}>find you first.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              When someone nearby searches on Google Maps, your pin, your reviews
              and your call button should come first — not your competitor&apos;s.
            </p>

            {/* Shop or service-area: the address choice, made clear */}
            <div className="mt-7">
              <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
                How do customers reach you?
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5" role="group" aria-label="Business type">
                <button
                  type="button"
                  onClick={() => setServiceArea(false)}
                  aria-pressed={!serviceArea}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2.5 text-[15px] font-bold transition-all ${
                    !serviceArea
                      ? 'border-transparent text-white shadow-lg'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-300'
                  }`}
                  style={!serviceArea ? { background: INDIGO, boxShadow: '0 10px 24px rgba(91,91,214,0.35)' } : undefined}
                >
                  <Store size={17} /> I have a shop
                </button>
                <button
                  type="button"
                  onClick={() => setServiceArea(true)}
                  aria-pressed={serviceArea}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2.5 text-[15px] font-bold transition-all ${
                    serviceArea
                      ? 'border-transparent text-white shadow-lg'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-300'
                  }`}
                  style={serviceArea ? { background: INDIGO, boxShadow: '0 10px 24px rgba(91,91,214,0.35)' } : undefined}
                >
                  <EyeOff size={17} /> I go to customers
                </button>
              </div>
              <p className="mt-3 max-w-xl text-[15px] font-medium leading-relaxed text-slate-600" aria-live="polite">
                {serviceArea ? (
                  <>
                    <strong className="text-slate-900">No shop? No problem.</strong> We set you up as a
                    service-area business — customers see the areas you serve,{' '}
                    <strong className="text-slate-900">your home address stays hidden.</strong>
                  </>
                ) : (
                  <>
                    <strong className="text-slate-900">Customers come to you.</strong> Your pin, timings,
                    photos and directions show on Maps, so nearby people walk straight in.
                  </>
                )}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {BUSINESSES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBiz(b)}
                  aria-pressed={biz.id === b.id}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${
                    biz.id === b.id
                      ? 'bg-slate-950 text-white shadow-lg'
                      : 'bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 hover:text-slate-950'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white shadow-xl transition-transform hover:-translate-y-0.5"
                style={{ background: INDIGO, boxShadow: '0 16px 32px rgba(91,91,214,0.4)' }}
              >
                Ask price &amp; time on WhatsApp <ArrowRight size={18} />
              </a>
              <a
                href="#maps-benefit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-bold text-slate-900 shadow-lg ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5"
              >
                See the benefit
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold text-slate-700">
              <li className="inline-flex items-center gap-1.5">
                <CalendarClock size={17} style={{ color: INDIGO }} /> Setup in days, not months
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck size={17} style={{ color: INDIGO }} /> Only genuine reviews
              </li>
              <li className="inline-flex items-center gap-1.5">
                <BadgeCheck size={17} style={{ color: INDIGO }} /> Profile stays in your name
              </li>
            </ul>
          </div>

          {/* ── Right: living map stage ─────────────────────────── */}
          <div
            onMouseEnter={() => {
              hovering.current = true;
            }}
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
            style={{ perspective: 1200 }}
          >
            <motion.div
              style={{ rotateX: reduce ? 0 : tiltX, rotateY: reduce ? 0 : tiltY, transformStyle: 'preserve-3d' }}
              className="relative mx-auto max-w-[560px]"
            >
              {/* layered depth behind the map */}
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rounded-[28px] bg-indigo-500/25" />
              <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2.5 rounded-[28px] bg-orange-400/25" />

              <div className="relative overflow-hidden rounded-[28px] bg-[#E9EEF6] pb-4 shadow-2xl ring-1 ring-indigo-100">
                <div className="relative h-[320px] sm:h-[350px]">
                {/* search bar */}
                <div className="absolute left-4 right-4 top-4 z-20 flex items-center gap-2.5 rounded-full bg-white px-4 py-3 shadow-lg">
                  <Search size={18} className="shrink-0" style={{ color: INDIGO }} />
                  <span className="truncate text-[15px] font-semibold text-slate-800">{biz.query}</span>
                  <span className="ml-auto shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide" style={{ color: INDIGO }}>
                    Demo preview
                  </span>
                </div>

                {/* the map itself */}
                <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 block h-full w-full" role="img" aria-label="Demo map showing the route from a nearby customer to your business">
                  {/* blocks */}
                  <rect x="0" y="0" width="400" height="330" fill="#E9EEF6" />
                  <rect x="18" y="70" width="96" height="64" rx="10" fill="#DCE6D8" />
                  <rect x="250" y="180" width="132" height="86" rx="12" fill="#DCE6D8" />
                  <rect x="150" y="250" width="88" height="62" rx="10" fill="#E3E0F7" />
                  <path d="M0 300 C90 270 130 320 220 300 C300 282 340 310 400 292 L400 330 L0 330 Z" fill="#C9DDF2" />
                  {/* roads */}
                  <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
                    <path d="M-10 150 H410" strokeWidth="20" />
                    <path d="M-10 235 H410" strokeWidth="14" />
                    <path d="M120 -10 V340" strokeWidth="16" />
                    <path d="M235 -10 V340" strokeWidth="12" />
                    <path d="M-10 60 C120 90 260 40 410 80" strokeWidth="12" />
                    <path d="M330 -10 C310 110 350 220 325 340" strokeWidth="12" />
                  </g>
                  <g stroke="#CBD5E1" strokeWidth="2" strokeDasharray="8 8" fill="none">
                    <path d="M-10 150 H410" />
                    <path d="M120 -10 V340" />
                  </g>
                  {/* competitor pins, faded */}
                  <g opacity="0.45" fill="#94A3B8">
                    <circle cx="150" cy="118" r="7" />
                    <circle cx="268" cy="215" r="7" />
                    <circle cx="88" cy="205" r="7" />
                  </g>
                  {/* service-area circle (address hidden mode) */}
                  {serviceArea && (
                    <g>
                      <circle cx="344" cy="80" r="62" fill="rgba(91,91,214,0.14)" stroke={INDIGO} strokeWidth="2" strokeDasharray="6 6" />
                      <text x="318" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill={INDIGO}>
                        Areas you serve
                      </text>
                    </g>
                  )}
                  {/* route */}
                  <motion.path
                    d="M52 252 C120 240 140 190 168 176 C230 150 285 115 344 80"
                    fill="none"
                    stroke={INDIGO}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="1 12"
                    style={{ pathLength: routeLength }}
                  />
                  <motion.path
                    d="M52 252 C120 240 140 190 168 176 C230 150 285 115 344 80"
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{ pathLength: routeLength }}
                  />
                </svg>

                {/* customer dot */}
                <motion.div
                  aria-hidden="true"
                  style={{ left: dotX, top: dotY }}
                  className="absolute z-10 -ml-[11px] -mt-[11px]"
                >
                  <span className="block h-[22px] w-[22px] rounded-full border-4 border-white bg-orange-500 shadow-lg" />
                  <motion.span
                    style={{ opacity: dotLabelOpacity }}
                    className="absolute left-4 top-3 whitespace-nowrap rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-white shadow-lg"
                  >
                    Nearby customer
                  </motion.span>
                </motion.div>

                {/* your pin */}
                <motion.div
                  aria-hidden="true"
                  style={{ scale: pinScale, y: pinY }}
                  className="absolute right-[52px] top-[52px] z-10"
                >
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl ring-4 ring-white"
                    style={{ background: INDIGO, boxShadow: '0 18px 36px rgba(91,91,214,0.5)' }}
                  >
                    <MapPin size={28} />
                  </span>
                </motion.div>
                <motion.span
                  aria-hidden="true"
                  style={{ scale: ringScale, opacity: ringOpacity }}
                  className="absolute right-[52px] top-[52px] z-0 h-14 w-14 rounded-full border-4 border-indigo-400"
                />

                {/* floating chips */}
                <span className="absolute left-4 top-[76px] z-10 rounded-full bg-white px-3 py-1.5 text-xs font-black shadow-lg" style={{ color: INDIGO }}>
                  Seen first
                </span>
                <span className="absolute right-4 top-[132px] z-10 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-black text-slate-800 shadow-lg">
                  <Star size={13} className="fill-orange-400 text-orange-400" /> Genuine reviews
                </span>

                {/* enquiry toast */}
                <motion.div
                  style={{ opacity: toastOpacity, y: toastY }}
                  className="absolute bottom-[72px] left-4 z-20 flex max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-2xl"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500">
                    <PhoneCall size={17} />
                  </span>
                  <span className="text-sm font-bold leading-tight">
                    New call from Maps
                    <span className="block text-xs font-medium text-slate-300">Nearby customer found you first</span>
                  </span>
                </motion.div>
                </div>

                {/* profile card */}
                <motion.div
                  style={{ y: cardY, opacity: cardOpacity }}
                  className="relative z-20 mx-4 -mt-14 rounded-3xl bg-white p-4 shadow-2xl sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-lg font-black text-slate-950">{biz.name}</p>
                      <p className="truncate text-sm font-medium text-slate-500">{biz.detail}</p>
                    </div>
                    <span
                      className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white"
                      style={{ background: serviceArea ? '#F97316' : INDIGO }}
                    >
                      {serviceArea ? <EyeOff size={12} /> : <MapPin size={12} />}
                      {serviceArea ? 'Address hidden' : 'Pin on Maps'}
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-600">
                    <span className="flex gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} size={14} className="fill-orange-400 text-orange-400" />
                      ))}
                    </span>
                    <span className="truncate">“{biz.review}”</span>
                  </p>
                  <p className="mt-1.5 text-sm font-semibold" style={{ color: INDIGO }}>
                    {serviceArea ? 'Serves Maharashtra · comes to you' : 'Open now · directions in one tap'}
                  </p>
                  <motion.div style={{ opacity: actionsOpacity }} className="mt-3.5 grid grid-cols-3 gap-2">
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-bold text-white" style={{ background: INDIGO }}>
                      <Phone size={15} /> Call
                    </span>
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-950 py-2.5 text-sm font-bold text-white">
                      <Navigation size={15} /> {serviceArea ? 'Book visit' : 'Directions'}
                    </span>
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-600 py-2.5 text-sm font-bold text-white">
                      <MessageCircle size={15} /> WhatsApp
                    </span>
                  </motion.div>
                </motion.div>

              </div>
            </motion.div>

            {/* drag control */}
            <div className="mx-auto mt-7 max-w-[560px] rounded-3xl bg-white/80 p-4 shadow-lg ring-1 ring-indigo-100 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-black text-slate-800">
                  <Hand size={16} style={{ color: INDIGO }} /> Drag the journey
                </span>
                <span className="text-sm font-bold" style={{ color: INDIGO }} aria-live="polite">
                  {STEPS[stage].label}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={slider}
                aria-label="Drag to see the customer journey on Google Maps"
                onPointerDown={takeOver}
                onChange={(e) => {
                  takeOver();
                  raw.set(Number(e.target.value) / 100);
                }}
                className="mt-3 w-full accent-[#5B5BD6]"
              />
              <div className="mt-2 grid grid-cols-3 gap-2">
                {STEPS.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      takeOver();
                      goTo(s.target);
                    }}
                    aria-pressed={stage === i}
                    className={`rounded-full px-2 py-2 text-[13px] font-bold transition-all ${
                      stage === i ? 'text-white shadow-md' : 'bg-indigo-50 text-slate-600 hover:text-slate-950'
                    }`}
                    style={stage === i ? { background: INDIGO } : undefined}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Benefit journey ───────────────────────────────────── */}
        <div id="maps-benefit" className="mt-14 scroll-mt-28 rounded-[28px] bg-white p-6 shadow-xl ring-1 ring-indigo-100 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-widest" style={{ color: INDIGO }}>
                What happens next · The benefit
              </p>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Nearby customers. Straight to you.
              </h2>
            </div>
            <p className="max-w-md text-[15px] font-medium leading-relaxed text-slate-600">
              {serviceArea
                ? 'You serve the area, customers see that clearly — and your home address never shows.'
                : 'Your pin, reviews and call button do the talking before a competitor gets a chance.'}
            </p>
          </div>

          <div className="relative mt-8">
            <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-1.5 rounded-full bg-indigo-100 sm:block" />
            <motion.div
              aria-hidden="true"
              style={{ width: journeyFill, background: INDIGO }}
              className="absolute left-0 top-6 hidden h-1.5 rounded-full sm:block"
            />
            <ol className="relative grid grid-cols-2 gap-5 sm:grid-cols-4">
              {JOURNEY.map((step, i) => {
                const Icon = step.icon;
                const lit = stage >= i - 1 && slider >= i * 30;
                return (
                  <li key={step.label} className="flex flex-col items-start gap-2.5">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-500"
                      style={{
                        background: lit ? INDIGO : '#C7C7F2',
                        transform: lit && i === 3 ? 'scale(1.12)' : 'scale(1)',
                        boxShadow: lit ? '0 12px 24px rgba(91,91,214,0.4)' : 'none',
                      }}
                    >
                      <Icon size={21} />
                    </span>
                    <span className={`text-[15px] font-bold leading-snug ${lit ? 'text-slate-950' : 'text-slate-400'}`}>
                      {step.label}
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

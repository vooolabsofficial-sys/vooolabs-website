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
  Hand,
  MessageCircle,
  MousePointerClick,
  Pause,
  PhoneCall,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const NAVY = '#0A0F1E';
const ORANGE = '#F97316';

/* ── Business examples: search, ad, page and enquiry change together ── */
const BUSINESSES = [
  {
    id: 'shop',
    label: 'Shop / Showroom',
    query: 'best electronics shop near me',
    adTitle: 'Your Electronics Shop — TVs, Fridges, ACs',
    adLine: 'Clear prices. Home delivery. Call or WhatsApp now.',
    pageTitle: 'TVs & Fridges',
    pageLine: 'Prices, offers and delivery — on one fast page.',
    enquiry: 'Hi, I want a price for a 43-inch TV.',
  },
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    query: 'dentist near me appointment',
    adTitle: 'Your Dental Clinic — Book an Appointment',
    adLine: 'Experienced doctor. Clear charges. Same-day slots.',
    pageTitle: 'Book a Visit',
    pageLine: 'Treatments, timings and fees — no confusion.',
    enquiry: 'Hi, I want an appointment tomorrow.',
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    query: 'maths classes near me admission',
    adTitle: 'Your Classes — Admissions Open',
    adLine: 'Small batches. Free demo class. Talk to us today.',
    pageTitle: 'Admissions Open',
    pageLine: 'Batches, fees and demo class — in one tap.',
    enquiry: 'Hi, I want details of the demo class.',
  },
] as const;

/* Budget is set by the owner — these are examples, never a promise */
const BUDGETS = [
  { amount: 300, label: 'Small test', note: 'Start small, learn what works.', reach: 0.35 },
  { amount: 500, label: 'Steady', note: 'A steady flow of ready customers.', reach: 0.65 },
  { amount: 1000, label: 'Push harder', note: 'More reach when you want more calls.', reach: 1 },
] as const;

const STEPS = [
  { label: 'Ad shows first', target: 0 },
  { label: 'Fast page opens', target: 0.55 },
  { label: 'Customer messages', target: 1 },
] as const;

const JOURNEY = [
  { icon: Search, label: 'Customer searches on Google' },
  { icon: Sparkles, label: 'Your ad shows on top' },
  { icon: Zap, label: 'Fast page opens in one tap' },
  { icon: PhoneCall, label: 'Call or WhatsApp comes to you' },
] as const;

export default function GoogleAdsHero() {
  const reduce = useReducedMotion();
  const [biz, setBiz] = useState<(typeof BUSINESSES)[number]>(BUSINESSES[0]);
  const [budget, setBudget] = useState<(typeof BUDGETS)[number]>(BUDGETS[1]);
  const [paused, setPaused] = useState(false);
  const [stage, setStage] = useState(0);
  const [slider, setSlider] = useState(0);
  const interacted = useRef(false);
  const hovering = useRef(false);
  const pausedRef = useRef(false);
  const controls = useRef<ReturnType<typeof animate> | null>(null);

  const raw = useMotionValue(0);
  const progress = useSpring(raw, { stiffness: 55, damping: 16, mass: 0.9 });

  /* Ad card lifts, fast page slides over, WhatsApp enquiry pops */
  const adY = useTransform(progress, [0, 0.4], [0, -14]);
  const adScale = useTransform(progress, [0, 0.35, 0.55], [1, 1.03, 0.97]);
  const pageX = useTransform(progress, [0.3, 0.62], ['108%', '0%']);
  const pageRotate = useTransform(progress, [0.3, 0.62], [5, 0]);
  const speedFill = useTransform(progress, [0.35, 0.7], ['8%', '100%']);
  const toastOpacity = useTransform(progress, [0.78, 0.95], [0, 1]);
  const toastY = useTransform(progress, [0.78, 0.95], [26, 0]);
  const clickScale = useTransform(progress, [0.28, 0.4, 0.52], [0, 1.25, 1]);
  const journeyFill = useTransform(progress, [0, 1], ['0%', '100%']);
  const glowOpacity = useTransform(progress, [0, 1], [0.35, 0.9]);

  /* Mouse parallax tilt on the 3D stage */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [8, -2]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, -4]), { stiffness: 120, damping: 18 });

  useMotionValueEvent(progress, 'change', (v) => {
    setSlider(Math.round(v * 100));
    setStage(v < 0.3 ? 0 : v < 0.8 ? 1 : 2);
  });

  const goTo = (target: number, slow = false) => {
    controls.current?.stop();
    controls.current = animate(raw, target, {
      duration: slow ? 2.8 : 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
  };

  /* Auto journey loop until the visitor takes over or pauses the ad */
  useEffect(() => {
    if (reduce) {
      raw.set(1);
      return;
    }
    const first = setTimeout(() => {
      if (!interacted.current && !pausedRef.current) goTo(1, true);
    }, 700);
    const loop = setInterval(() => {
      if (interacted.current || hovering.current || pausedRef.current) return;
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

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    pausedRef.current = next;
    if (next) {
      controls.current?.stop();
      interacted.current = true;
    } else {
      interacted.current = false;
      goTo(1, true);
    }
  };

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want Google Ads that bring ads showing from day one, with the budget in my control. Please share price and time.',
  )}`;

  return (
    <section
      className="relative overflow-hidden bg-[#FFF6EE] pt-28 pb-14 sm:pt-32"
      aria-label="Google Ads — ads showing from day one, budget in your hands"
    >
      {/* dotted grid + orbs + giant word */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'radial-gradient(rgba(249,115,22,0.18) 1.2px, transparent 1.2px)',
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
        className="pointer-events-none absolute -top-4 right-0 select-none text-[19vw] font-black leading-none tracking-tighter text-orange-500/[0.08] lg:text-[220px]"
      >
        DAY ONE
      </p>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          to="/seo-ai"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} /> Back to SEO, GEO &amp; AI
        </Link>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
          {/* ── Left: words + budget control ─────────────────────── */}
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-bold text-white shadow-lg"
              style={{ background: NAVY, boxShadow: '0 10px 24px rgba(10,15,30,0.35)' }}
            >
              <Sparkles size={15} style={{ color: ORANGE }} /> Google Ads
            </span>
            <h1 className="mt-5 text-[42px] font-black leading-[1.04] tracking-tight text-slate-950 sm:text-6xl">
              Ads can show from day one.{' '}
              <span style={{ color: ORANGE }}>Budget in your hands.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              Your ad shows on top of Google, opens a fast page made for that
              search, and the customer calls or messages you on WhatsApp.
              You set the daily budget — and you can pause any time.
            </p>

            {/* Budget slider: the owner decides the spend */}
            <div className="mt-7 max-w-xl rounded-3xl bg-white p-5 shadow-xl ring-1 ring-orange-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-black uppercase tracking-wide text-slate-500">
                  <Wallet size={16} style={{ color: ORANGE }} /> Your daily budget
                </span>
                <span className="text-2xl font-black tracking-tight text-slate-950" aria-live="polite">
                  ₹{budget.amount}
                  <span className="text-sm font-bold text-slate-500"> / day</span>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={BUDGETS.indexOf(budget)}
                aria-label="Choose an example daily ad budget"
                onChange={(e) => setBudget(BUDGETS[Number(e.target.value)])}
                className="mt-3 w-full accent-[#F97316]"
              />
              <div className="mt-1 flex justify-between text-[13px] font-bold text-slate-500">
                {BUDGETS.map((b) => (
                  <span key={b.amount} className={b.amount === budget.amount ? 'text-slate-950' : undefined}>
                    ₹{b.amount} · {b.label}
                  </span>
                ))}
              </div>
              <div aria-hidden="true" className="mt-3.5 h-2.5 overflow-hidden rounded-full bg-orange-100">
                <motion.div
                  animate={{ width: `${budget.reach * 100}%` }}
                  transition={{ type: 'spring', stiffness: 90, damping: 20 }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${NAVY}, ${ORANGE})` }}
                />
              </div>
              <p className="mt-2.5 text-[15px] font-medium text-slate-600" aria-live="polite">
                <strong className="text-slate-900">{budget.label}.</strong> {budget.note}{' '}
                <span className="text-slate-500">Example only — you decide the amount.</span>
              </p>
              <button
                type="button"
                onClick={togglePause}
                aria-pressed={paused}
                className={`mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 ${
                  paused ? 'bg-emerald-600' : ''
                }`}
                style={paused ? undefined : { background: NAVY, boxShadow: '0 12px 24px rgba(10,15,30,0.35)' }}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
                {paused ? 'Start the ad again' : 'Pause the ad'}
              </button>
              <span className="ml-3 text-sm font-semibold text-slate-500" aria-live="polite">
                {paused ? 'Paused — spend stops fully.' : 'Running — pause any time.'}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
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

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white shadow-xl transition-transform hover:-translate-y-0.5"
                style={{ background: ORANGE, boxShadow: '0 16px 32px rgba(249,115,22,0.4)' }}
              >
                Ask price &amp; time on WhatsApp <ArrowRight size={18} />
              </a>
              <a
                href="#ads-benefit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-bold text-slate-900 shadow-lg ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5"
              >
                See the benefit
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold text-slate-700">
              <li className="inline-flex items-center gap-1.5">
                <CalendarClock size={17} style={{ color: ORANGE }} /> Can show from day one
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck size={17} style={{ color: ORANGE }} /> Honest spend, no fake promise
              </li>
              <li className="inline-flex items-center gap-1.5">
                <BadgeCheck size={17} style={{ color: ORANGE }} /> Ad account in your name
              </li>
            </ul>
          </div>

          {/* ── Right: ad → fast page → WhatsApp stage ───────────── */}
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
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rounded-[28px] bg-orange-500/25" />
              <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2.5 rounded-[28px] bg-indigo-500/20" />

              <div className="relative overflow-hidden rounded-[28px] bg-white pb-5 shadow-2xl ring-1 ring-orange-100">
                {/* search bar */}
                <div className="relative z-20 mx-4 mt-4 flex items-center gap-2.5 rounded-full bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100">
                  <Search size={18} className="shrink-0" style={{ color: ORANGE }} />
                  <span className="truncate text-[15px] font-semibold text-slate-800">{biz.query}</span>
                  <span className="ml-auto shrink-0 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide" style={{ color: ORANGE }}>
                    Demo preview
                  </span>
                </div>

                <div className="relative mx-4 mt-4 h-[330px] sm:h-[350px]">
                  {/* competitor results behind */}
                  <div aria-hidden="true" className="absolute inset-x-0 top-[196px] space-y-2.5 opacity-45">
                    {[0, 1].map((i) => (
                      <div key={i} className="rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-100">
                        <div className="h-2.5 w-2/5 rounded-full bg-slate-300" />
                        <div className="mt-2 h-2.5 w-4/5 rounded-full bg-slate-200" />
                        <div className="mt-2 h-2.5 w-3/5 rounded-full bg-slate-200" />
                      </div>
                    ))}
                  </div>

                  {/* your ad, on top */}
                  <motion.div
                    style={{ y: adY, scale: adScale }}
                    className={`absolute inset-x-0 top-0 z-10 rounded-3xl p-5 text-white shadow-2xl transition-[filter] duration-500 ${
                      paused ? 'grayscale' : ''
                    }`}
                    aria-label="Demo Google ad for your business"
                  >
                    <div
                      className="absolute inset-0 rounded-3xl"
                      style={{ background: `linear-gradient(135deg, ${NAVY} 55%, #3B2A5E)` }}
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-md px-2 py-0.5 text-[11px] font-black uppercase tracking-widest text-white"
                          style={{ background: ORANGE }}
                        >
                          Sponsored
                        </span>
                        <span className="text-[13px] font-semibold text-slate-300">yourbusiness.in</span>
                        <span
                          className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white"
                          style={{ background: paused ? '#64748B' : '#059669' }}
                          aria-live="polite"
                        >
                          {paused ? <Pause size={11} /> : <Play size={11} />}
                          {paused ? 'Paused' : 'Live'}
                        </span>
                      </div>
                      <p className="mt-3 text-xl font-black leading-snug sm:text-[22px]">{biz.adTitle}</p>
                      <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-slate-300">{biz.adLine}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white" style={{ background: ORANGE }}>
                          <PhoneCall size={15} /> Call now
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white">
                          <MessageCircle size={15} /> WhatsApp
                        </span>
                      </div>
                    </div>
                    {/* click pulse */}
                    <motion.span
                      aria-hidden="true"
                      style={{ scale: clickScale }}
                      className="absolute -bottom-4 right-8 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-xl ring-1 ring-orange-100"
                    >
                      <MousePointerClick size={20} style={{ color: ORANGE }} />
                    </motion.span>
                  </motion.div>

                  {/* fast landing page slides over */}
                  <motion.div
                    style={{ x: pageX, rotate: pageRotate }}
                    className="absolute inset-x-3 top-[92px] z-20 rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-orange-100 sm:inset-x-8"
                    aria-label="Demo fast landing page"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-lg font-black text-slate-950">{biz.pageTitle}</p>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide" style={{ color: ORANGE }}>
                        <Zap size={12} /> Fast page
                      </span>
                    </div>
                    <p className="mt-1 text-[15px] font-medium leading-relaxed text-slate-600">{biz.pageLine}</p>
                    <div aria-hidden="true" className="mt-3.5 h-2 overflow-hidden rounded-full bg-orange-100">
                      <motion.div style={{ width: speedFill, background: ORANGE }} className="h-full rounded-full" />
                    </div>
                    <p className="mt-1.5 text-[13px] font-bold text-slate-500">Opens fast on every phone — no waiting, no confusion.</p>
                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-bold text-white" style={{ background: NAVY }}>
                        <PhoneCall size={15} /> Call
                      </span>
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-600 py-2.5 text-sm font-bold text-white">
                        <MessageCircle size={15} /> WhatsApp
                      </span>
                    </div>
                  </motion.div>

                  {/* WhatsApp enquiry toast */}
                  <motion.div
                    style={{ opacity: toastOpacity, y: toastY }}
                    className="absolute bottom-0 left-0 z-30 flex max-w-[calc(100%-1rem)] items-center gap-2.5 rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-2xl"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500">
                      <MessageCircle size={17} />
                    </span>
                    <span className="text-sm font-bold leading-tight">
                      New WhatsApp enquiry
                      <span className="block truncate text-xs font-medium text-slate-300">“{biz.enquiry}”</span>
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* drag control */}
            <div className="mx-auto mt-7 max-w-[560px] rounded-3xl bg-white/80 p-4 shadow-lg ring-1 ring-orange-100 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-black text-slate-800">
                  <Hand size={16} style={{ color: ORANGE }} /> Drag the journey
                </span>
                <span className="text-sm font-bold" style={{ color: ORANGE }} aria-live="polite">
                  {paused ? 'Ad paused — spend stopped' : STEPS[stage].label}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={slider}
                aria-label="Drag to see the ad journey from search to WhatsApp enquiry"
                onPointerDown={takeOver}
                onChange={(e) => {
                  takeOver();
                  raw.set(Number(e.target.value) / 100);
                }}
                className="mt-3 w-full accent-[#F97316]"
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
                      stage === i ? 'text-white shadow-md' : 'bg-orange-50 text-slate-600 hover:text-slate-950'
                    }`}
                    style={stage === i ? { background: ORANGE } : undefined}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Benefit journey ───────────────────────────────────── */}
        <div id="ads-benefit" className="mt-14 scroll-mt-28 rounded-[28px] bg-white p-6 shadow-xl ring-1 ring-orange-100 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-widest" style={{ color: ORANGE }}>
                What happens next · The benefit
              </p>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Ready customers, from the first day.
              </h2>
            </div>
            <p className="max-w-md text-[15px] font-medium leading-relaxed text-slate-600">
              SEO takes weeks. Ads show today — you set ₹{budget.amount}/day,
              watch the calls, and pause the moment you want. Spend stays honest,
              with no fake guarantee.
            </p>
          </div>

          <div className="relative mt-8">
            <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-1.5 rounded-full bg-orange-100 sm:block" />
            <motion.div
              aria-hidden="true"
              style={{ width: journeyFill, background: ORANGE }}
              className="absolute left-0 top-6 hidden h-1.5 rounded-full sm:block"
            />
            <ol className="relative grid grid-cols-2 gap-5 sm:grid-cols-4">
              {JOURNEY.map((step, i) => {
                const Icon = step.icon;
                const lit = !paused && stage >= i - 1 && slider >= i * 30;
                return (
                  <li key={step.label} className="flex flex-col items-start gap-2.5">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-500"
                      style={{
                        background: lit ? ORANGE : '#FED7AA',
                        transform: lit && i === 3 ? 'scale(1.12)' : 'scale(1)',
                        boxShadow: lit ? '0 12px 24px rgba(249,115,22,0.4)' : 'none',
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

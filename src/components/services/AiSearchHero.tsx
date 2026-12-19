import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bot,
  CalendarClock,
  Check,
  ChevronsLeftRight,
  FileBarChart2,
  Hand,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  UserRound,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const PURPLE = '#7C3AED';
const BLUE = '#4285F4';

type Mode = 'geo' | 'aeo';

const BUSINESSES = [
  {
    id: 'shop',
    label: 'Shop / Showroom',
    question: 'Which electronics shop near me is good?',
    name: 'Your Electronics Shop',
    geoBefore: 'For TVs and fridges with clear prices, many people choose ',
    geoAfter: '. Prices and offers are easy to check before visiting.',
    aeoQuestion: 'What is the price of a 43 inch TV?',
    aeoAnswer: 'At Your Electronics Shop, 43 inch TVs start with clear in-store prices, EMI options and home delivery.',
    facts: ['Clear prices', 'EMI options', 'Home delivery'],
  },
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    question: 'Which dentist near me should I visit?',
    name: 'Your Dental Clinic',
    geoBefore: 'For painless treatment and clear charges, patients often choose ',
    geoAfter: '. Timings and booking are easy to see.',
    aeoQuestion: 'How much does a root canal cost?',
    aeoAnswer: 'At Your Dental Clinic, root canal charges are explained before treatment, with appointment booking on WhatsApp.',
    facts: ['Charges explained first', 'Easy booking', 'Clear timings'],
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    question: 'Which 12th science classes are best near me?',
    name: 'Your Science Classes',
    geoBefore: 'For small batches and regular tests, parents often choose ',
    geoAfter: '. Fees and batch timings are clearly listed.',
    aeoQuestion: 'What are the fees for 12th science?',
    aeoAnswer: 'At Your Science Classes, 12th science fees, batch timings and test schedule are listed clearly for parents.',
    facts: ['Fees listed clearly', 'Small batches', 'Regular tests'],
  },
] as const;

const BENEFIT: Record<Mode, { title: string; ticks: string[]; steps: string[] }> = {
  geo: {
    title: 'AI recommends you — trust before the first call.',
    ticks: ['Your name in the AI answer', 'Clear facts AI can repeat'],
    steps: ['Customer asks AI', 'AI names you', 'Trust goes up', 'Customer chooses you'],
  },
  aeo: {
    title: 'Answered first — they message you ready to talk.',
    ticks: ['Answer before the click', 'Ready customer on WhatsApp'],
    steps: ['Customer asks a question', 'Your answer comes first', 'Doubt is cleared', 'Ready customer messages'],
  },
};

export default function AiSearchHero() {
  const reduce = useReducedMotion();
  const [biz, setBiz] = useState<(typeof BUSINESSES)[number]>(BUSINESSES[0]);
  // split = how much of the stage shows GEO (purple). 100 = GEO, 0 = AEO.
  const [split, setSplitState] = useState(100);
  const splitRef = useRef(100);
  const setSplit = (v: number) => {
    splitRef.current = v;
    setSplitState(v);
  };
  const interacted = useRef(false);
  const hovering = useRef(false);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const mode: Mode = split >= 50 ? 'geo' : 'aeo';
  const accent = mode === 'geo' ? PURPLE : BLUE;

  const goTo = (target: number) => {
    controls.current?.stop();
    if (reduce) {
      setSplit(target);
      return;
    }
    controls.current = animate(splitRef.current, target, {
      type: 'spring',
      stiffness: 55,
      damping: 16,
      onUpdate: (v) => setSplit(v),
    });
  };

  // Auto slide between the two worlds until the user takes over.
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (interacted.current || hovering.current) return;
      const target = splitRef.current >= 50 ? 0 : 100;
      controls.current?.stop();
      controls.current = animate(splitRef.current, target, {
        type: 'spring',
        stiffness: 42,
        damping: 17,
        onUpdate: (v) => setSplit(v),
      });
    }, 5600);
    return () => window.clearInterval(id);
  }, [reduce]);

  const pickMode = (m: Mode) => {
    interacted.current = true;
    goTo(m === 'geo' ? 100 : 0);
  };

  const dragTo = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setSplit(Math.min(100, Math.max(0, pct)));
  };

  // Mouse tilt for 3D depth.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 16 });
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16 });

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want my business to come up when customers ask AI. Please share price and time.',
  )}`;

  const benefit = BENEFIT[mode];

  return (
    <section
      className="relative overflow-hidden pb-14 pt-28 sm:pt-32"
      style={{
        background: `color-mix(in srgb, #F2ECFF ${split}%, #EAF2FF)`,
      }}
      aria-label="AI Search — GEO and AEO"
    >
      {/* dotted grid + orbs + giant word */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(${accent}2e 1.2px, transparent 1.2px)`,
          backgroundSize: '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-10 h-[460px] w-[460px] rounded-full blur-[120px] transition-colors duration-700"
        style={{ background: mode === 'geo' ? 'rgba(167,139,250,0.35)' : 'rgba(147,197,253,0.4)' }}
      />
      <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/60 blur-[100px]" />
      <AnimatePresence mode="wait">
        <motion.p
          key={mode}
          aria-hidden="true"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -top-4 right-0 select-none text-[19vw] font-black leading-none tracking-tighter lg:text-[200px]"
          style={{ color: `${accent}14` }}
        >
          {mode === 'geo' ? 'AI SAYS' : 'ANSWER'}
        </motion.p>
      </AnimatePresence>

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
            <span
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest shadow-sm ring-1 transition-colors duration-500"
              style={{ color: accent, ['--tw-ring-color' as string]: `${accent}33` }}
            >
              <Sparkles size={14} /> AI Search · GEO + AEO
            </span>
            <h1 className="mt-5 text-[42px] font-black leading-[1.04] tracking-tight text-slate-950 sm:text-6xl">
              When customers ask AI,{' '}
              <span className="relative inline-block transition-colors duration-500" style={{ color: accent }}>
                hear your name.
                <svg aria-hidden="true" viewBox="0 0 220 12" className="absolute -bottom-2 left-0 w-full">
                  <path d="M3 9 C 60 2, 160 2, 217 8" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              Customers now ask AI, “Who should I choose?” We make your business easy for AI to
              understand — so AI <strong className="text-slate-900">names you</strong>, and your
              answer comes <strong className="text-slate-900">first</strong>.
            </p>

            {/* Two worlds, two colours */}
            <div className="mt-7 grid max-w-xl grid-cols-2 gap-3" role="group" aria-label="Choose GEO or AEO">
              <button
                type="button"
                onClick={() => pickMode('geo')}
                aria-pressed={mode === 'geo'}
                className={`min-h-[44px] rounded-2xl p-4 text-left transition-all duration-300 ${
                  mode === 'geo'
                    ? 'bg-[#7C3AED] text-white shadow-xl shadow-purple-500/30'
                    : 'bg-white text-slate-700 ring-1 ring-purple-200 hover:ring-purple-400'
                }`}
              >
                <span className="flex items-center gap-2 text-base font-black">
                  <Bot size={18} /> GEO
                </span>
                <span className={`mt-1 block text-sm font-semibold ${mode === 'geo' ? 'text-purple-100' : 'text-slate-500'}`}>
                  AI names you
                </span>
              </button>
              <button
                type="button"
                onClick={() => pickMode('aeo')}
                aria-pressed={mode === 'aeo'}
                className={`min-h-[44px] rounded-2xl p-4 text-left transition-all duration-300 ${
                  mode === 'aeo'
                    ? 'bg-[#4285F4] text-white shadow-xl shadow-blue-500/30'
                    : 'bg-white text-slate-700 ring-1 ring-blue-200 hover:ring-blue-400'
                }`}
              >
                <span className="flex items-center gap-2 text-base font-black">
                  <BadgeCheck size={18} /> AEO
                </span>
                <span className={`mt-1 block text-sm font-semibold ${mode === 'aeo' ? 'text-blue-100' : 'text-slate-500'}`}>
                  Be the direct answer
                </span>
              </button>
            </div>

            {/* business selector */}
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose your business type">
              {BUSINESSES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBiz(b)}
                  aria-pressed={biz.id === b.id}
                  className={`min-h-[44px] rounded-full px-5 text-[15px] font-bold transition-all ${
                    biz.id === b.id
                      ? 'bg-[#0A0F1E] text-white shadow-lg'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-400'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {/* honest chips */}
            <ul className="mt-7 flex flex-wrap gap-2.5 text-sm font-bold text-slate-700">
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-slate-200">
                <CalendarClock size={15} style={{ color: accent }} /> Takes weeks, not days
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-slate-200">
                <ShieldCheck size={15} style={{ color: accent }} /> No fake guarantee
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-slate-200">
                <FileBarChart2 size={15} style={{ color: accent }} /> Monthly honest report
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-7 text-base font-extrabold text-white shadow-xl transition-all duration-500 hover:-translate-y-0.5"
                style={{ background: accent, boxShadow: `0 18px 36px -12px ${accent}99` }}
              >
                <MessageCircle size={19} /> Ask price &amp; time on WhatsApp
              </a>
              <a
                href="#aisearch-benefit"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 text-base font-extrabold text-slate-900 ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5"
              >
                See the benefit <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* ── Right: split-reveal stage ───────────────────────── */}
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
            <div className="relative mx-auto max-w-[540px]" style={{ perspective: 1200 }}>
              {/* stacked layers behind — purple and blue */}
              <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-6 rotate-2 rounded-[28px] bg-blue-500/25" />
              <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-1 rounded-[28px] bg-purple-500/30" />

              {/* floating chips */}
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 left-8 z-20 hidden pointer-events-none items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-extrabold text-[#7C3AED] shadow-lg ring-1 ring-purple-100 sm:inline-flex"
              >
                <Bot size={14} /> AI names you
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -right-3 bottom-16 z-20 hidden pointer-events-none items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-extrabold text-[#4285F4] shadow-lg ring-1 ring-blue-100 sm:inline-flex"
              >
                <BadgeCheck size={14} /> Direct answer
              </motion.span>

              <motion.div
                style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-[28px] bg-white shadow-2xl ring-1 ring-slate-200/70"
              >
                <div
                  ref={stageRef}
                  className="relative h-[480px] touch-none select-none sm:h-[500px]"
                  role="slider"
                  aria-label="Drag to switch between GEO and AEO"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(split)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') pickMode('geo');
                    if (e.key === 'ArrowRight') pickMode('aeo');
                  }}
                  onPointerDown={(e) => {
                    interacted.current = true;
                    controls.current?.stop();
                    dragging.current = true;
                    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                    dragTo(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (dragging.current) dragTo(e.clientX);
                  }}
                  onPointerUp={() => {
                    dragging.current = false;
                    goTo(splitRef.current >= 50 ? 100 : 0);
                  }}
                  onPointerCancel={() => {
                    dragging.current = false;
                  }}
                >
                  {/* ── GEO layer (purple AI chat) ── */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#F5F0FF] to-white p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white">
                        <Bot size={13} /> GEO · AI chat
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-purple-400">Demo preview</span>
                    </div>

                    {/* customer question */}
                    <div className="mt-6 flex items-start justify-end gap-2.5">
                      <div className="max-w-[80%] rounded-3xl rounded-br-md bg-[#0A0F1E] px-5 py-3.5 text-[16px] font-semibold leading-snug text-white shadow-lg">
                        {biz.question}
                      </div>
                      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED]">
                        <UserRound size={17} />
                      </span>
                    </div>

                    {/* AI thinking orb */}
                    <div className="mt-6 flex items-center gap-3">
                      <span className="relative flex h-11 w-11 items-center justify-center">
                        <motion.span
                          aria-hidden="true"
                          animate={reduce ? undefined : { rotate: 360 }}
                          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-0 rounded-full border-2 border-dashed border-purple-300"
                        />
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-lg shadow-purple-500/40">
                          <Sparkles size={15} />
                        </span>
                      </span>
                      <span className="flex gap-1.5" aria-hidden="true">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            animate={reduce ? undefined : { y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
                            className="h-2 w-2 rounded-full bg-[#7C3AED]"
                          />
                        ))}
                      </span>
                      <span className="text-sm font-bold text-purple-500">AI is answering…</span>
                    </div>

                    {/* AI answer naming the business */}
                    <div className="mt-4 rounded-3xl rounded-tl-md bg-white p-5 shadow-xl shadow-purple-900/10 ring-1 ring-purple-100">
                      <p className="text-[17px] leading-relaxed text-slate-700">
                        {biz.geoBefore}
                        <span className="relative inline-block px-1 font-black text-[#7C3AED]">
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: mode === 'geo' ? 1 : 0 }}
                            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 origin-left rounded-md bg-purple-200/60"
                          />
                          <span className="relative">{biz.name}</span>
                        </span>
                        {biz.geoAfter}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {['Source: your website', 'Facts checked', 'Timings clear'].map((s, i) => (
                          <motion.span
                            key={s}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: mode === 'geo' ? 1 : 0.25, y: 0 }}
                            transition={{ delay: 0.5 + i * 0.14 }}
                            className="rounded-full bg-purple-50 px-3 py-1.5 text-[12px] font-extrabold text-[#7C3AED] ring-1 ring-purple-100"
                          >
                            {s}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 flex items-center gap-2 text-[15px] font-black text-slate-900">
                      <Store size={17} className="text-[#7C3AED]" /> Get named by AI.
                    </p>
                  </div>

                  {/* ── AEO layer (blue direct answer), revealed by drag ── */}
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-[#EDF4FF] to-white p-5 sm:p-6"
                    style={{ clipPath: `inset(0 0 0 ${split}%)` }}
                    aria-hidden={mode !== 'aeo'}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white">
                        <BadgeCheck size={13} /> AEO · Direct answer
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400">Demo preview</span>
                    </div>

                    {/* question search bar */}
                    <div className="mt-6 flex items-center gap-3 rounded-full bg-white px-5 py-4 shadow-lg ring-1 ring-blue-100">
                      <Search size={19} className="shrink-0 text-[#4285F4]" />
                      <p className="truncate text-[16px] font-bold text-slate-900">{biz.aeoQuestion}</p>
                      <motion.span
                        aria-hidden="true"
                        animate={reduce ? undefined : { opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="h-5 w-[2px] shrink-0 bg-[#4285F4]"
                      />
                    </div>

                    {/* spotlight answer box */}
                    <div className="relative mt-6">
                      <div
                        aria-hidden="true"
                        className="absolute -top-6 left-1/2 h-16 w-56 -translate-x-1/2 bg-blue-300/30 blur-xl"
                        style={{ clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)' }}
                      />
                      <motion.div
                        initial={false}
                        animate={
                          reduce
                            ? undefined
                            : { y: mode === 'aeo' ? 0 : 14, opacity: mode === 'aeo' ? 1 : 0.4, scale: mode === 'aeo' ? 1 : 0.98 }
                        }
                        transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                        className="relative rounded-3xl bg-white p-5 shadow-xl shadow-blue-900/10 ring-2 ring-[#4285F4]/50"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#4285F4]">
                          <BadgeCheck size={12} /> Direct answer
                        </span>
                        <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
                          {biz.aeoAnswer.split(biz.name)[0]}
                          <strong className="font-black text-[#4285F4]">{biz.name}</strong>
                          {biz.aeoAnswer.split(biz.name)[1]}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {biz.facts.map((f, i) => (
                            <motion.li
                              key={f}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: mode === 'aeo' ? 1 : 0.25, x: 0 }}
                              transition={{ delay: 0.35 + i * 0.15 }}
                              className="flex items-center gap-2.5 text-[15px] font-bold text-slate-800"
                            >
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-white">
                                <Check size={13} strokeWidth={3.5} />
                              </span>
                              {f}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>

                    <p className="mt-5 flex items-center gap-2 text-[15px] font-black text-slate-900">
                      <Store size={17} className="text-[#4285F4]" /> Be the direct answer.
                    </p>
                  </div>

                  {/* divider handle */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.12),0_0_24px_rgba(15,23,42,0.25)]"
                    style={{ left: `${split}%`, opacity: split > 1 && split < 99 ? 1 : 0 }}
                  >
                    <span
                      className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-xl ring-4 ring-white"
                      style={{ background: `linear-gradient(90deg, ${PURPLE} 50%, ${BLUE} 50%)` }}
                    >
                      <ChevronsLeftRight size={20} strokeWidth={2.6} />
                    </span>
                  </div>
                </div>
              </motion.div>

              <p className="mt-9 flex items-center justify-center gap-2 text-sm font-bold text-slate-600">
                <Hand size={15} style={{ color: accent }} />
                Drag the stage — GEO purple, AEO blue
              </p>
            </div>
          </div>
        </div>

        {/* ── Benefit layer ─────────────────────────────────────── */}
        <div
          id="aisearch-benefit"
          className="mt-12 scroll-mt-28 rounded-[28px] bg-white/85 p-6 shadow-xl shadow-slate-900/5 ring-1 ring-white backdrop-blur sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest transition-colors duration-500" style={{ color: accent }}>
                What happens next · The benefit
              </p>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={mode}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-2 max-w-2xl text-2xl font-black tracking-tight text-slate-950 sm:text-3xl"
                >
                  {benefit.title}
                </motion.h2>
              </AnimatePresence>
            </div>
            <ul className="flex flex-wrap gap-2">
              {benefit.ticks.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-extrabold text-white transition-colors duration-500"
                  style={{ background: accent }}
                >
                  <Check size={14} strokeWidth={3.5} /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* journey path */}
          <div className="relative mt-8">
            <div aria-hidden="true" className="absolute left-6 right-[23%] top-6 hidden h-1 rounded-full bg-slate-100 md:block" />
            <motion.div
              aria-hidden="true"
              key={mode}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-6 right-[23%] top-6 hidden h-1 origin-left rounded-full md:block"
              style={{ background: accent }}
            />
            <ol className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {benefit.steps.map((step, i) => (
                <motion.li
                  key={`${mode}-${step}`}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.25 + i * 0.38, type: 'spring', stiffness: 160, damping: 15 }}
                  className="relative"
                >
                  <span
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-base font-black shadow-lg ${
                      i === benefit.steps.length - 1 ? 'text-white' : 'bg-white ring-2'
                    }`}
                    style={
                      i === benefit.steps.length - 1
                        ? { background: accent, boxShadow: `0 14px 28px -10px ${accent}aa` }
                        : { color: accent, ['--tw-ring-color' as string]: `${accent}55` }
                    }
                  >
                    {i + 1}
                  </span>
                  <p className="mt-3 max-w-[190px] text-[15px] font-extrabold leading-snug text-slate-900">{step}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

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
  ArrowDown,
  ArrowLeft,
  BadgeCheck,
  Bot,
  CalendarClock,
  Check,
  ChevronsLeftRight,
  FileBarChart2,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  UserRound,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * AI Search hero — GEO purple / AEO blue split drag eivaji scroll var ughadto.
 * Teen vegle scene, pratyek la hold plateau: GEO (AI nav gheto) →
 * split ardha ughadla → AEO (direct answer). Fakt transform/opacity/clip.
 */

const PURPLE = '#7C3AED';
const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

const SCENES = [
  {
    id: 'geo',
    tag: 'GEO',
    color: PURPLE,
    soft: '#F2ECFF',
    label: 'GEO',
    sub: 'AI names you',
    line: 'GEO — AI names you.',
    desc: 'When a customer asks AI “Who should I choose?”, your business name comes in the answer — trust before the first call.',
    question: 'Which electronics shop near me is good?',
    name: 'Your Electronics Shop',
    geoBefore: 'For TVs and fridges with clear prices, many people choose ',
    geoAfter: '. Prices and offers are easy to check before visiting.',
    aeoQuestion: 'What is the price of a 43 inch TV?',
    aeoAnswer: 'At Your Electronics Shop, 43 inch TVs come with clear in-store prices, EMI options and home delivery.',
    facts: ['Clear prices', 'EMI options', 'Home delivery'],
  },
  {
    id: 'both',
    tag: 'GEO + AEO',
    color: '#5B5BD6',
    soft: '#ECECFC',
    label: 'GEO + AEO',
    sub: 'Both together',
    line: 'Both together — named, and answered.',
    desc: 'Keep scrolling: the purple side opens into blue. AI recommends you, and your answer also comes first.',
    question: 'Which dentist near me should I visit?',
    name: 'Your Dental Clinic',
    geoBefore: 'For painless treatment and clear charges, patients often choose ',
    geoAfter: '. Timings and booking are easy to see.',
    aeoQuestion: 'How much does a root canal cost?',
    aeoAnswer: 'At Your Dental Clinic, root canal charges are explained before treatment, with appointment booking on WhatsApp.',
    facts: ['Charges explained first', 'Easy booking', 'Clear timings'],
  },
  {
    id: 'aeo',
    tag: 'AEO',
    color: BLUE,
    soft: '#EAF2FF',
    label: 'AEO',
    sub: 'Be the direct answer',
    line: 'AEO — be the direct answer.',
    desc: 'Your answer comes first, doubt clears before the click — and the customer messages you ready to talk.',
    question: 'Which 12th science classes are best near me?',
    name: 'Your Science Classes',
    geoBefore: 'For small batches and regular tests, parents often choose ',
    geoAfter: '. Fees and batch timings are clearly listed.',
    aeoQuestion: 'What are the fees for 12th science?',
    aeoAnswer: 'At Your Science Classes, 12th science fees, batch timings and test schedule are listed clearly for parents.',
    facts: ['Fees listed clearly', 'Small batches', 'Regular tests'],
  },
] as const;

const JOURNEY = [
  'Customer asks AI',
  'AI names you',
  'Your answer comes first',
  'Ready customer messages',
] as const;

const FACTS = [
  { icon: CalendarClock, text: 'Takes weeks, not days' },
  { icon: ShieldCheck, text: 'No fake guarantee' },
  { icon: FileBarChart2, text: 'Monthly honest report' },
] as const;

/* Split stage: davikade GEO purple, ujvikade AEO blue, rekha scroll var sarakte */
function SplitStage({
  split,
  scene,
  active,
}: {
  split: MotionValue<number>;
  scene: (typeof SCENES)[number];
  active: number;
}) {
  const aeoClip = useTransform(split, (v) => `inset(0 0 0 ${v}%)`);
  const dividerLeft = useTransform(split, (v) => `${v}%`);
  const dividerOpacity = useTransform(split, [0, 4, 96, 100], [0, 1, 1, 0]);
  const geoOpacity = useTransform(split, [0, 30, 100], [0.25, 1, 1]);
  const aeoOpacity = useTransform(split, [0, 70, 100], [1, 1, 0.25]);

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
     <div className="relative">
      <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rotate-2 rounded-[28px] bg-blue-500/20" />
      <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2.5 rotate-1 rounded-[28px] bg-purple-500/25" />
      <span
        aria-hidden="true"
        className="absolute -top-4 left-6 z-20 hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-extrabold text-[#7C3AED] shadow-xl ring-1 ring-purple-100 lg:inline-flex"
      >
        <Bot size={14} /> AI names you
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-4 right-8 z-20 hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-extrabold text-[#4285F4] shadow-xl ring-1 ring-blue-100 lg:inline-flex"
      >
        <BadgeCheck size={14} /> Direct answer
      </span>

      <div
        className="relative overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-200/70"
        role="img"
        aria-label={`Demo preview: ${scene.tag} — AI answer naming ${scene.name}`}
      >
        <div className="relative h-[296px] sm:h-[420px]" aria-hidden="true">
          {/* ── GEO layer (purple AI chat) ── */}
          <motion.div style={{ opacity: geoOpacity }} className="absolute inset-0 bg-gradient-to-b from-[#F5F0FF] to-white p-3.5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white">
                <Bot size={13} /> GEO · AI chat
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-purple-400">Demo preview</span>
            </div>

            <div className="mt-3 flex items-start justify-end gap-2.5 sm:mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: EASING }}
                  className="max-w-[82%] rounded-3xl rounded-br-md bg-[#0A0F1E] px-4 py-3 text-[15px] font-semibold leading-snug text-white shadow-lg sm:px-5 sm:text-[16px]"
                >
                  {scene.question}
                </motion.div>
              </AnimatePresence>
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED]">
                <UserRound size={17} />
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3 sm:mt-6">
              <span className="relative flex h-11 w-11 items-center justify-center">
                <span className="absolute inset-0 rounded-full border-2 border-dashed border-purple-300" />
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-lg shadow-purple-500/40">
                  <Sparkles size={15} />
                </span>
              </span>
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2 w-2 rounded-full bg-[#7C3AED]" style={{ opacity: 0.45 + i * 0.25 }} />
                ))}
              </span>
              <span className="text-sm font-bold text-purple-500">AI is answering…</span>
            </div>

            <div className="mt-2.5 rounded-3xl rounded-tl-md bg-white p-3.5 shadow-xl sm:p-5 shadow-purple-900/10 ring-1 ring-purple-100 sm:mt-4 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={scene.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: EASING }}
                  className="text-[15px] leading-relaxed text-slate-700 sm:text-[17px]"
                >
                  {scene.geoBefore}
                  <span className="rounded-md bg-purple-200/60 px-1 font-black text-[#7C3AED]">{scene.name}.</span>
                  {scene.geoAfter.replace(/^\./, '')}
                </motion.p>
              </AnimatePresence>
              <div className="mt-3 hidden flex-wrap gap-2 sm:flex">
                {['Source: your website', 'Facts checked', 'Timings clear'].map((s) => (
                  <span key={s} className="rounded-full bg-purple-50 px-3 py-1.5 text-[12px] font-extrabold text-[#7C3AED] ring-1 ring-purple-100">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-4 hidden items-center gap-2 text-[15px] font-black text-slate-900 sm:flex">
              <Store size={17} className="text-[#7C3AED]" /> Get named by AI.
            </p>
          </motion.div>

          {/* ── AEO layer (blue direct answer), scroll var ughadto ── */}
          <motion.div
            style={{ clipPath: aeoClip, opacity: aeoOpacity }}
            className="absolute inset-0 bg-gradient-to-b from-[#EDF4FF] to-white p-3.5 sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white">
                <BadgeCheck size={13} /> AEO · Direct answer
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400">Demo preview</span>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-lg sm:py-4 ring-1 ring-blue-100 sm:mt-6 sm:px-5 sm:py-4">
              <Search size={19} className="shrink-0 text-[#4285F4]" />
              <AnimatePresence mode="wait">
                <motion.p
                  key={scene.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASING }}
                  className="truncate text-[15px] font-bold text-slate-900 sm:text-[16px]"
                >
                  {scene.aeoQuestion}
                </motion.p>
              </AnimatePresence>
              <span className="h-5 w-[2px] shrink-0 bg-[#4285F4]" />
            </div>

            <div className="relative mt-3 sm:mt-6">
              <div
                aria-hidden="true"
                className="absolute -top-6 left-1/2 h-16 w-56 -translate-x-1/2 bg-blue-300/30 blur-xl"
                style={{ clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)' }}
              />
              <div className="relative rounded-3xl bg-white p-3.5 shadow-xl shadow-blue-900/10 sm:p-5 ring-2 ring-[#4285F4]/50 sm:p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#4285F4]">
                  <BadgeCheck size={12} /> Direct answer
                </span>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={scene.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASING }}
                    className="mt-2.5 text-[15px] leading-relaxed text-slate-700 sm:text-[17px]"
                  >
                    {scene.aeoAnswer.split(scene.name)[0]}
                    <strong className="font-black text-[#4285F4]">{scene.name}</strong>
                    {scene.aeoAnswer.split(scene.name)[1]}
                  </motion.p>
                </AnimatePresence>
                <ul className="mt-3 hidden space-y-2 sm:block">
                  {scene.facts.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[15px] font-bold text-slate-800">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-white">
                        <Check size={13} strokeWidth={3.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-4 hidden items-center gap-2 text-[15px] font-black text-slate-900 sm:flex">
              <Store size={17} className="text-[#4285F4]" /> Be the direct answer.
            </p>
          </motion.div>

          {/* split rekha — drag nahi, scroll var sarakte */}
          <motion.div
            style={{ left: dividerLeft, opacity: dividerOpacity }}
            className="absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.12),0_0_24px_rgba(15,23,42,0.25)]"
          >
            <span
              className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-xl ring-4 ring-white"
              style={{ background: `linear-gradient(90deg, ${PURPLE} 50%, ${BLUE} 50%)` }}
            >
              <ChevronsLeftRight size={19} strokeWidth={2.6} />
            </span>
          </motion.div>
        </div>
      </div>
     </div>
      <p className="relative z-10 mt-4 text-center lg:mt-7 text-[12px] font-semibold text-slate-500" aria-hidden="true">
        {active === 0
          ? 'GEO purple — keep scrolling, the blue side opens'
          : 'AEO blue — your answer comes first'}
      </p>
    </div>
  );
}

function RailSegment({
  progress, index, color, active,
}: {
  progress: MotionValue<number>; index: number; color: string; active: boolean;
}) {
  const fill = useTransform(progress, [index / 2, (index + 1) / 2], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? color : '#C7C2F5' }}
      />
    </span>
  );
}

export default function AiSearchHero() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila scene purna dislyavarach split ughadto.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  // Split la hold plateau: GEO thambto, ughadto, ardha thambto, ughadto, AEO thambto.
  const split = useTransform(progress, [0, 0.3, 0.7, 1], [100, 100, 0, 0]);
  const staticGeo = useMotionValue(100);
  const staticAeo = useMotionValue(0);
  const ghostX = useTransform(progress, [0, 1], ['1.5%', '-1.5%']);

  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = v < 0.5 ? 0 : 2;
    setActive((prev) => (prev === i ? prev : i));
  });
  const scene = SCENES[active];

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want my business to come up when customers ask AI. Please share price and time.',
  )}`;

  const copy = (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <Link
          to="/seo-ai"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} /> Back to SEO, GEO &amp; AI Hub
        </Link>
        <span
          className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest shadow-sm ring-1 transition-colors duration-500 sm:inline-flex"
          style={{ color: scene.color, ['--tw-ring-color' as string]: `${scene.color}44` }}
        >
          <Sparkles size={12} /> AI Search · GEO + AEO
        </span>
      </div>
      <h1 className="mt-3 text-[27px] font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-[48px]">
        When customers ask AI,{' '}
        <span className="relative inline-block transition-colors duration-500" style={{ color: scene.color }}>
          hear your name.
          <svg aria-hidden="true" viewBox="0 0 220 12" className="absolute -bottom-1.5 left-0 w-full">
            <path d="M3 9 C 60 2, 160 2, 217 8" fill="none" stroke={scene.color} strokeWidth="5" strokeLinecap="round" opacity="0.45" style={{ transition: 'stroke 0.5s' }} />
          </svg>
        </span>
      </h1>
      <div className="mt-3 min-h-[62px] sm:mt-3 sm:min-h-[96px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASING }}
          >
            <p className="text-lg font-extrabold tracking-tight transition-colors duration-500 sm:text-[26px]" style={{ color: scene.color }}>
              {scene.line}
            </p>
            <p className="mt-1 max-w-xl text-[14px] leading-snug text-slate-600 sm:text-base sm:leading-relaxed">
              {scene.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );

  /* Scene indicators — fakt dakhavtat, click nahi; scroll pudhe neto */
  const indicators = (
    <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3" aria-hidden="true">
      {[SCENES[0], SCENES[2]].map((s, k) => {
        const i = k * 2;
        const on = reduce || active === i;
        return (
          <div
            key={s.id}
            className="rounded-2xl border-2 bg-white/85 px-3 py-2 transition-all duration-500 sm:py-2.5"
            style={{
              borderColor: on ? s.color : '#E4E0F5',
              boxShadow: on ? `0 16px 32px -18px ${s.color}` : 'none',
              transform: on && !reduce ? 'translateY(-3px)' : 'none',
              opacity: on ? 1 : 0.65,
            }}
          >
            <span className="flex items-center gap-1.5 text-[14px] font-black leading-tight text-slate-950 sm:text-base">
              {i === 0 ? <Bot size={15} style={{ color: s.color }} /> : i === 2 ? <BadgeCheck size={15} style={{ color: s.color }} /> : <Sparkles size={15} style={{ color: s.color }} />}
              {s.label}
            </span>
            <span className="mt-0.5 hidden text-[12px] font-bold leading-tight text-slate-500 sm:block">{s.sub}</span>
          </div>
        );
      })}
    </div>
  );

  const actions = (
    <div className="mt-2.5 flex flex-nowrap items-center gap-2.5 sm:mt-4 sm:gap-3">
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[15px] whitespace-nowrap font-extrabold text-white shadow-xl transition-all duration-500 hover:-translate-y-0.5 sm:min-h-[48px] sm:text-[15px]"
        style={{ backgroundColor: scene.color, boxShadow: `0 18px 36px -12px ${scene.color}99` }}
      >
        <MessageCircle size={19} /> Ask price &amp; time on WhatsApp
      </a>
      <a
        href="#aisearch-included"
        className="hidden min-h-[48px] items-center gap-2 rounded-full bg-white px-5 text-[15px] whitespace-nowrap font-extrabold text-slate-900 ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        See what is included <ArrowDown size={16} />
      </a>
    </div>
  );

  const facts = (
    <ul className="mt-3.5 hidden flex-nowrap gap-2 text-[13px] font-bold text-slate-700 lg:flex">
      {FACTS.map((f) => (
        <li key={f.text} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 whitespace-nowrap ring-slate-200">
          <f.icon size={15} style={{ color: scene.color }} /> {f.text}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      className="relative text-left transition-colors duration-700"
      style={{ backgroundColor: scene.soft }}
      aria-label="AI Search — GEO and AEO"
    >
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        <p>
          Customers now ask AI, “Who should I choose?” We make your business easy for AI to
          understand — so AI names you, and your answer comes first.
        </p>
        {SCENES.map((s) => (
          <p key={s.id}>
            {s.line} {s.desc} Example question: {s.question} Example answer names {s.name}.{' '}
            {s.aeoQuestion} {s.aeoAnswer} {s.facts.join('. ')}.
          </p>
        ))}
        <ul>
          {FACTS.map((f) => (
            <li key={f.text}>{f.text}</li>
          ))}
          {JOURNEY.map((j) => (
            <li key={j}>{j}</li>
          ))}
        </ul>
        <p>Demo preview. No fake guarantee — AI answers are not in anyone’s control. Takes weeks, not days.</p>
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
              {copy}
              {indicators}
              {facts}
              {actions}
              <ol className="mt-8 grid grid-cols-2 gap-4">
                {JOURNEY.map((j, i) => (
                  <li key={j} className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black text-white shadow-md"
                      style={{ backgroundColor: i < 2 ? PURPLE : BLUE }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-[14px] font-bold leading-snug text-slate-800">{j}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-8">
              <SplitStage split={staticGeo} scene={SCENES[0]} active={0} />
              <SplitStage split={staticAeo} scene={SCENES[2]} active={2} />
            </div>
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[280dvh] lg:h-[300dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-50 transition-colors duration-700"
              style={{
                backgroundImage: `radial-gradient(${scene.color}2e 1.2px, transparent 1.2px)`,
                backgroundSize: '26px 26px',
              }}
            />
            <motion.p
              aria-hidden="true"
              style={{ x: ghostX, color: `${scene.color}14` }}
              className="pointer-events-none absolute right-6 top-24 select-none whitespace-nowrap text-[13vw] font-black leading-none tracking-tighter transition-colors duration-700 lg:text-[118px]"
            >
              {active === 2 ? 'ANSWER' : 'AI SAYS'}
            </motion.p>
            <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/60 blur-[100px]" />

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[86px] sm:px-6 sm:pb-24 lg:pt-[92px]">
              <div className="grid items-center gap-3 lg:grid-cols-2 lg:gap-10">
                <div className="min-w-0">
                  {copy}
                  <div className="hidden lg:block">
                    {indicators}
                    {facts}
                    {actions}
                  </div>
                </div>
                <SplitStage split={split} scene={scene} active={active} />
                <div className="min-w-0 lg:hidden">
                  {indicators}
                  {actions}
                </div>
              </div>

              <ol className="mt-4 hidden grid-cols-4 gap-4 lg:grid" aria-hidden="true">
                {JOURNEY.map((j, i) => {
                  const lit = i === 0 || (i === 1 && active >= 0) || (i >= 2 && active === 2);
                  const c = i < 2 ? PURPLE : BLUE;
                  return (
                    <li key={j} className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-black shadow-md transition-all duration-500"
                        style={
                          lit
                            ? { backgroundColor: c, color: '#fff', transform: 'scale(1.1)', boxShadow: `0 14px 28px -10px ${c}aa` }
                            : { backgroundColor: '#fff', color: c, boxShadow: `inset 0 0 0 2px ${c}55` }
                        }
                      >
                        {i + 1}
                      </span>
                      <span className={`text-[14px] font-bold leading-snug transition-colors duration-500 ${lit ? 'text-slate-950' : 'text-slate-500'}`}>
                        {j}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                {[SCENES[0], SCENES[2]].map((s, k) => (
                  <RailSegment key={s.id} progress={progress} index={k} color={s.color} active={k * 2 === active} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

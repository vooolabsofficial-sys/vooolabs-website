import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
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
  Check,
  Eye,
  FileBarChart2,
  HeartHandshake,
  MapPin,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Navigation,
  Phone,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  User,
  UserCheck,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * SEO Hub hero — scroll prism.
 * No drag, no tabs, no auto-rotate: page scroll turns the prism
 * SEO (orange) → GEO (purple) → AEO (blue), each face holds fully
 * readable before the next turn. Benefit layer changes with the face.
 * Transform/opacity only; state changes only when the scene changes.
 */

const EASING = [0.22, 1, 0.36, 1] as const;

/* ── Three worlds, three logo colours ─────────────────────────────── */
const MODES = [
  {
    id: 'seo',
    tag: 'SEO',
    place: 'Google Search',
    word: 'GOOGLE',
    line: 'Show up first on Google.',
    desc: 'Customer searches on Google. Your business climbs above competitors — with Call, WhatsApp and Directions one tap away.',
    color: '#F97316',
    deep: '#EA580C',
    soft: '#FFF1E4',
    tint: '#FFF6ED',
    icon: Search,
    gain: 'More calls',
    benefit: 'More calls. More people at your door.',
    ticks: ['Call & WhatsApp one tap away', 'Directions straight to your shop'],
    journey: [
      { icon: Search, label: 'Customer searches on Google' },
      { icon: Eye, label: 'You appear first' },
      { icon: PhoneCall, label: 'Taps Call or Directions' },
      { icon: Store, label: 'Calls you, or walks in' },
    ],
    chips: [
      { icon: MapPin, label: 'Near you' },
      { icon: Phone, label: 'One-tap call' },
    ],
  },
  {
    id: 'geo',
    tag: 'GEO',
    place: 'AI Answers',
    word: 'AI SAYS',
    line: 'Get named by AI.',
    desc: 'Customer asks ChatGPT or AI who to choose. AI answers with your business name — because your website gives it clear facts.',
    color: '#7C3AED',
    deep: '#6D28D9',
    soft: '#F1EAFE',
    tint: '#F6F1FE',
    icon: Bot,
    gain: 'AI trust',
    benefit: 'AI recommends you — trust before the first call.',
    ticks: ['Your name inside the AI answer', 'Clear facts AI can quote'],
    journey: [
      { icon: User, label: 'Customer asks AI' },
      { icon: Bot, label: 'AI names your business' },
      { icon: HeartHandshake, label: 'Trust goes up' },
      { icon: UserCheck, label: 'Customer chooses you' },
    ],
    chips: [
      { icon: Bot, label: 'AI names you' },
      { icon: ShieldCheck, label: 'Trust up' },
    ],
  },
  {
    id: 'aeo',
    tag: 'AEO',
    place: 'Direct Answer',
    word: 'ANSWER',
    line: 'Be the direct answer.',
    desc: 'Customer asks a question. Google puts your clear answer on top — so they trust you before they even open a website.',
    color: '#4285F4',
    deep: '#2B6CB0',
    soft: '#E8F0FE',
    tint: '#EFF5FE',
    icon: Sparkles,
    gain: 'Ready customers',
    benefit: 'Answered first — they message you ready to talk.',
    ticks: ['Your answer shown before websites', 'Trust built before the click'],
    journey: [
      { icon: MessageCircle, label: 'Customer asks a question' },
      { icon: BadgeCheck, label: 'Your answer is on top' },
      { icon: ShieldCheck, label: 'They feel sure about you' },
      { icon: MousePointerClick, label: 'They message you, ready' },
    ],
    chips: [
      { icon: BadgeCheck, label: 'Direct answer' },
      { icon: MessageCircle, label: 'Ready to talk' },
    ],
  },
] as const;

/* One example business per face — all three seen by scrolling. */
const BUSINESSES = [
  {
    id: 'shop',
    label: 'Shop / Showroom',
    name: 'Sharma Electronics',
    domain: 'sharmaelectronics.in',
    search: 'best electronics shop near me',
    aiQuestion: 'Which electronics shop should I buy a TV from?',
    aiAnswer: 'is a trusted option — clear prices, home delivery and WhatsApp support.',
    aeQuestion: 'How long does a business website take to build?',
    aeAnswer: 'Time is decided after we see your project, clear before work starts.',
    aeFacts: ['Clear price before work starts', '100% code in your name', '30-day support after launch'],
    competitors: ['Competitor shop — old website, no prices', 'Directory listing — wrong number'],
  },
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    name: 'CarePoint Clinic',
    domain: 'carepointclinic.in',
    search: 'best clinic near me',
    aiQuestion: 'Which clinic near me is good for a blood test?',
    aiAnswer: 'offers blood tests with reports on WhatsApp and easy appointment booking.',
    aeQuestion: 'How do I book a blood test appointment?',
    aeAnswer: 'Book online in one tap and get your report inside your login.',
    aeFacts: ['Appointment in one tap', 'Report inside your login', 'Reminder on WhatsApp'],
    competitors: ['Old clinic listing — no timings shown', 'Directory page — phone not answered'],
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    name: 'Bright Future Classes',
    domain: 'brightfutureclasses.in',
    search: 'best maths classes near me',
    aiQuestion: 'Which classes are good for Class 10 Maths?',
    aiAnswer: 'runs small Class 10 Maths batches with regular tests and parent updates.',
    aeQuestion: 'When do Class 10 Maths batches start?',
    aeAnswer: 'New Class 10 Maths batches start every month. Book a free demo class.',
    aeFacts: ['Small batches, regular tests', 'Free demo class first', 'Parent updates on WhatsApp'],
    competitors: ['Big institute — no batch timings', 'Old listing — fees not shown'],
  },
] as const;

type Biz = (typeof BUSINESSES)[number];

const FACTS = [
  { icon: ShieldCheck, text: 'No fake #1 guarantee' },
  { icon: FileBarChart2, text: 'Monthly honest report' },
  { icon: Check, text: 'Accounts stay in your name' },
] as const;

const N = MODES.length;

function FaceHeader({ index }: { index: number }) {
  const m = MODES[index];
  return (
    <div
      className="flex items-center justify-between px-4 py-2 text-white sm:px-5 sm:py-3"
      style={{ background: `linear-gradient(100deg, ${m.deep}, ${m.color})` }}
    >
      <span className="text-sm font-black tracking-tight sm:text-base">
        {m.tag} <span className="ml-1 text-[12px] font-bold text-white/85 sm:text-[13px]">{m.place}</span>
      </span>
      <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
        Demo preview
      </span>
    </div>
  );
}

/* ═══════════════ FACE 1 · SEO — the Google ladder (orange) ═══════════════ */
function SeoFace({ biz, active, reduce }: { biz: Biz; active: boolean; reduce: boolean }) {
  const m = MODES[0];
  const on = active && !reduce;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[24px] border border-orange-200 bg-gradient-to-b from-[#FFF7EE] to-white shadow-[0_30px_55px_-26px_rgba(249,115,22,0.55)]">
      <FaceHeader index={0} />
      <div className="flex flex-1 flex-col px-4 pt-2.5 sm:px-5 sm:pt-4">
        <div className="flex items-center gap-2.5 rounded-full border border-orange-200 bg-white px-4 py-2.5 shadow-[0_10px_24px_-14px_rgba(249,115,22,0.7)] sm:py-3">
          <Search size={16} className="shrink-0" style={{ color: m.color }} />
          <span className="truncate text-sm font-semibold text-slate-800 sm:text-[15px]">{biz.search}</span>
          <span className="ml-auto flex shrink-0 gap-1" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
          </span>
        </div>

        <motion.div
          initial={false}
          animate={on ? { y: [34, 0], opacity: [0.35, 1] } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: on ? 0.15 : 0, ease: EASING }}
          className="relative mt-3 rounded-2xl border-2 bg-white p-3.5 shadow-[0_24px_40px_-20px_rgba(249,115,22,0.65)] sm:mt-4 sm:p-4"
          style={{ borderColor: m.color }}
        >
          <motion.span
            initial={false}
            animate={on ? { scale: [0, 1.3, 1], rotate: [-14, 4, 0] } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, delay: on ? 0.7 : 0, ease: EASING }}
            className="absolute -right-2 -top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-black text-white shadow-lg"
            style={{ background: m.color }}
          >
            <TrendingUp size={13} /> #1
          </motion.span>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-500 sm:text-[13px]">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black text-white"
              style={{ background: m.color }}
            >
              {biz.name.charAt(0)}
            </span>
            {biz.domain}
          </div>
          <p className="mt-1 text-base font-extrabold leading-snug text-slate-950 sm:text-lg">{biz.name}</p>
          <p className="mt-0.5 hidden items-center gap-1 sm:flex" aria-label="Rated by customers">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={14} fill={m.color} style={{ color: m.color }} />
            ))}
            <span className="ml-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-slate-600 sm:text-[13px]">
              <MapPin size={13} style={{ color: m.color }} /> Near you
            </span>
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
            {[
              { icon: Phone, label: 'Call' },
              { icon: MessageCircle, label: 'WhatsApp' },
              { icon: Navigation, label: 'Directions' },
            ].map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.span
                  key={b.label}
                  initial={false}
                  animate={on ? { y: [12, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: on ? 0.85 + i * 0.1 : 0, ease: EASING }}
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-bold text-white sm:px-3 sm:text-[13px]"
                  style={{ background: i === 1 ? '#0A0F1E' : m.color }}
                >
                  <Icon size={13} /> {b.label}
                </motion.span>
              );
            })}
          </div>
        </motion.div>

        {biz.competitors.map((c, i) => (
          <div
            key={c}
            className="mt-2 hidden rounded-2xl border border-slate-200 bg-white p-3 sm:block"
            style={{ opacity: 0.55 - i * 0.12 }}
          >
            <p className="truncate text-[13px] font-bold text-slate-500 sm:text-sm">{c}</p>
          </div>
        ))}
      </div>
      <p className="hidden px-5 pb-4 pt-2 text-sm font-bold sm:block" style={{ color: m.deep }}>
        Customer searches → you are first. <span className="font-semibold text-slate-500">That is SEO.</span>
      </p>
    </div>
  );
}

/* ═══════════════ FACE 2 · GEO — the AI answer (purple) ═══════════════ */
function GeoFace({ biz, active, reduce }: { biz: Biz; active: boolean; reduce: boolean }) {
  const m = MODES[1];
  const on = active && !reduce;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[24px] border border-purple-200 bg-gradient-to-b from-[#F5F0FF] to-white shadow-[0_30px_55px_-26px_rgba(124,58,237,0.55)]">
      <FaceHeader index={1} />
      <div className="relative flex flex-1 flex-col px-4 pt-2.5 sm:px-5 sm:pt-4">
        {/* still orbit rings — depth, no auto motion */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[52%] h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-purple-300/60"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full" style={{ background: m.color }} />
          <span className="absolute bottom-5 right-3 h-2 w-2 rounded-full bg-[#F97316]" />
          <span className="absolute left-4 top-14 h-2 w-2 rounded-full bg-[#4285F4]" />
        </div>

        <motion.div
          initial={false}
          animate={on ? { x: [40, 0], opacity: [0, 1] } : { x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: on ? 0.1 : 0, ease: EASING }}
          className="relative ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-[#0A0F1E] px-4 py-2.5 text-sm font-semibold leading-snug text-white shadow-lg sm:py-3 sm:text-[15px]"
        >
          {biz.aiQuestion}
        </motion.div>

        <div className="relative mt-4 hidden items-center gap-3 sm:flex">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-[0_14px_28px_-10px_rgba(124,58,237,0.8)] sm:h-11 sm:w-11"
            style={{ background: `radial-gradient(circle at 32% 28%, #A78BFA, ${m.color} 62%, ${m.deep})` }}
          >
            <Bot size={20} />
          </span>
          <span className="text-sm font-bold" style={{ color: m.deep }}>
            AI is thinking…
          </span>
        </div>

        <motion.div
          initial={false}
          animate={on ? { y: [24, 0], opacity: [0, 1], scale: [0.97, 1] } : { y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: on ? 0.55 : 0, ease: EASING }}
          className="relative mt-2.5 max-w-[96%] rounded-2xl rounded-bl-md border-2 bg-white p-3 sm:mt-3 sm:p-4 shadow-[0_26px_44px_-22px_rgba(124,58,237,0.65)] sm:p-4"
          style={{ borderColor: m.color }}
        >
          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider" style={{ color: m.color }}>
            <Sparkles size={14} /> AI answer
          </p>
          <p className="text-sm leading-relaxed text-slate-800 sm:text-[15px]">
            <span className="relative inline-block rounded-md px-1 font-extrabold text-slate-950">
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={on ? { scaleX: [0, 1] } : { scaleX: 1 }}
                transition={{ duration: 0.55, delay: on ? 1.0 : 0, ease: EASING }}
                className="absolute inset-0 origin-left rounded-md bg-[#DDD0FD]"
              />
              <span className="relative">{biz.name}</span>
            </span>{' '}
            {biz.aiAnswer}
          </p>
          <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
            {[biz.domain, 'Prices & timings', 'WhatsApp'].map((chip, i) => (
              <motion.span
                key={chip}
                initial={false}
                animate={on ? { y: [10, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
                transition={{ duration: 0.35, delay: on ? 1.25 + i * 0.1 : 0, ease: EASING }}
                className="rounded-full px-2.5 py-1 text-[11px] font-bold sm:text-[12px]"
                style={{ background: m.soft, color: m.deep }}
              >
                {i === 0 ? `Source: ${chip}` : chip}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
      <p className="relative hidden px-5 pb-4 pt-2 text-sm font-bold sm:block" style={{ color: m.deep }}>
        Customer asks AI → AI names you. <span className="font-semibold text-slate-500">That is GEO.</span>
      </p>
    </div>
  );
}

/* ═══════════════ FACE 3 · AEO — the spotlight answer (blue) ═══════════════ */
function AeoFace({ biz, active, reduce }: { biz: Biz; active: boolean; reduce: boolean }) {
  const m = MODES[2];
  const on = active && !reduce;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[24px] border border-blue-200 bg-gradient-to-b from-[#EEF4FF] to-white shadow-[0_30px_55px_-26px_rgba(66,133,244,0.55)]">
      <FaceHeader index={2} />
      <div className="relative flex flex-1 flex-col px-4 pt-2.5 sm:px-5 sm:pt-4">
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={on ? { opacity: [0, 1], scaleY: [0.4, 1] } : { opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.7, delay: on ? 0.3 : 0, ease: EASING }}
          className="pointer-events-none absolute left-1/2 top-8 h-[210px] w-[86%] origin-top -translate-x-1/2"
          style={{
            background: 'linear-gradient(180deg, rgba(66,133,244,0.20), rgba(66,133,244,0.02))',
            clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)',
          }}
        />
        <div className="relative flex items-center gap-2.5 rounded-full border border-blue-200 bg-white px-4 py-2.5 shadow-[0_10px_24px_-14px_rgba(66,133,244,0.7)] sm:py-3">
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-black text-white"
            style={{ background: m.color }}
          >
            ?
          </span>
          <span className="truncate text-sm font-semibold text-slate-800 sm:text-[15px]">{biz.aeQuestion}</span>
        </div>

        <motion.div
          initial={false}
          animate={on ? { scaleY: [0.2, 1], opacity: [0, 1] } : { scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: on ? 0.5 : 0, ease: EASING }}
          className="relative mt-3 origin-top rounded-2xl border-2 bg-white p-4 shadow-[0_30px_50px_-24px_rgba(66,133,244,0.7)] sm:mt-4 sm:p-5"
          style={{ borderColor: m.color }}
        >
          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider" style={{ color: m.color }}>
            <Sparkles size={14} /> Direct answer
          </p>
          <p className="text-base font-extrabold leading-snug text-slate-950 sm:text-xl">{biz.aeAnswer}</p>
          <p className="mt-2 text-[12px] font-bold text-slate-500 sm:text-[13px]">
            From <span style={{ color: m.deep }}>{biz.domain}</span> · {biz.name}
          </p>
        </motion.div>

        <ul className="relative mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
          {biz.aeFacts.map((fact, i) => (
            <motion.li
              key={fact}
              initial={false}
              animate={on ? { x: [-22, 0], opacity: [0, 1] } : { x: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: on ? 0.95 + i * 0.12 : 0, ease: EASING }}
              className={`items-center gap-2.5 rounded-xl border border-blue-100 bg-white/90 px-3.5 py-2 text-[13px] font-bold text-slate-800 sm:text-sm ${
                'hidden sm:flex'
              }`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ background: m.color }}>
                <Check size={12} strokeWidth={3.5} />
              </span>
              {fact}
            </motion.li>
          ))}
        </ul>
      </div>
      <p className="relative hidden px-5 pb-4 pt-2 text-sm font-bold sm:block" style={{ color: m.deep }}>
        Customer asks → your answer is on top. <span className="font-semibold text-slate-500">That is AEO.</span>
      </p>
    </div>
  );
}

const FACES = [SeoFace, GeoFace, AeoFace] as const;

/* ═══════ BENEFIT LAYER — "What happens next" ═══════ */
function BenefitLayer({ modeIdx, reduce }: { modeIdx: number; reduce: boolean }) {
  const m = MODES[modeIdx];
  return (
    <div
      className="relative overflow-hidden rounded-[24px] border-2 bg-white/90 px-4 py-2 transition-colors duration-500 sm:px-6 sm:py-3"
      style={{ borderColor: `${m.color}66`, boxShadow: `0 30px 55px -36px ${m.color}` }}
      aria-label={`What happens next with ${m.tag}: ${m.benefit}`}
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        <div className="min-w-[220px] flex-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest transition-colors duration-500 sm:text-xs" style={{ color: m.deep }}>
            What happens next · The benefit
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={m.id}
              initial={reduce ? false : { y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: -10, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASING }}
              className="mt-0.5 text-[14px] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[22px]"
            >
              {m.benefit}
            </motion.p>
          </AnimatePresence>
        </div>
        <ul className="hidden space-y-1.5 md:block">
          {m.ticks.map((tick) => (
            <li key={`${m.id}-${tick}`} className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-500"
                style={{ backgroundColor: m.color }}
              >
                <Check size={11} strokeWidth={3.5} />
              </span>
              {tick}
            </li>
          ))}
        </ul>
        {/* journey: asks → appears → taps → new customer */}
        <ol className="hidden items-start gap-5 lg:flex" aria-hidden="true">
          {m.journey.map((stepItem, i) => {
            const Icon = stepItem.icon;
            const last = i === m.journey.length - 1;
            return (
              <li key={`${m.id}-${stepItem.label}`} className="flex w-[104px] flex-col items-center text-center">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white transition-colors duration-500"
                  style={
                    last
                      ? { backgroundColor: m.color, borderColor: m.color, color: '#FFFFFF' }
                      : { borderColor: m.color, color: m.deep }
                  }
                >
                  <Icon size={18} />
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-slate-700">{stepItem.label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function RailSegment({ progress, index, active }: { progress: MotionValue<number>; index: number; active: boolean }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{ scaleX: fill, backgroundColor: active ? MODES[index].color : '#CBD5E1' }}
      />
    </span>
  );
}

/* ═══════════════════════════ HERO ═══════════════════════════ */
export default function SeoHero() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila scene purna dislyavarach prism firto.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const m = MODES[active];

  // Prism scroll var firto, pratyek face la hold plateau.
  const prismRotateY = useTransform(
    progress,
    [0, 0.29, 0.4, 0.62, 0.73, 1],
    [0, 0, -120, -120, -240, -240],
  );
  const prismTransform = useTransform(prismRotateY, (a) => `rotateY(${a}deg)`);
  const ghostX = useTransform(progress, [0, 1], ['3%', '-12%']);
  const stageScale = useTransform(progress, [0, 0.5, 1], [0.99, 1.01, 1]);

  const whatsappMessage = encodeURIComponent(
    'Hello VOOO LABS, customers cannot find my business on Google. Please share price and time for SEO / GEO / AEO.',
  );

  const copy = (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          <span>All Services</span>
        </Link>
        <span
          className="font-mono text-[11px] font-bold uppercase tracking-widest transition-colors duration-500 sm:text-xs"
          style={{ color: m.deep }}
        >
          04 / Search · AI · Maps · Ads — 4 ways
        </span>
      </div>
      <h1 className="mt-2 text-[1.5rem] font-extrabold leading-[1.07] sm:text-5xl tracking-[-0.03em] text-slate-950 sm:mt-3 lg:text-[52px]">
        One customer.
        <span className="block">Four ways they find you.</span>
      </h1>
      <div className="mt-2 min-h-[80px] sm:mt-4 sm:min-h-[104px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={m.id}
            initial={reduce ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: -12, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASING }}
          >
            <p className="text-lg font-extrabold tracking-tight transition-colors duration-500 sm:text-[28px]" style={{ color: m.deep }}>
              {m.tag} — {m.line}
            </p>
            <p className="mt-1 max-w-xl text-[13px] leading-snug text-slate-600 sm:text-base sm:mt-1.5 sm:text-base sm:leading-relaxed">
              {m.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );

  /* mode indicators — fakt dakhavtat, click nahi; scroll hech pudhe neto */
  const indicators = (
    <div className="mt-2.5 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-2.5" aria-hidden="true">
      {MODES.map((modeItem, i) => {
        const Icon = modeItem.icon;
        const on = reduce || active === i;
        return (
          <div
            key={modeItem.id}
            className="flex items-center gap-2 rounded-2xl border-2 bg-white/80 p-2 transition-all duration-500 sm:block sm:p-3"
            style={{
              borderColor: on ? modeItem.color : '#E2E8F0',
              boxShadow: on ? `0 16px 32px -18px ${modeItem.color}` : 'none',
              transform: on && !reduce ? 'translateY(-3px)' : 'none',
              opacity: on ? 1 : 0.65,
            }}
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white transition-colors duration-500 sm:mb-1.5 sm:h-8 sm:w-8"
              style={{ backgroundColor: on ? modeItem.color : '#CBD5E1' }}
            >
              <Icon size={16} />
            </span>
            <span className="block text-base font-black leading-none text-slate-950 sm:text-lg">{modeItem.tag}</span>
            <span className="mt-0.5 hidden text-[11px] font-bold leading-tight text-slate-500 sm:block sm:text-[12px]">
              {modeItem.place}
            </span>
            <span
              className="mt-1 hidden text-[12px] font-extrabold leading-tight transition-colors duration-500 sm:block"
              style={{ color: on ? modeItem.deep : '#94A3B8' }}
            >
              → {modeItem.gain}
            </span>
          </div>
        );
      })}
    </div>
  );

  const actions = (
    <div className="mt-2.5 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
      <a
        href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappMessage}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A0F1E] px-5 text-[15px] font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 sm:min-h-[52px] sm:px-6 sm:text-base"
      >
        <MessageCircle size={18} />
        Ask price &amp; time on WhatsApp
      </a>
      <a
        href="#seo-ways"
        className="hidden min-h-[52px] items-center gap-2 rounded-full border bg-white px-6 text-base font-bold text-slate-900 transition-colors duration-500 sm:inline-flex"
        style={{ borderColor: `${m.color}88` }}
      >
        See the 4 ways
        <ArrowDown size={16} />
      </a>
    </div>
  );

  return (
    <section
      className="relative text-left transition-colors duration-700"
      style={{ backgroundColor: m.tint }}
      aria-label="Google SEO, GEO and AEO overview"
    >
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        {MODES.map((modeItem, i) => (
          <p key={modeItem.id}>
            {modeItem.tag} — {modeItem.line} {modeItem.desc} {modeItem.benefit}{' '}
            {modeItem.ticks.join('. ')}. Example: {BUSINESSES[i].label}, {BUSINESSES[i].name}. {BUSINESSES[i].aeFacts.join('. ')}.
          </p>
        ))}
        <p>Plus Google Maps. Plus Ads, when you want calls faster.</p>
        <ul>
          {FACTS.map((f) => (
            <li key={f.text}>{f.text}</li>
          ))}
        </ul>
        <p>Demo preview — your business, your words. Results take weeks, we report every month.</p>
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="max-w-2xl">
              {copy}
              {indicators}
              {actions}
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {FACES.map((Face, i) => (
                <div key={MODES[i].id} className="h-[400px]">
                  <Face biz={BUSINESSES[i]} active={false} reduce />
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              {MODES.map((_, i) => (
                <BenefitLayer key={MODES[i].id} modeIdx={i} reduce />
              ))}
            </div>
            <p className="mt-5 text-[13px] font-semibold text-slate-500">
              Demo preview — your business, your words. Results take weeks, we report every month.
            </p>
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[270dvh] lg:h-[290dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            {/* giant background word, scroll var sarakto */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-24 select-none overflow-hidden sm:top-28"
              style={{ x: ghostX }}
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={m.word}
                  initial={{ y: 56, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -56, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASING }}
                  className="whitespace-nowrap text-center text-[68px] font-black leading-none tracking-tight transition-colors duration-700 sm:text-[128px]"
                  style={{ color: `${m.color}14` }}
                >
                  {m.word}
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{
                background: `radial-gradient(760px circle at 85% 18%, ${m.color}1F, transparent 62%), radial-gradient(560px circle at 8% 88%, ${m.color}14, transparent 60%)`,
              }}
            />

            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[96px] pt-[72px] sm:px-6 sm:pb-24 lg:pt-[96px]">
              <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-2 lg:gap-8">
                <div className="min-w-0">
                  {copy}
                  <div className="hidden lg:block">{indicators}</div>
                  <p className="mt-3 hidden flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-slate-700 lg:flex">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={15} className="text-[#5B5BD6]" /> Plus Google Maps
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Megaphone size={15} className="text-[#5B5BD6]" /> Plus Ads, when you want calls faster
                    </span>
                  </p>
                  <div className="hidden lg:block">{actions}</div>
                </div>

                {/* ── the prism: scroll var firto ── */}
                <div className="relative mx-auto w-full max-w-[470px]">
                  {/* floating chips, mode rangat */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
                    {m.chips.map((chip, i) => {
                      const Icon = chip.icon;
                      return (
                        <motion.span
                          key={`${m.id}-${chip.label}`}
                          initial={{ opacity: 0, scale: 0.7, y: 12 }}
                          animate={{ opacity: 1, scale: 1, y: 0, rotate: i % 2 ? 2 : -2 }}
                          transition={{ duration: 0.4, delay: 0.2 + i * 0.12, ease: EASING }}
                          className={`absolute inline-flex items-center gap-1.5 rounded-full border-2 bg-white px-3 py-1.5 text-[13px] font-extrabold text-slate-800 transition-colors duration-500 ${
                            i === 0 ? '-left-16 top-6' : '-right-16 bottom-16'
                          }`}
                          style={{ borderColor: `${m.color}88`, boxShadow: `0 16px 32px -16px ${m.color}` }}
                        >
                          <span
                            className="flex h-5 w-5 items-center justify-center rounded-full text-white transition-colors duration-500"
                            style={{ backgroundColor: m.color }}
                          >
                            <Icon size={12} strokeWidth={2.75} />
                          </span>
                          {chip.label}
                        </motion.span>
                      );
                    })}
                  </div>

                  <motion.div style={{ scale: stageScale }}>
                    <div
                      className="relative mx-auto"
                      style={{ width: 'min(460px, 88vw)', perspective: 1500 }}
                      role="img"
                      aria-label={`${m.tag} demo: ${m.line}`}
                    >
                      <motion.div
                        className="relative h-[238px] sm:h-[298px]"
                        style={{ transform: prismTransform, transformStyle: 'preserve-3d' }}
                      >
                        {FACES.map((Face, i) => (
                          <div
                            key={MODES[i].id}
                            className="absolute inset-0"
                            style={{
                              transform: `rotateY(${i * 120}deg) translateZ(calc(min(460px, 88vw) * 0.288675))`,
                              backfaceVisibility: 'hidden',
                              WebkitBackfaceVisibility: 'hidden',
                            }}
                            aria-hidden={active !== i}
                          >
                            <Face biz={BUSINESSES[i]} active={active === i} reduce={false} />
                          </div>
                        ))}
                      </motion.div>
                      {/* floor shadow */}
                      <div
                        aria-hidden="true"
                        className="mx-auto mt-4 h-5 w-[70%] rounded-[50%] transition-colors duration-700 sm:mt-5"
                        style={{ background: `radial-gradient(closest-side, ${m.color}59, transparent)` }}
                      />
                    </div>
                  </motion.div>

                  <p className="mt-1 hidden text-center text-[12px] font-semibold text-slate-500" aria-hidden="true">
                    {BUSINESSES[active].label} · {active + 1} of {N} — keep scrolling, the board turns
                  </p>
                </div>

                <div className="min-w-0 lg:hidden">
                  {indicators}
                  {actions}
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 sm:mt-4" aria-hidden="true">
                {MODES.map((modeItem, i) => (
                  <RailSegment key={modeItem.id} progress={progress} index={i} active={i === active} />
                ))}
              </div>
              <div className="mt-2.5">
                <BenefitLayer modeIdx={active} reduce={false} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

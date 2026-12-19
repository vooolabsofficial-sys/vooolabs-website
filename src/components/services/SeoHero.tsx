import { useCallback, useEffect, useRef, useState } from 'react';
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
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileBarChart2,
  Hand,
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
      { icon: Star, label: 'Seen first' },
      { icon: Phone, label: 'One-tap call' },
      { icon: Navigation, label: 'Directions' },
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
      { icon: Sparkles, label: 'Trusted answer' },
      { icon: ShieldCheck, label: 'Trust up' },
      { icon: UserCheck, label: 'Chosen' },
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
      { icon: Sparkles, label: 'On top' },
      { icon: ShieldCheck, label: 'Feels sure' },
      { icon: MessageCircle, label: 'Ready to talk' },
    ],
  },
] as const;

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

function useTyped(text: string, active: boolean, reduce: boolean) {
  const [count, setCount] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce || !active) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const t = window.setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          window.clearInterval(t);
          return c;
        }
        return c + 1;
      });
    }, 38);
    return () => window.clearInterval(t);
  }, [text, active, reduce]);
  return text.slice(0, count);
}

/* ═══════════════ FACE 1 · SEO — the Google ladder (orange) ═══════════════ */
function SeoFace({ biz, active, reduce }: { biz: Biz; active: boolean; reduce: boolean }) {
  const m = MODES[0];
  const typed = useTyped(biz.search, active, reduce);
  const done = typed.length >= biz.search.length;
  const on = active && !reduce;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-orange-200 bg-gradient-to-b from-[#FFF7EE] to-white">
      <div className="flex items-center justify-between px-5 py-3 text-white" style={{ background: `linear-gradient(100deg, ${m.deep}, ${m.color})` }}>
        <span className="text-base font-black tracking-tight">
          SEO <span className="ml-1 text-[13px] font-bold text-white/85">Google Search</span>
        </span>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Demo preview</span>
      </div>

      <div className="relative flex-1 px-5 pt-4">
        {/* search bar */}
        <div className="flex items-center gap-2.5 rounded-full border border-orange-200 bg-white px-4 py-3 shadow-[0_10px_24px_-14px_rgba(249,115,22,0.7)]">
          <Search size={17} className="shrink-0" style={{ color: m.color }} />
          <span className="min-h-[20px] text-[15px] font-semibold text-slate-800">
            {typed}
            {on && !done && <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse align-middle" style={{ background: m.color }} />}
          </span>
          <span className="ml-auto flex gap-1" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
          </span>
        </div>

        {/* ladder */}
        <div className="relative mt-4">
          {/* route line up the ladder */}
          <svg aria-hidden="true" className="absolute -left-1 top-0 h-full w-6" viewBox="0 0 24 220" fill="none" preserveAspectRatio="none">
            <motion.path
              d="M12 216 C 4 160, 20 120, 12 66 C 8 40, 12 22, 12 8"
              stroke={m.color}
              strokeWidth="2.5"
              strokeDasharray="5 6"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: active ? 1 : 0 }}
              transition={{ duration: 1.1, delay: on ? 0.7 : 0, ease: 'easeOut' }}
            />
          </svg>

          <div className="pl-6">
            {/* your business — climbs to #1 */}
            <motion.div
              initial={false}
              animate={on ? { y: [86, 0], scale: [0.94, 1.02, 1], opacity: [0.4, 1] } : { y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.95, delay: on ? 0.75 : 0, ease: EASING, times: [0, 0.8, 1] }}
              className="relative rounded-2xl border-2 bg-white p-4 shadow-[0_26px_44px_-20px_rgba(249,115,22,0.65)]"
              style={{ borderColor: m.color }}
            >
              <motion.span
                initial={false}
                animate={on ? { scale: [0, 1.35, 1], rotate: [-14, 4, 0] } : { scale: 1 }}
                transition={{ duration: 0.55, delay: on ? 1.55 : 0, ease: EASING }}
                className="absolute -right-2 -top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-black text-white shadow-lg"
                style={{ background: m.color }}
              >
                <TrendingUp size={13} /> #1
              </motion.span>
              <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-500">
                <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black text-white" style={{ background: m.color }}>
                  {biz.name.charAt(0)}
                </span>
                {biz.domain}
              </div>
              <p className="mt-1.5 text-lg font-extrabold leading-snug text-slate-950">{biz.name}</p>
              <p className="mt-0.5 flex items-center gap-1" aria-label="Rated by customers">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.span
                    key={i}
                    initial={false}
                    animate={on ? { scale: [0, 1.4, 1], opacity: [0, 1] } : { scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: on ? 1.6 + i * 0.09 : 0 }}
                  >
                    <Star size={15} fill={m.color} style={{ color: m.color }} />
                  </motion.span>
                ))}
                <span className="ml-1.5 inline-flex items-center gap-1 text-[13px] font-bold text-slate-600">
                  <MapPin size={13} style={{ color: m.color }} /> Near you
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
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
                      animate={on ? { y: [14, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
                      transition={{ duration: 0.45, delay: on ? 1.85 + i * 0.12 : 0, ease: EASING }}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold text-white"
                      style={{ background: i === 1 ? '#0A0F1E' : m.color }}
                    >
                      <Icon size={13} /> {b.label}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>

            {/* competitors sink behind */}
            {biz.competitors.map((c, i) => (
              <motion.div
                key={c}
                initial={false}
                animate={on ? { y: [-30, 0], opacity: [0.85, 0.5], scale: [1, 0.97 - i * 0.02] } : { y: 0, opacity: 0.5 }}
                transition={{ duration: 0.8, delay: on ? 0.8 + i * 0.1 : 0, ease: EASING }}
                className="mt-2.5 origin-top rounded-2xl border border-slate-200 bg-white p-3.5"
              >
                <p className="text-sm font-bold text-slate-500">{c}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <p className="px-5 pb-4 pt-2 text-sm font-bold" style={{ color: m.deep }}>
        Customer searches → you are first. <span className="font-semibold text-slate-500">That is SEO.</span>
      </p>
    </div>
  );
}

/* ═══════════════ FACE 2 · GEO — the AI orbit (purple) ═══════════════ */
function GeoFace({ biz, active, reduce }: { biz: Biz; active: boolean; reduce: boolean }) {
  const m = MODES[1];
  const on = active && !reduce;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-purple-200 bg-gradient-to-b from-[#F5F0FF] to-white">
      <div className="flex items-center justify-between px-5 py-3 text-white" style={{ background: `linear-gradient(100deg, ${m.deep}, ${m.color})` }}>
        <span className="text-base font-black tracking-tight">
          GEO <span className="ml-1 text-[13px] font-bold text-white/85">AI Answers</span>
        </span>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Demo preview</span>
      </div>

      <div className="relative flex-1 px-5 pt-4">
        {/* orbit rings behind */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={on ? { rotate: 360 } : { rotate: 0 }}
            transition={on ? { duration: 26, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
            className="relative h-[300px] w-[300px] rounded-full border border-dashed border-purple-300/70"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full" style={{ background: m.color }} />
            <span className="absolute bottom-6 right-3 h-2 w-2 rounded-full bg-[#F97316]" />
            <span className="absolute left-4 top-16 h-2 w-2 rounded-full bg-[#4285F4]" />
          </motion.div>
          <motion.div
            animate={on ? { rotate: -360 } : { rotate: 0 }}
            transition={on ? { duration: 18, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
            className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-200"
          >
            <span className="absolute -bottom-1 left-1/3 h-2.5 w-2.5 rounded-full bg-[#5B5BD6]" />
          </motion.div>
        </div>

        <div className="relative">
          {/* customer question */}
          <motion.div
            initial={false}
            animate={on ? { x: [46, 0], opacity: [0, 1] } : { x: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: on ? 0.25 : 0, ease: EASING }}
            className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-[#0A0F1E] px-4 py-3 text-[15px] font-semibold leading-snug text-white shadow-lg"
          >
            {biz.aiQuestion}
          </motion.div>

          {/* AI orb + thinking */}
          <div className="mt-4 flex items-center gap-3">
            <motion.span
              animate={on ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={on ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-[0_14px_28px_-10px_rgba(124,58,237,0.8)]"
              style={{ background: `radial-gradient(circle at 32% 28%, #A78BFA, ${m.color} 62%, ${m.deep})` }}
            >
              <Bot size={21} />
            </motion.span>
            <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color: m.deep }}>
              AI is thinking
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={on ? { y: [0, -5, 0], opacity: [0.35, 1, 0.35] } : { y: 0, opacity: 1 }}
                  transition={on ? { duration: 0.9, repeat: Infinity, delay: i * 0.16 } : { duration: 0 }}
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: m.color }}
                />
              ))}
            </span>
          </div>

          {/* AI answer */}
          <motion.div
            initial={false}
            animate={on ? { y: [26, 0], opacity: [0, 1], scale: [0.96, 1] } : { y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: on ? 1.15 : 0, ease: EASING }}
            className="mt-3 max-w-[94%] rounded-2xl rounded-bl-md border-2 bg-white/95 p-4 shadow-[0_26px_44px_-22px_rgba(124,58,237,0.65)] backdrop-blur"
            style={{ borderColor: m.color }}
          >
            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider" style={{ color: m.color }}>
              <Sparkles size={14} /> AI answer
            </p>
            <p className="text-[15px] leading-relaxed text-slate-800">
              <span className="relative inline-block rounded-md px-1 font-extrabold text-slate-950">
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={on ? { scaleX: [0, 1] } : { scaleX: 1 }}
                  transition={{ duration: 0.6, delay: on ? 1.7 : 0, ease: EASING }}
                  className="absolute inset-0 origin-left rounded-md bg-[#DDD0FD]"
                />
                <span className="relative">{biz.name}</span>
              </span>{' '}
              {biz.aiAnswer}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[biz.domain, 'Prices & timings', 'WhatsApp'].map((chip, i) => (
                <motion.span
                  key={chip}
                  initial={false}
                  animate={on ? { y: [12, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: on ? 2.05 + i * 0.13 : 0, ease: EASING }}
                  className="rounded-full px-2.5 py-1 text-[12px] font-bold"
                  style={{ background: m.soft, color: m.deep }}
                >
                  {i === 0 ? `Source: ${chip}` : chip}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <p className="px-5 pb-4 pt-2 text-sm font-bold" style={{ color: m.deep }}>
        Customer asks AI → AI names you. <span className="font-semibold text-slate-500">That is GEO.</span>
      </p>
    </div>
  );
}

/* ═══════════════ FACE 3 · AEO — the spotlight answer (blue) ═══════════════ */
function AeoFace({ biz, active, reduce }: { biz: Biz; active: boolean; reduce: boolean }) {
  const m = MODES[2];
  const typed = useTyped(biz.aeQuestion, active, reduce);
  const done = typed.length >= biz.aeQuestion.length;
  const on = active && !reduce;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-blue-200 bg-gradient-to-b from-[#EEF4FF] to-white">
      <div className="flex items-center justify-between px-5 py-3 text-white" style={{ background: `linear-gradient(100deg, ${m.deep}, ${m.color})` }}>
        <span className="text-base font-black tracking-tight">
          AEO <span className="ml-1 text-[13px] font-bold text-white/85">Direct Answer</span>
        </span>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Demo preview</span>
      </div>

      <div className="relative flex-1 px-5 pt-4">
        {/* spotlight cone */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={on ? { opacity: [0, 1], scaleY: [0.4, 1] } : { opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.8, delay: on ? 0.55 : 0, ease: EASING }}
          className="pointer-events-none absolute left-1/2 top-10 h-[240px] w-[86%] origin-top -translate-x-1/2"
          style={{
            background: 'linear-gradient(180deg, rgba(66,133,244,0.20), rgba(66,133,244,0.02))',
            clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)',
          }}
        />

        <div className="relative">
          {/* question */}
          <div className="flex items-center gap-2.5 rounded-full border border-blue-200 bg-white px-4 py-3 shadow-[0_10px_24px_-14px_rgba(66,133,244,0.7)]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-black text-white" style={{ background: m.color }}>
              ?
            </span>
            <span className="min-h-[20px] text-[15px] font-semibold text-slate-800">
              {typed}
              {on && !done && <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse align-middle" style={{ background: m.color }} />}
            </span>
          </div>

          {/* answer box unfolds */}
          <motion.div
            initial={false}
            animate={on ? { scaleY: [0, 1], opacity: [0, 1] } : { scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: on ? 1.05 : 0, ease: EASING }}
            className="mt-5 origin-top rounded-2xl border-2 bg-white p-5 shadow-[0_30px_50px_-24px_rgba(66,133,244,0.7)]"
            style={{ borderColor: m.color }}
          >
            <p className="mb-2 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider" style={{ color: m.color }}>
              <Sparkles size={14} /> Direct answer
            </p>
            <p className="text-xl font-extrabold leading-snug text-slate-950">{biz.aeAnswer}</p>
            <p className="mt-2.5 text-[13px] font-bold text-slate-500">
              From <span style={{ color: m.deep }}>{biz.domain}</span> · {biz.name}
            </p>
          </motion.div>

          {/* tick facts */}
          <ul className="mt-4 space-y-2">
            {biz.aeFacts.map((fact, i) => (
              <motion.li
                key={fact}
                initial={false}
                animate={on ? { x: [-26, 0], opacity: [0, 1] } : { x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: on ? 1.75 + i * 0.16 : 0, ease: EASING }}
                className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-white/90 px-3.5 py-2.5 text-sm font-bold text-slate-800"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ background: m.color }}>
                  <Check size={12} strokeWidth={3.5} />
                </span>
                {fact}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <p className="px-5 pb-4 pt-2 text-sm font-bold" style={{ color: m.deep }}>
        Customer asks → your answer is on top. <span className="font-semibold text-slate-500">That is AEO.</span>
      </p>
    </div>
  );
}

const FACES = [SeoFace, GeoFace, AeoFace] as const;

/* ═══════ BENEFIT LAYER — "What happens next" journey ═══════ */
function BenefitJourney({ modeIdx, reduce }: { modeIdx: number; reduce: boolean }) {
  const m = MODES[modeIdx];
  return (
    <div
      className="relative mt-12 overflow-hidden rounded-[28px] border-2 bg-white/85 p-5 backdrop-blur transition-colors duration-700 sm:p-7"
      style={{ borderColor: `${m.color}66`, boxShadow: `0 34px 64px -36px ${m.color}` }}
      aria-label={`What happens next with ${m.tag}: ${m.benefit}`}
    >
      {/* soft mode-colour wash in the corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: `${m.color}2B` }}
      />

      <div className="relative flex flex-wrap items-start justify-between gap-x-10 gap-y-4">
        <div className="min-w-[260px] flex-1">
          <p
            className="font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-500"
            style={{ color: m.deep }}
          >
            What happens next · The benefit
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={m.id}
              initial={reduce ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: -12, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASING }}
              className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[32px]"
            >
              {m.benefit}
            </motion.p>
          </AnimatePresence>
        </div>
        <ul className="space-y-2 pt-1">
          {m.ticks.map((tick, i) => (
            <motion.li
              key={`${m.id}-${tick}`}
              initial={reduce ? false : { x: 22, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : 0.15 + i * 0.14, ease: EASING }}
              className="flex items-center gap-2.5 text-[15px] font-bold text-slate-800"
            >
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-500"
                style={{ backgroundColor: m.color }}
              >
                <Check size={13} strokeWidth={3.5} />
              </span>
              {tick}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* the living path: asks → appears → taps → new customer */}
      <div className="relative mt-8">
        {/* track + progress + travelling dot (desktop / tablet) */}
        <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-1 -translate-y-1/2 rounded-full bg-slate-200 sm:block">
          <motion.div
            key={`progress-${m.id}`}
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduce ? 0 : 2.6, delay: reduce ? 0 : 0.35, ease: 'easeInOut' }}
            className="h-full w-full origin-left rounded-full transition-colors duration-500"
            style={{ backgroundColor: m.color }}
          />
        </div>
        {!reduce && (
          <motion.span
            key={`dot-${m.id}`}
            aria-hidden="true"
            initial={{ left: '12.5%', opacity: 0 }}
            animate={{ left: '87.5%', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.6, delay: 0.35, ease: 'easeInOut', opacity: { duration: 2.6, delay: 0.35, times: [0, 0.08, 0.9, 1] } }}
            className="absolute top-6 z-10 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-lg sm:block"
            style={{ backgroundColor: m.color, boxShadow: `0 6px 18px -4px ${m.color}` }}
          />
        )}

        <ol className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
          {m.journey.map((stepItem, i) => {
            const Icon = stepItem.icon;
            const last = i === m.journey.length - 1;
            return (
              <motion.li
                key={`${m.id}-${stepItem.label}`}
                initial={reduce ? false : { y: 24, opacity: 0, scale: 0.85 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 17,
                  delay: reduce ? 0 : 0.35 + i * 0.85,
                }}
                className="flex flex-col items-center text-center"
              >
                <span className="relative">
                  {last && !reduce && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.7, opacity: 0.55 }}
                      animate={{ scale: 1.65, opacity: 0 }}
                      transition={{ duration: 1.1, delay: 0.35 + i * 0.85 + 0.25, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: `${m.color}55` }}
                    />
                  )}
                  <span
                    className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white transition-colors duration-500"
                    style={
                      last
                        ? { backgroundColor: m.color, borderColor: m.color, color: '#FFFFFF', boxShadow: `0 16px 30px -12px ${m.color}` }
                        : { borderColor: m.color, color: m.deep, boxShadow: `0 12px 24px -14px ${m.color}` }
                    }
                  >
                    <Icon size={21} />
                  </span>
                </span>
                <span
                  className="mt-2.5 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors duration-500"
                  style={{ color: m.deep }}
                >
                  Step {i + 1}
                </span>
                <span className={`mt-0.5 max-w-[190px] text-sm leading-snug sm:text-[15px] ${last ? 'font-extrabold text-slate-950' : 'font-bold text-slate-700'}`}>
                  {stepItem.label}
                </span>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ═══════════════════════════ HERO ═══════════════════════════ */
export default function SeoHero() {
  const reduce = useReducedMotion() ?? false;
  const [bizIdx, setBizIdx] = useState(0);
  const [mode, setMode] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const biz = BUSINESSES[bizIdx];
  const m = MODES[mode];

  /* prism rotation — one motion value, spring-smoothed */
  const angle = useMotionValue(0);
  const smoothAngle = useSpring(angle, { stiffness: 64, damping: 15, mass: 0.9 });
  const prismRotate = useTransform(smoothAngle, (a) => `rotateY(${a}deg)`);

  /* mouse parallax tilt on the whole stage */
  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 90, damping: 16 });
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [4, -2]), { stiffness: 90, damping: 16 });
  const wordX = useSpring(useTransform(mx, [-0.5, 0.5], [26, -26]), { stiffness: 60, damping: 18 });
  /* floating chips drift with the mouse, opposite layer to the prism */
  const chipX = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 55, damping: 16 });
  const chipY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 55, damping: 16 });

  const goTo = useCallback(
    (next: number, spin = 0) => {
      const target = ((next % 3) + 3) % 3;
      const current = angle.get();
      const base = -target * 120 + spin * 360;
      const k = Math.round((current - base) / 360);
      angle.set(base + k * 360);
      setMode(target);
    },
    [angle]
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      angle.set(angle.get() - dir * 120);
      setMode((prev) => (((prev + dir) % 3) + 3) % 3);
    },
    [angle]
  );

  /* auto-rotate */
  useEffect(() => {
    if (reduce || paused || dragging) return;
    const t = window.setInterval(() => step(1), 5600);
    return () => window.clearInterval(t);
  }, [reduce, paused, dragging, step, mode]);

  /* drag to spin, with inertia + snap */
  const dragRef = useRef<{ startX: number; startAngle: number; lastX: number; lastT: number; vel: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    if (reduce) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startAngle: angle.get(), lastX: e.clientX, lastT: performance.now(), vel: 0 };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const now = performance.now();
    const dt = Math.max(now - d.lastT, 1);
    d.vel = ((e.clientX - d.lastX) / dt) * 16; // px per frame-ish
    d.lastX = e.clientX;
    d.lastT = now;
    angle.set(d.startAngle + (e.clientX - d.startX) * 0.42);
  };
  const onPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    if (!d) return;
    const projected = angle.get() + d.vel * 0.42 * 7; // inertia throw
    const snapped = Math.round(projected / 120) * 120;
    angle.set(snapped);
    setMode((((-snapped / 120) % 3) + 3) % 3);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const whatsappMessage = encodeURIComponent(
    'Hello VOOO LABS, customers cannot find my business on Google. Please share price and time for SEO / GEO / AEO.'
  );

  return (
    <section
      className="relative overflow-hidden pt-28 pb-14 text-left transition-colors duration-700 sm:pt-32 sm:pb-16"
      style={{ backgroundColor: m.tint }}
      aria-label="Google SEO, GEO and AEO overview"
    >
      {/* giant background word, morphs per mode */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-16 select-none overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={m.word}
            initial={reduce ? false : { y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: -70, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASING }}
            className="whitespace-nowrap text-center text-[92px] font-black leading-none tracking-tight sm:text-[170px]"
            style={{ color: `${m.color}14`, x: reduce ? 0 : wordX }}
          >
            {m.word}
          </motion.div>
        </AnimatePresence>
      </div>
      {/* soft colour glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-24 h-[420px] w-[420px] rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: `${m.color}26` }}
      />
      {/* dotted grid, tinted by the mode colour */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700"
        style={{
          color: `${m.color}30`,
          backgroundImage: 'radial-gradient(circle, currentColor 1.2px, transparent 1.4px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 90% 75% at 50% 38%, black 30%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 75% at 50% 38%, black 30%, transparent 78%)',
        }}
      />
      {/* slow drifting colour orbs */}
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { x: [0, 46, 0], y: [0, -30, 0] }}
        transition={reduce ? undefined : { duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-36 top-1/3 h-72 w-72 rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: `${m.color}1F` }}
      />
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { x: [0, -38, 0], y: [0, 26, 0] }}
        transition={reduce ? undefined : { duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[-90px] right-1/4 h-64 w-64 rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: `${m.color}24` }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <Link
          to="/services"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          <span>All Services</span>
        </Link>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-6">
          {/* ── LEFT ── */}
          <div>
            <span
              className="mb-3 block font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-500"
              style={{ color: m.deep }}
            >
              04 / SEO · GEO · AEO · Maps · Ads
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[56px]">
              One customer.
              <span className="block">Three places they ask.</span>
            </h1>

            {/* mode line morphs */}
            <div className="mt-5 min-h-[104px] sm:min-h-[112px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { y: -16, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASING }}
                >
                  <p className="text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: m.deep }}>
                    {m.tag} — {m.line}
                  </p>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{m.desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* three big mode tabs */}
            <div className="mt-4 grid grid-cols-3 gap-2.5" role="tablist" aria-label="SEO, GEO and AEO — pick one">
              {MODES.map((modeItem, i) => {
                const Icon = modeItem.icon;
                const active = mode === i;
                return (
                  <button
                    key={modeItem.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      goTo(i);
                      setPaused(true);
                    }}
                    className="relative overflow-hidden rounded-2xl border-2 p-3 text-left transition-all duration-500 sm:p-4"
                    style={{
                      borderColor: active ? modeItem.color : '#E2E8F0',
                      backgroundColor: active ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                      boxShadow: active ? `0 18px 36px -18px ${modeItem.color}` : 'none',
                      transform: active ? 'translateY(-3px)' : 'none',
                    }}
                  >
                    <span
                      className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl text-white transition-all duration-500"
                      style={{ backgroundColor: active ? modeItem.color : '#CBD5E1' }}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="block text-lg font-black leading-none text-slate-950">{modeItem.tag}</span>
                    <span className="mt-1 block text-[12px] font-bold leading-tight text-slate-500">{modeItem.place}</span>
                    <span
                      className="mt-1.5 block text-[12px] font-extrabold leading-tight transition-colors duration-500"
                      style={{ color: active ? modeItem.deep : '#94A3B8' }}
                    >
                      → {modeItem.gain}
                    </span>
                    {active && !reduce && !paused && (
                      <motion.span
                        key={`bar-${mode}-${bizIdx}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.6, ease: 'linear' }}
                        className="absolute bottom-0 left-0 h-1 w-full origin-left"
                        style={{ backgroundColor: modeItem.color }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-[#5B5BD6]" /> Plus Google Maps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Megaphone size={15} className="text-[#5B5BD6]" /> Plus Ads, when you want calls faster
              </span>
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {FACTS.map((f) => {
                const Icon = f.icon;
                return (
                  <span
                    key={f.text}
                    className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-[13px] font-bold text-slate-800 transition-colors duration-500"
                    style={{ borderColor: `${m.color}55` }}
                  >
                    <Icon size={14} style={{ color: m.color }} />
                    {f.text}
                  </span>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#0A0F1E] px-6 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={18} />
                Ask price &amp; time on WhatsApp
              </a>
              <a
                href="#seo-channels"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border bg-white px-6 text-base font-bold text-slate-900 transition-colors duration-500"
                style={{ borderColor: `${m.color}88` }}
              >
                See the 4 ways
                <ArrowDown size={16} />
              </a>
            </div>
          </div>

          {/* ── RIGHT — the prism ── */}
          <div
            ref={stageRef}
            onMouseMove={onMouseMove}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              mx.set(0);
              my.set(0);
              setPaused(false);
            }}
            className="relative"
          >
            {/* business selector */}
            <div className="relative z-30 mb-5 flex flex-wrap items-center justify-center gap-2" aria-label="See it for your business">
              <span className="w-full text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                See it for your business
              </span>
              {BUSINESSES.map((b, i) => (
                <button
                  key={b.id}
                  onClick={() => setBizIdx(i)}
                  className="min-h-[40px] rounded-full px-4 text-sm font-bold text-white shadow-md transition-all duration-500"
                  style={{
                    backgroundColor: bizIdx === i ? m.color : '#FFFFFF',
                    color: bizIdx === i ? '#FFFFFF' : '#334155',
                    border: `1.5px solid ${bizIdx === i ? m.color : '#E2E8F0'}`,
                    boxShadow: bizIdx === i ? `0 12px 24px -12px ${m.color}` : 'none',
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {/* floating visual chips around the prism, in the mode colour */}
            {!reduce && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{ x: chipX, y: chipY }}
              >
                {m.chips.map((chip, i) => {
                  const Icon = chip.icon;
                  const pos = [
                    'hidden lg:inline-flex left-0 top-[298px] lg:-left-12',
                    'inline-flex right-0 top-[212px] lg:top-[298px] lg:-right-12',
                    'hidden lg:inline-flex left-0 bottom-[190px] lg:-left-12',
                    'hidden lg:inline-flex right-0 bottom-[120px] lg:-right-12',
                  ][i];
                  return (
                    <motion.span
                      key={`${m.id}-${chip.label}`}
                      initial={{ opacity: 0, scale: 0.55, y: 16, rotate: i % 2 ? 5 : -5 }}
                      animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2, y: [0, -9, 0] }}
                      transition={{
                        opacity: { duration: 0.4, delay: 0.25 + i * 0.13 },
                        scale: { type: 'spring', stiffness: 300, damping: 16, delay: 0.25 + i * 0.13 },
                        rotate: { duration: 0.5, delay: 0.25 + i * 0.13 },
                        y: { duration: 3.6 + i * 0.55, repeat: Infinity, ease: 'easeInOut', delay: i * 0.45 },
                      }}
                      className={`absolute items-center gap-1.5 rounded-full border-2 bg-white/95 px-3 py-1.5 text-[13px] font-extrabold text-slate-800 backdrop-blur transition-colors duration-500 ${pos}`}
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
              </motion.div>
            )}

            {reduce ? (
              /* reduced motion: three still cards */
              <div className="space-y-3">
                {MODES.map((modeItem, i) => {
                  const Face = FACES[i];
                  return (
                    <div key={modeItem.id} className="h-[300px] overflow-hidden rounded-[26px] [&>*]:h-full">
                      <Face biz={biz} active={false} reduce />
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                <div
                  className="relative mx-auto touch-pan-y select-none"
                  style={{ width: 'min(500px, 88vw)', perspective: 1500, cursor: dragging ? 'grabbing' : 'grab' }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  role="img"
                  aria-label={`${m.tag} demo: ${m.line}`}
                >
                  <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}>
                    <motion.div
                      className="relative h-[562px] sm:h-[490px]"
                      style={{ transform: prismRotate, transformStyle: 'preserve-3d' }}
                    >
                      {FACES.map((Face, i) => (
                        <div
                          key={MODES[i].id}
                          className="absolute inset-0"
                          style={{
                            transform: `rotateY(${i * 120}deg) translateZ(calc(min(500px, 88vw) * 0.288675))`,
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                          aria-hidden={mode !== i}
                        >
                          <Face biz={biz} active={mode === i} reduce={false} />
                          {/* edge light */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-3 left-0 w-[3px] rounded-full opacity-70"
                            style={{ background: `linear-gradient(180deg, transparent, ${MODES[i].color}, transparent)` }}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-3 right-0 w-[3px] rounded-full opacity-70"
                            style={{ background: `linear-gradient(180deg, transparent, ${MODES[i].color}, transparent)` }}
                          />
                        </div>
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* floor shadow */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-7 h-7 w-[72%] rounded-[50%] blur-xl transition-colors duration-700"
                    style={{ backgroundColor: `${m.color}59` }}
                  />
                </div>

                {/* controls */}
                <div className="mt-3 flex items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      step(-1);
                      setPaused(true);
                    }}
                    aria-label="Previous"
                    className="flex h-11 w-11 items-center justify-center rounded-full border bg-white text-slate-800 shadow-md transition-all hover:-translate-x-0.5"
                    style={{ borderColor: `${m.color}66` }}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <div className="flex items-center gap-2" aria-hidden="true">
                    {MODES.map((modeItem, i) => (
                      <span
                        key={modeItem.id}
                        className="rounded-full transition-all duration-500"
                        style={{
                          width: mode === i ? 30 : 10,
                          height: 10,
                          backgroundColor: mode === i ? modeItem.color : '#CBD5E1',
                        }}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      step(1);
                      setPaused(true);
                    }}
                    aria-label="Next"
                    className="flex h-11 w-11 items-center justify-center rounded-full border bg-white text-slate-800 shadow-md transition-all hover:translate-x-0.5"
                    style={{ borderColor: `${m.color}66` }}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[13px] font-semibold text-slate-500">
                  <Hand size={14} style={{ color: m.color }} />
                  Drag the board to spin it — SEO, GEO, AEO.
                  <ArrowRight size={13} className="hidden" />
                </p>
              </>
            )}

            <p className="mt-2 text-center text-[13px] font-semibold text-slate-500">
              Demo preview — your business, your words. Results take weeks, we report every month.
            </p>
          </div>
        </div>

        {/* benefit layer: what happens next, per mode */}
        <BenefitJourney modeIdx={mode} reduce={reduce} />
      </div>
    </section>
  );
}

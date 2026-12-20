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
  CalendarClock,
  FileBarChart2,
  Gauge,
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

/**
 * Google SEO hero — scroll hech climb slider.
 * Drag/tab/auto nahi: scroll kela ki business Page 3 varun var chadhto,
 * pratyek page la hold plateau, mag Page 1 var call card yeto.
 * Fakt transform/opacity; active state fakt scene badalla tar.
 */

const ORANGE = '#F97316';
const EASING = [0.22, 1, 0.36, 1] as const;

const STAGES = [
  {
    id: 'page3',
    label: 'Page 3',
    sub: 'Nobody sees you',
    line: 'Page 3 — nobody sees you.',
    desc: 'Your business is on Google, but so far down that customers never reach it. They call whoever comes first.',
    query: 'best electronics shop near me',
    name: 'Your Electronics Shop',
    snippet: 'TVs, fridges, washing machines — prices, offers and directions in one tap.',
    rivals: ['Another electronics shop', 'City home appliances', 'Old listing, no photos'],
    speed: 'Slow page, left behind',
  },
  {
    id: 'page2',
    label: 'Page 2',
    sub: 'Climbing up',
    line: 'Page 2 — climbing up.',
    desc: 'We make your pages fast and clear, service by service. Google starts trusting you and pushes you up.',
    query: 'best dentist near me',
    name: 'Your Dental Clinic',
    snippet: 'Treatments, timings and appointment booking — clear before the first call.',
    rivals: ['Another dental clinic', 'City smile centre', 'Old listing, no timings'],
    speed: 'Getting faster…',
  },
  {
    id: 'page1',
    label: 'Page 1 · #1',
    sub: 'Seen first',
    line: 'Page 1 — seen first, called first.',
    desc: 'Now you are the first name customers see. The call, the WhatsApp and the visit come to you.',
    query: '12th science classes near me',
    name: 'Your Science Classes',
    snippet: 'Batches, fees and results — parents see everything before they visit.',
    rivals: ['Another coaching class', 'City science academy', 'Old listing, no fees'],
    speed: 'Fast on every phone',
  },
] as const;

const JOURNEY = [
  { icon: Search, label: 'Customer searches on Google' },
  { icon: TrendingUp, label: 'You appear first' },
  { icon: PhoneCall, label: 'Taps Call or WhatsApp' },
  { icon: Store, label: 'New customer at your door' },
] as const;

const FACTS = [
  { icon: CalendarClock, text: 'Takes weeks, not days' },
  { icon: ShieldCheck, text: 'No fake #1 guarantee' },
  { icon: FileBarChart2, text: 'Monthly honest report' },
] as const;

/* Competitor card: tumcha card var gela ki mage padto */
function RivalCard({
  climb,
  top,
  passAt,
  name,
}: {
  climb: MotionValue<number>;
  top: number;
  passAt: number;
  name: string;
}) {
  const opacity = useTransform(climb, [passAt, passAt + 0.16], [1, 0.32]);
  const y = useTransform(climb, [passAt, passAt + 0.16], [0, 12]);
  const scale = useTransform(climb, [passAt, passAt + 0.16], [1, 0.97]);
  return (
    <motion.div
      style={{ top, opacity, y, scale }}
      className="absolute left-0 right-0 rounded-2xl border border-slate-200 bg-white px-4 py-2.5"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="truncate text-[14px] font-semibold text-slate-500 sm:text-[15px]">{name}</p>
        <span className="flex shrink-0 gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={12} className="fill-slate-200 text-slate-200" />
          ))}
        </span>
      </div>
      <div className="mt-1.5 space-y-1.5">
        <div className="h-2 w-4/5 rounded-full bg-slate-100" />
        <div className="h-2 w-3/5 rounded-full bg-slate-100" />
      </div>
    </motion.div>
  );
}

/* Google results screen — scroll var tumcha card var chadhto */
function ClimbScreen({
  climb,
  stage,
  active,
}: {
  climb: MotionValue<number>;
  stage: (typeof STAGES)[number];
  active: number;
}) {
  const cardY = useTransform(climb, [0, 1], [132, 0]);
  const cardScale = useTransform(climb, [0, 1], [0.97, 1.015]);
  const badgeScale = useTransform(climb, [0.82, 0.94, 1], [0, 1.25, 1]);
  const actionsOpacity = useTransform(climb, [0.74, 0.92], [0.3, 1]);
  const speedScale = useTransform(climb, [0, 1], [0.16, 0.97]);
  const toastOpacity = useTransform(climb, [0.84, 0.97], [0, 1]);
  const toastY = useTransform(climb, [0.84, 0.97], [22, 0]);
  const glowOpacity = useTransform(climb, [0, 1], [0.35, 0.9]);

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* depth thar mage */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rotate-2 rounded-[28px] bg-indigo-500/20" />
      <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2.5 rotate-1 rounded-[28px] bg-orange-400/35" />
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-orange-300/50 blur-[70px]"
      />
      <span
        aria-hidden="true"
        className="absolute -top-4 left-6 z-20 hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-extrabold text-slate-800 shadow-xl ring-1 ring-orange-100 lg:inline-flex"
      >
        <MapPin size={14} className="text-[#EA580C]" /> Near you
      </span>

      <div
        className="relative rounded-[28px] bg-white p-3.5 shadow-2xl sm:p-5 shadow-orange-900/15 ring-1 ring-orange-100 sm:p-5"
        role="img"
        aria-label={`Demo preview: ${stage.name} on ${stage.label} of Google for “${stage.query}”`}
      >
        <div className="flex items-center gap-3" aria-hidden="true">
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <i className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <i className="h-2.5 w-2.5 rounded-full bg-orange-300" />
          </span>
          <span className="truncate rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-500">
            google.com/search
          </span>
          <span
            className={`ml-auto shrink-0 rounded-full px-3 py-1 text-xs font-extrabold transition-colors duration-500 ${
              active === 2 ? 'bg-[#F97316] text-white' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {stage.label}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-full border-2 border-orange-200 bg-orange-50/60 px-4 py-2.5" aria-hidden="true">
          <Search size={18} className="shrink-0 text-[#EA580C]" />
          <AnimatePresence mode="wait">
            <motion.span
              key={stage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASING }}
              className="truncate text-[15px] font-semibold text-slate-800 sm:text-base"
            >
              {stage.query}
            </motion.span>
          </AnimatePresence>
          <span className="ml-0.5 h-5 w-[2px] shrink-0 bg-[#F97316]" />
        </div>

        {/* results ladder */}
        <div className="relative mt-3 h-[232px] sm:h-[264px]" aria-hidden="true">
          {stage.rivals.map((name, i) => (
            <RivalCard key={`${stage.id}-${name}`} climb={climb} top={i * 56} passAt={[0.64, 0.4, 0.16][i]} name={name} />
          ))}

          <motion.div
            style={{ y: cardY, scale: cardScale }}
            className="absolute left-0 right-0 top-0 z-10 rounded-2xl border-2 border-[#F97316] bg-white px-4 py-3 shadow-[0_22px_44px_-18px_rgba(249,115,22,0.55)]"
          >
            <motion.span
              style={{ scale: badgeScale }}
              className="absolute -right-2 -top-3 flex items-center gap-1 rounded-full bg-[#F97316] px-2.5 py-1 text-xs font-black text-white shadow-lg shadow-orange-500/40"
            >
              <BadgeCheck size={13} /> #1
            </motion.span>
            <div className="flex items-center justify-between gap-3">
              <AnimatePresence mode="wait">
                <motion.p
                  key={stage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASING }}
                  className="truncate text-base font-extrabold text-slate-950 sm:text-lg"
                >
                  {stage.name}
                </motion.p>
              </AnimatePresence>
              <span className="flex shrink-0 gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={13} className="fill-[#F97316] text-[#F97316]" />
                ))}
              </span>
            </div>
            <p className="mt-1 line-clamp-1 text-sm leading-snug sm:line-clamp-2 text-slate-600">{stage.snippet}</p>
            <motion.div style={{ opacity: actionsOpacity }} className="mt-2.5 flex gap-2">
              <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F97316] py-2 text-sm font-extrabold text-white">
                <Phone size={14} /> Call
              </span>
              <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0A0F1E] py-2 text-sm font-extrabold text-white">
                <MessageCircle size={14} /> WhatsApp
              </span>
              <span className="hidden flex-1 items-center justify-center gap-1.5 rounded-full bg-orange-50 py-2 text-sm font-extrabold text-[#EA580C] ring-1 ring-orange-200 sm:inline-flex">
                <Navigation size={14} /> Directions
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ opacity: toastOpacity, y: toastY }}
            className="absolute bottom-0 left-0 right-0 z-10 flex items-center gap-3 rounded-2xl bg-[#0A0F1E] px-4 py-3 text-white shadow-xl"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F97316]">
              <MessageCircle size={19} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-extrabold">New enquiry on WhatsApp</span>
              <span className="block truncate text-sm text-slate-300">“Price and timing please” — from a Google search</span>
            </span>
            <span className="ml-auto hidden shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-orange-300 sm:block">
              Just now
            </span>
          </motion.div>
        </div>

        <div className="mt-3 flex items-center gap-3" aria-hidden="true">
          <Gauge size={18} className="shrink-0 text-[#EA580C]" />
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              style={{ scaleX: speedScale, backgroundColor: ORANGE }}
              className="h-full origin-left rounded-full"
            />
          </div>
          <span className="shrink-0 text-[13px] font-bold text-slate-600 sm:text-sm">{stage.speed}</span>
        </div>
        <p className="mt-1.5 hidden text-right text-[11px] sm:block font-semibold uppercase tracking-wider text-slate-400">
          Demo preview
        </p>
      </div>
    </div>
  );
}

function RailSegment({
  progress,
  index,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / 3, (index + 1) / 3], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? ORANGE : '#FDBA74' }}
      />
    </span>
  );
}

export default function GoogleSeoHero() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila scene purna dislyavarach climb suru.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  // Climb la pratyek page var hold plateau: Page 3 thambto, chadhto,
  // Page 2 thambto, chadhto, Page 1 thambto.
  const climb = useTransform(progress, [0, 0.24, 0.42, 0.58, 0.76, 1], [0, 0, 0.5, 0.5, 1, 1]);
  const staticClimb = useMotionValue(1);
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);

  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(2, Math.max(0, Math.floor(v * 3)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const stage = STAGES[active];

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want my business to show up first on Google. Please share price and time.',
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
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#EA580C] shadow-sm ring-1 ring-orange-200">
          <Search size={12} /> Google SEO
        </span>
      </div>
      <h1 className="mt-3 text-[27px] font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-[48px]">
        From Page 3 to the{' '}
        <span className="relative inline-block text-[#EA580C]">
          first call.
          <svg aria-hidden="true" viewBox="0 0 220 12" className="absolute -bottom-1.5 left-0 w-full">
            <path d="M3 9 C 60 2, 160 2, 217 8" fill="none" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
          </svg>
        </span>
      </h1>
      <div className="mt-3 min-h-[62px] sm:mt-3 sm:min-h-[96px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASING }}
          >
            <p className="text-lg font-extrabold tracking-tight text-[#EA580C] sm:text-[26px]">{stage.line}</p>
            <p className="mt-1 max-w-xl text-[14px] leading-snug text-slate-600 sm:text-base sm:leading-relaxed">
              {stage.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );

  /* Stage indicators — fakt dakhavtat, click nahi; scroll pudhe neto */
  const indicators = (
    <div className="mt-2 grid grid-cols-3 gap-2 sm:mt-3" aria-hidden="true">
      {STAGES.map((s, i) => {
        const on = reduce || active === i;
        return (
          <div
            key={s.id}
            className="rounded-2xl border-2 bg-white/85 px-3 py-2 transition-all duration-500 sm:py-2.5"
            style={{
              borderColor: on ? ORANGE : '#F1E3D3',
              boxShadow: on ? '0 16px 32px -18px rgba(249,115,22,0.8)' : 'none',
              transform: on && !reduce ? 'translateY(-3px)' : 'none',
              opacity: on ? 1 : 0.65,
            }}
          >
            <span className="block text-[14px] font-black leading-tight text-slate-950 sm:text-base">{s.label}</span>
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
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F97316] px-5 text-[15px] whitespace-nowrap font-extrabold text-white shadow-xl shadow-orange-500/30 transition-transform hover:-translate-y-0.5 sm:min-h-[48px] sm:text-[15px]"
      >
        <MessageCircle size={19} /> Ask price &amp; time on WhatsApp
      </a>
      <a
        href="#gseo-included"
        className="hidden min-h-[48px] items-center gap-2 rounded-full bg-white px-5 text-[15px] whitespace-nowrap font-extrabold text-slate-900 ring-1 ring-orange-200 transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        See what is included <ArrowDown size={16} />
      </a>
    </div>
  );

  const facts = (
    <ul className="mt-3.5 hidden flex-nowrap gap-2 text-[13px] font-bold text-slate-700 lg:flex">
      {FACTS.map((f) => (
        <li key={f.text} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 whitespace-nowrap ring-orange-100">
          <f.icon size={15} className="text-[#EA580C]" /> {f.text}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="relative bg-[#FFF6ED] text-left" aria-label="Google SEO — from Page 3 to the first call">
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        <p>
          Customers search on Google and call the first business they see. We make your website fast
          and clear, so Google puts you on top — above competitors.
        </p>
        {STAGES.map((s) => (
          <p key={s.id}>
            {s.line} {s.desc} Example search: {s.query}. Example business: {s.name}. {s.snippet}
          </p>
        ))}
        <ul>
          {FACTS.map((f) => (
            <li key={f.text}>{f.text}</li>
          ))}
          {JOURNEY.map((j) => (
            <li key={j.label}>{j.label}</li>
          ))}
        </ul>
        <p>Demo preview. No fake #1 guarantee — Google decides. SEO takes weeks, not days.</p>
      </div>

      {reduce ? (
        <div className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
              {copy}
              {indicators}
              {facts}
              {actions}
              <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {JOURNEY.map((j) => (
                  <li key={j.label} className="flex flex-col items-start gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F97316] text-white shadow-md shadow-orange-500/30">
                      <j.icon size={20} />
                    </span>
                    <span className="text-[14px] font-bold leading-snug text-slate-800">{j.label}</span>
                  </li>
                ))}
              </ol>
            </div>
            <ClimbScreen climb={staticClimb} stage={STAGES[2]} active={2} />
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[330dvh] lg:h-[350dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage: 'radial-gradient(rgba(249,115,22,0.16) 1.2px, transparent 1.2px)',
                backgroundSize: '26px 26px',
              }}
            />
            <motion.p
              aria-hidden="true"
              style={{ x: ghostX }}
              className="pointer-events-none absolute -top-2 right-0 select-none whitespace-nowrap text-[24vw] font-black leading-none tracking-tighter text-orange-500/[0.07] lg:text-[190px]"
            >
              PAGE 1
            </motion.p>
            <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-indigo-200/50 blur-[100px]" />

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
                <ClimbScreen climb={climb} stage={stage} active={active} />
                <div className="min-w-0 lg:hidden">
                  {indicators}
                  {actions}
                </div>
              </div>

              {/* benefit journey — scroll barobar ek-ek prakat */}
              <ol className="mt-4 hidden grid-cols-4 gap-4 lg:grid" aria-hidden="true">
                {JOURNEY.map((j, i) => {
                  const lit = active >= [0, 2, 2, 2][i] && (i === 0 || active === 2);
                  return (
                    <li key={j.label} className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-all duration-500 ${
                          lit ? 'scale-110 bg-[#F97316] text-white shadow-lg shadow-orange-500/40' : 'bg-white text-[#EA580C] ring-1 ring-orange-100'
                        }`}
                      >
                        <j.icon size={20} />
                      </span>
                      <span className={`text-[14px] font-bold leading-snug transition-colors duration-500 ${lit ? 'text-slate-950' : 'text-slate-500'}`}>
                        {j.label}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                {STAGES.map((s, i) => (
                  <RailSegment key={s.id} progress={progress} index={i} active={i === active} />
                ))}
              </div>
              <p className="mt-2 text-center text-[12px] font-semibold text-slate-500" aria-hidden="true">
                Keep scrolling — watch your business climb to Page 1
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

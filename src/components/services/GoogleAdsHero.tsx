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
  Check,
  Megaphone,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Search,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Google Ads hero — scroll journey.
 * No budget drag slider, no business tabs, no auto-advance: page scroll runs
 * budget example → ad shows → fast page → WhatsApp. Each scene holds fully
 * readable before the next. Pause is a real demo action and stays a button.
 * Budget figures are examples only — no call guarantee, ever.
 * Transform/opacity only; state changes only when the scene changes.
 */

const ORANGE = '#F97316';
const DEEP = '#C2410C';
const NAVY = '#0A0F1E';
const EASING = [0.22, 1, 0.36, 1] as const;
const N = 4;

const SCENES = [
  {
    id: 'budget',
    title: '1 · You set the daily limit',
    desc: 'Example only: many businesses test with ₹500 a day. Your limit, your account — pause anytime and spend stops fully.',
  },
  {
    id: 'ad',
    title: '2 · Your ad can show from day one',
    desc: 'When a ready customer searches for your work, your ad appears with a Call button right inside it.',
  },
  {
    id: 'page',
    title: '3 · A fast page, not a slow website',
    desc: 'The ad opens a fast page made for that one service. WhatsApp and Call stay one tap away.',
  },
  {
    id: 'whatsapp',
    title: '4 · The enquiry lands on WhatsApp',
    desc: 'Every call and message from the ad is counted, so you know what your money brought. No fake numbers.',
  },
] as const;

function RailSegment({ progress, index, active }: { progress: MotionValue<number>; index: number; active: boolean }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? ORANGE : '#FED7AA' }}
      />
    </span>
  );
}

/* ── The stage: budget card, ad, fast page and WhatsApp stack on scroll ── */
function AdsStage({ progress, paused, active }: { progress: MotionValue<number>; paused: boolean; active: number }) {
  // Scene holds: budget bar fills in scene 1, ad rises in 2, page in 3, chat in 4.
  const barScale = useTransform(progress, [0.04, 0.2], [0.08, 1]);
  const budgetY = useTransform(progress, [0.26, 0.36], [0, -14]);
  const budgetScale = useTransform(progress, [0.26, 0.36], [1, 0.96]);
  const adY = useTransform(progress, [0.3, 0.42, 0.54, 0.62], [90, 0, 0, -16]);
  const adOpacity = useTransform(progress, [0.3, 0.38], [0, 1]);
  const adScale = useTransform(progress, [0.54, 0.62], [1, 0.96]);
  const pageY = useTransform(progress, [0.56, 0.68, 0.8, 0.87], [110, 0, 0, -14]);
  const pageOpacity = useTransform(progress, [0.56, 0.64], [0, 1]);
  const chatY = useTransform(progress, [0.82, 0.92], [80, 0]);
  const chatOpacity = useTransform(progress, [0.82, 0.9], [0, 1]);

  return (
    <div
      className="relative h-full overflow-hidden rounded-[28px] border border-orange-200 bg-gradient-to-br from-[#FFF1E6] via-[#FFF8F1] to-white shadow-[0_40px_70px_-32px_rgba(249,115,22,0.65)]"
      role="img"
      aria-label="Demo: an example daily budget of 500 rupees, your ad on Google, a fast landing page, and the enquiry arriving on WhatsApp."
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(520px circle at 85% 10%, ${ORANGE}26, transparent 60%), radial-gradient(420px circle at 8% 95%, ${ORANGE}1A, transparent 60%)` }}
      />
      {/* demo strip — pill sits in the stage, never straddling a card border */}
      <div className="absolute inset-x-4 top-3 z-30 flex items-center justify-between sm:inset-x-6 sm:top-4" aria-hidden="true">
        <span className="text-[11px] font-black uppercase tracking-widest" style={{ color: DEEP }}>
          Ad journey
        </span>
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500 ring-1 ring-orange-100">
          Demo · Example only
        </span>
      </div>

      {/* ghost journey — what is coming next, so the stage is never empty;
          each real card rises over its ghost row on scroll */}
      <div className="absolute inset-x-4 bottom-3 space-y-1.5 sm:inset-x-6 sm:bottom-6 sm:space-y-2.5" aria-hidden="true">
        {[
          { icon: Megaphone, step: '2', label: 'Your ad on Google', hint: 'Sponsored · Call button inside' },
          { icon: Zap, step: '3', label: 'Fast page opens', hint: 'One service · WhatsApp + Call' },
          { icon: MessageCircle, step: '4', label: 'Enquiry on WhatsApp', hint: 'Counted in your report' },
        ].map((g) => (
          <div
            key={g.step}
            className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-orange-200/90 bg-white/55 px-4 py-1.5 sm:py-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[13px] font-black" style={{ color: DEEP }}>
              {g.step}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-extrabold text-slate-700">{g.label}</span>
              <span className="hidden truncate text-[12px] font-semibold text-slate-400 sm:block">{g.hint}</span>
            </span>
            <g.icon size={18} className="ml-auto shrink-0 text-orange-300" />
          </div>
        ))}
      </div>

      {/* budget example */}
      <motion.div
        style={{ y: budgetY, scale: budgetScale }}
        className={`absolute inset-x-4 top-12 z-10 rounded-3xl bg-white p-4 shadow-[0_26px_48px_-24px_rgba(10,15,30,0.45)] ring-2 transition-shadow duration-500 sm:inset-x-6 sm:top-14 sm:p-5 ${
          active === 0 ? 'ring-[#F97316]' : 'ring-transparent'
        }`}
      >
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: DEEP }}>
              Daily limit · Example
            </p>
            <p className="mt-1 text-3xl font-black leading-none text-slate-950 sm:text-4xl">
              ₹500<span className="text-base font-bold text-slate-500"> / day</span>
            </p>
          </div>
          <span
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-black text-white transition-colors duration-300"
            style={{ background: paused ? NAVY : '#16A34A' }}
          >
            {paused ? <Pause size={13} /> : <Play size={13} />}
            {paused ? 'Paused' : 'Running'}
          </span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-orange-100" aria-hidden="true">
          <motion.div
            className="h-full origin-left rounded-full"
            style={{ scaleX: barScale, background: `linear-gradient(90deg, ${ORANGE}, #FB923C)` }}
          />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[13px] font-bold text-slate-500">
          <ShieldCheck size={14} style={{ color: ORANGE }} />
          {paused ? 'Spend stopped fully. Resume when you are ready.' : 'You set the limit. Pause anytime — spend stops fully.'}
        </p>
      </motion.div>

      {/* the ad */}
      <motion.div
        style={{ y: adY, opacity: adOpacity, scale: adScale }}
        className="absolute inset-x-4 top-[42%] z-10 rounded-3xl bg-white p-4 shadow-[0_30px_55px_-24px_rgba(10,15,30,0.5)] ring-1 ring-orange-100 sm:left-6 sm:right-32 sm:top-[35%] sm:p-5"
      >
        <p className="flex items-center gap-2 text-[12px] font-bold text-slate-500">
          <span className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ background: ORANGE }}>
            <Megaphone size={13} />
          </span>
          Sponsored · Your Business
          <Search size={14} className="ml-auto text-slate-300" />
        </p>
        <p className="mt-2 text-lg font-black leading-snug text-slate-950 sm:text-xl">
          Your Service — Call for Price &amp; Time
        </p>
        <p className="mt-1 hidden text-sm font-semibold text-slate-500 sm:block">
          Clear work, clear charges. Ads can show from day one.
        </p>
        <div className="mt-3 flex gap-2 text-sm font-black">
          <span className="flex items-center gap-1.5 rounded-full px-4 py-2 text-white" style={{ background: ORANGE }}>
            <Phone size={14} /> Call now
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-slate-800">
            <Zap size={14} style={{ color: ORANGE }} /> Fast page
          </span>
        </div>
      </motion.div>

      {/* fast landing page */}
      <motion.div
        style={{ y: pageY, opacity: pageOpacity }}
        className="absolute inset-x-4 bottom-4 z-10 rounded-3xl bg-white p-4 shadow-[0_30px_55px_-24px_rgba(10,15,30,0.5)] ring-1 ring-orange-100 sm:bottom-6 sm:left-6 sm:right-28 sm:p-5"
      >
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest" style={{ color: DEEP }}>
          <Zap size={14} /> Fast page · One service
        </p>
        <div className="mt-2.5 space-y-2" aria-hidden="true">
          <div className="h-3 w-3/4 rounded-full bg-slate-900/85" />
          <div className="h-2.5 w-1/2 rounded-full bg-slate-200" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-black">
          <span className="flex items-center justify-center gap-1.5 rounded-full bg-[#16A34A] py-2.5 text-white">
            <MessageCircle size={15} /> WhatsApp
          </span>
          <span className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-slate-800">
            <Phone size={15} /> Call
          </span>
        </div>
      </motion.div>

      {/* WhatsApp enquiry */}
      <motion.div
        style={{ y: chatY, opacity: chatOpacity }}
        className="absolute bottom-[29%] right-3 z-20 w-[80%] max-w-[330px] rounded-3xl rounded-br-md bg-[#E7F6EC] p-4 shadow-[0_30px_55px_-22px_rgba(22,163,74,0.65)] ring-1 ring-green-200 sm:bottom-[33%] sm:right-6 sm:w-[64%]"
      >
        <p className="text-[11px] font-black uppercase tracking-widest text-green-700">New enquiry · From your ad</p>
        <p className="mt-1.5 font-bold leading-snug text-slate-800">
          “Hello, I saw your ad. Please share price and time.”
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-[12px] font-black text-green-700">
          <Check size={14} strokeWidth={3.4} /> Counted in your report
        </p>
      </motion.div>

      {/* paused overlay */}
      <AnimatePresence>
        {paused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-white/55"
            aria-hidden="true"
          >
            <span className="flex items-center gap-2 rounded-full bg-[#0A0F1E] px-5 py-3 text-base font-black text-white shadow-2xl">
              <Pause size={18} /> Paused — spend stopped
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GoogleAdsHero() {
  const reduce = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: first scene fully seen before the journey moves.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['3%', '-12%']);
  const staticProgress = useMotionValue(1);

  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I want Google Ads for my business. Please share price and time.',
  )}`;

  const pauseButton = (
    <button
      type="button"
      onClick={() => setPaused((p) => !p)}
      aria-pressed={paused}
      className={`inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 text-[15px] font-black shadow-lg transition-all duration-300 sm:min-h-[52px] ${
        paused ? 'text-white' : 'bg-white text-slate-900 ring-2 ring-orange-300 hover:ring-orange-400'
      }`}
      style={paused ? { background: ORANGE } : undefined}
    >
      {paused ? <Play size={17} /> : <Pause size={17} />}
      {paused ? 'Resume demo ad' : 'Pause demo ad'}
    </button>
  );

  const copy = (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <Link to="/seo-ai" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-950">
          <ArrowLeft size={15} /> <span>All 4 ways</span>
        </Link>
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest sm:text-xs" style={{ color: DEEP }}>
          Google Ads · Ads can show from day one
        </span>
      </div>
      <h1 className="mt-2 text-[1.65rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-slate-950 sm:mt-3 sm:text-5xl lg:text-[52px]">
        Your ad.
        <span className="block">Seen from day one.</span>
      </h1>
    </>
  );

  const sceneText = (
    <div className="min-h-[76px] sm:min-h-[96px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={SCENES[active].id}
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
      {pauseButton}
    </div>
  );

  const srText = (
    <div className="sr-only">
      <p>
        Google Ads setup and management by VOOO LABS. {SCENES.map((s) => `${s.title}. ${s.desc}`).join(' ')} The ₹500
        per day figure is an example only, not a promise. Calls are never guaranteed — spend and enquiries are
        reported honestly. Demo preview — your business details will show here.
      </p>
    </div>
  );

  if (reduce) {
    return (
      <section className="relative overflow-hidden bg-[#FFF8F1]" aria-label="Google Ads overview">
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
              <div className="mt-5">{actions}</div>
            </div>
            <div className="h-[460px]">
              <AdsStage progress={staticProgress} paused={paused} active={3} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-[#FFF8F1]" aria-label="Google Ads overview">
      {srText}
      <div ref={trackRef} className="relative h-[290dvh] lg:h-[305dvh]">
        <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-14 select-none overflow-hidden sm:top-16" style={{ x: ghostX }}>
            <div className="whitespace-nowrap text-center text-[84px] font-black leading-none tracking-tight sm:text-[160px]" style={{ color: `${ORANGE}16` }}>
              DAY ONE
            </div>
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(760px circle at 85% 18%, ${ORANGE}1F, transparent 62%), radial-gradient(560px circle at 8% 88%, ${ORANGE}14, transparent 60%)` }}
          />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-16 pt-[72px] sm:px-6 lg:pb-14 lg:pt-[96px]">
            <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-2 lg:gap-10">
              <div className="min-w-0">
                {copy}
                <div className="mt-2 sm:mt-3">{sceneText}</div>
                <div className="hidden lg:block">
                  {actions}
                  <p className="mt-3 text-[13px] font-semibold text-slate-500">
                    Example only — no call guarantee. Keep scrolling: ad → fast page → WhatsApp.
                  </p>
                </div>
              </div>
              <div className="relative mx-auto h-[374px] w-full max-w-[560px] sm:h-[400px] lg:h-[480px]">
                <AdsStage progress={progress} paused={paused} active={active} />
              </div>
              <div className="min-w-0 lg:hidden">{actions}</div>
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

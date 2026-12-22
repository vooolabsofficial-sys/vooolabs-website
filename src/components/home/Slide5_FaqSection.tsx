import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  Globe,
  Hammer,
  HandHeart,
  KeyRound,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageCircle,
  Search,
  Users,
  Video,
  Wallet,
} from 'lucide-react';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * FAQ — "Prashna scroll var ughadtat" (1000x plan, shevatcha bhag).
 * Chip-button / accordion click kahich nahi: scroll kela ki prashna-
 * uttar ekamagun ek ughadtat, mage scroll kela ki mage yetat.
 * Prashna-uttar shabda tasach — FAQ schema (index.html) shi julatat.
 * Comparison: don buildings — template toch, custom majle vadhtat.
 */

const COMPARISON_ROWS = [
  {
    factor: 'Page Speed',
    voooLabs: 'Fast React & pre-rendered static HTML built for instant mobile loading.',
    generic: 'Heavy WordPress themes and plugins that slow down mobile browsers.',
  },
  {
    factor: 'Code & Domain Ownership',
    voooLabs: '100% source code, GitHub repo, and domain transferred to your name.',
    generic: 'Often locked inside agency hosting accounts or proprietary builders.',
  },
  {
    factor: 'SEO & AI Visibility (GEO/AEO)',
    voooLabs: 'Structured JSON-LD schema, llms.txt, and clean headings baked in.',
    generic: 'Basic meta tags added late with weak AI and local search structure.',
  },
  {
    factor: 'Scalability',
    voooLabs: 'Grows cleanly from a marketing site into custom web apps and portals.',
    generic: 'Requires expensive rebuilds once plugin limits or traffic caps are hit.',
  },
  {
    factor: 'Ongoing Lock-in',
    voooLabs: 'Zero recurring platform rent—direct cloud billing in your own account.',
    generic: 'Monthly agency retainers or per-seat SaaS fees just to stay online.',
  },
];

const HOME_FAQS = [
  {
    id: 'faq-price', icon: Wallet, accent: '#4285F4', soft: '#EEF4FF',
    question: 'How will I know the price?',
    answer: 'First we talk and understand your work. Then we give a clear price and time before you decide. Price depends on pages and features — a simple website costs less than custom software. No surprise charges later.',
    short: ['Simple first call', 'Clear price first', 'No surprise charges'],
  },
  {
    id: 'faq-timeline', icon: Clock3, accent: '#5B5BD6', soft: '#F0F0FF',
    question: 'How long will it take?',
    answer: 'There is no fixed time for every project. We first see your project, then tell you the clear time before work starts — in writing, with the price.',
    short: ['Time after we see it', 'Clear before start', 'No fixed-day promise'],
  },
  {
    id: 'faq-what-to-give', icon: MessageCircle, accent: '#7C3AED', soft: '#F5F0FF',
    question: 'What do I need to give you?',
    answer: 'Very little. Your logo, shop or product photos, price list and a few words about your business — even on WhatsApp is fine. If something is not ready, we tell you exactly what is needed, one step at a time.',
    short: ['Logo & photos', 'Price list', 'We guide the rest'],
  },
  {
    id: 'faq-ownership', icon: KeyRound, accent: '#F97316', soft: '#FFF4EA',
    question: 'Who owns the code and domain?',
    answer: 'You do — 100%. Domain, source code, hosting and customer data stay in your name. There is no lock-in, so you can leave any time and the keys go with you.',
    short: ['Domain · yours', 'Code · yours', 'Data · yours'],
  },
  {
    id: 'faq-google', icon: Search, accent: '#4285F4', soft: '#EEF4FF',
    question: 'When will I show on Google?',
    answer: 'Honestly, nobody can promise a date or a #1 rank. We set up everything properly — fast pages, sitemap, schema and Search Console — then improve month by month and show you a simple report of what changed.',
    short: ['No fake promises', 'Proper setup first', 'Monthly report'],
  },
  {
    id: 'faq-support', icon: HandHeart, accent: '#5B5BD6', soft: '#F0F0FF',
    question: 'Will I get support after launch?',
    answer: 'Yes. Every launch includes a 30-day bug-fix warranty, so small launch problems are fixed free. After that, we agree a simple support plan together — and our team stays with you for support.',
    short: ['30-day warranty', 'Direct support', 'No call-centre'],
  },
  {
    id: 'faq-online-meet', icon: Video, accent: '#7C3AED', soft: '#F5F0FF',
    question: 'You are online. How will we meet?',
    answer: 'On call, video call and WhatsApp — that is how we work with businesses across Maharashtra. You see every screen on a preview link before launch, so distance never hides the progress.',
    short: ['Call & WhatsApp', 'Preview link', 'Across Maharashtra'],
  },
] as const;

type Faq = (typeof HOME_FAQS)[number];
const N = HOME_FAQS.length;

/* ───────────────────────── scroll helpers ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: uttar purna vachlyavarach pudhcha prashna.
  return useTransform(raw, [0, 0.2, 0.8, 1], [0, 0.08, 0.92, 1]);
}

function Rise({
  p, from, to, className, children,
}: {
  p: MotionValue<number>; from: number; to: number;
  className?: string; children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [16, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

function Chip({ p, from, label, accent, soft }: {
  p: MotionValue<number>; from: number; label: string; accent: string; soft: string;
}) {
  const opacity = useTransform(p, [from, from + 0.16], [0, 1]);
  const scale = useTransform(p, [from, from + 0.16], [0.85, 1]);
  return (
    <motion.span
      style={{ opacity, scale, backgroundColor: soft, color: accent }}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold"
    >
      <Check size={12} strokeWidth={3} /> {label}
    </motion.span>
  );
}

/* ───────────────── comparison: don buildings ─────────────────
 * "Your business grows. Which one grows with you?"
 * Left: grey template box — size toch, bhinti crack, lock agency
 * kadey, rent meter chalu, "Rebuild needed" board.
 * Right: VOOO LABS custom building — business vadhla ki majla
 * (floor) vadhto, shevti chavi "In your name".
 * Fakt scroll var pudhe-mage; pratyek stage hold plateau madhe
 * purna vachta yeto. Bullet cards nahit.
 */

const STAGE_CAPTIONS = [
  { text: 'Day one — both look fine.', accent: '#4285F4' },
  { text: 'Your business grows. The template stays the same size.', accent: '#5B5BD6' },
  { text: 'Rent keeps running, the lock stays with the agency — rebuild needed.', accent: '#F97316' },
  { text: 'A custom build adds a floor only when you need it.', accent: '#7C3AED' },
  { text: 'And the keys — code, domain, data — stay in your name.', accent: '#F97316' },
] as const;

const FLOORS = [
  { name: 'Website', sub: 'Your shop, online', accent: '#4285F4', soft: '#EEF4FF', icon: Globe, at: -0.08, visual: 'browser' },
  { name: 'Customer Portal', sub: 'Customers check status', accent: '#5B5BD6', soft: '#F0F0FF', icon: Users, at: 0.2, visual: 'portal' },
  { name: 'Business Software', sub: 'Billing, stock, reports', accent: '#7C3AED', soft: '#F5F0FF', icon: LayoutDashboard, at: 0.4, visual: 'bars' },
  { name: 'Found on Google & AI', sub: 'Google, Maps, AI', accent: '#F97316', soft: '#FFF4EA', icon: Search, at: 0.6, visual: 'search' },
] as const;

/** Scroll var pop honara badge/board. at = progress jithe disayla suru hoto. */
function Pop({
  p, at, rotate = 0, className, children,
}: {
  p: MotionValue<number>; at: number; rotate?: number;
  className?: string; children: React.ReactNode;
}) {
  const opacity = useTransform(p, [at, at + 0.05], [0, 1]);
  const scale = useTransform(p, [at, at + 0.07], [0.7, 1]);
  const y = useTransform(p, [at, at + 0.07], [14, 0]);
  return (
    <motion.div className={className} style={{ opacity, scale, y, rotate }}>
      {children}
    </motion.div>
  );
}

function FloorVisual({ kind, accent }: { kind: string; accent: string }) {
  const box = 'relative w-[44px] shrink-0 sm:w-[78px]';
  if (kind === 'browser') {
    return (
      <div className={box} aria-hidden="true">
        <div className="rounded-md border border-slate-200 bg-white p-1.5 shadow-sm">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
          </div>
          <div className="mt-1.5 h-1.5 w-4/5 rounded-full" style={{ backgroundColor: accent }} />
          <div className="mt-1 h-1 w-3/5 rounded-full bg-slate-200" />
          <div className="mt-1 hidden h-1 w-2/3 rounded-full bg-slate-200 sm:block" />
        </div>
        <span className="absolute -bottom-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#25D366] text-white shadow sm:h-5 sm:w-5">
          <MessageCircle size={10} strokeWidth={2.5} />
        </span>
      </div>
    );
  }
  if (kind === 'portal') {
    return (
      <div className={`${box} space-y-1 rounded-md border border-slate-200 bg-white p-1.5 shadow-sm`} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`flex items-center gap-1 ${i === 2 ? 'hidden sm:flex' : ''}`}>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-1 flex-1 rounded-full bg-slate-200" />
            <Check size={9} strokeWidth={3.5} className="shrink-0 text-emerald-500" />
          </div>
        ))}
      </div>
    );
  }
  if (kind === 'bars') {
    return (
      <div className={`${box} rounded-md border border-slate-200 bg-white p-1.5 shadow-sm`} aria-hidden="true">
        <div className="flex h-[22px] items-end gap-1 sm:h-[28px]">
          {[9, 15, 12, 21].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ height: h, backgroundColor: i === 3 ? accent : `${accent}66` }}
            />
          ))}
        </div>
        <div className="mt-1 h-px bg-slate-200" />
      </div>
    );
  }
  return (
    <div className={box} aria-hidden="true">
      <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-1.5 py-1 shadow-sm">
        <Search size={9} strokeWidth={3} style={{ color: accent }} />
        <span className="h-1 flex-1 rounded-full bg-slate-200" />
      </div>
      <div className="mt-1.5 flex items-center gap-1 pl-1">
        <MapPin size={11} strokeWidth={2.5} style={{ color: accent }} />
        <span className="h-1 w-3/5 rounded-full bg-slate-300" />
      </div>
    </div>
  );
}

function Floor({
  p, floor, index,
}: {
  p: MotionValue<number>; floor: (typeof FLOORS)[number]; index: number;
}) {
  const opacity = useTransform(p, [floor.at, floor.at + 0.06], [0, 1]);
  const y = useTransform(p, [floor.at, floor.at + 0.08], [-30, 0]);
  const scale = useTransform(p, [floor.at, floor.at + 0.08], [0.94, 1]);
  const Icon = floor.icon;
  return (
    <motion.div
      className="absolute inset-x-0 flex h-[calc(var(--fh)-5px)] items-center gap-2 rounded-xl border-2 bg-white px-2 shadow-[0_14px_30px_-18px_rgba(10,15,30,0.45)] sm:gap-3 sm:px-4"
      style={{
        bottom: `calc(30px + ${index} * var(--fh))`,
        borderColor: floor.accent,
        backgroundColor: floor.soft,
        opacity, y, scale,
      }}
    >
      <span
        className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white sm:flex"
        style={{ backgroundColor: floor.accent }}
        aria-hidden="true"
      >
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-[12.5px] font-extrabold leading-tight text-[#0A0F1E] sm:text-base">
          {floor.name}
        </span>
        <span className="mt-0.5 block text-[10px] font-semibold leading-tight text-slate-500 sm:text-xs">
          {floor.sub}
        </span>
      </span>
      <FloorVisual kind={floor.visual} accent={floor.accent} />
    </motion.div>
  );
}

function Cloud({ p, drift, className }: { p: MotionValue<number>; drift: number; className?: string }) {
  const x = useTransform(p, [0, 1], ['0vw', `${drift}vw`]);
  return (
    <motion.div className={`absolute ${className ?? ''}`} style={{ x }} aria-hidden="true">
      <div className="flex items-end">
        <span className="h-6 w-10 rounded-full bg-white/90 sm:h-8 sm:w-14" />
        <span className="-ml-4 h-9 w-12 rounded-full bg-white/90 sm:-ml-6 sm:h-12 sm:w-16" />
        <span className="-ml-4 h-6 w-10 rounded-full bg-white/90 sm:-ml-6 sm:h-8 sm:w-14" />
      </div>
    </motion.div>
  );
}

function Tree({ p, className }: { p: MotionValue<number>; className?: string }) {
  const scale = useTransform(p, [0.15, 0.75], [0.55, 1.1]);
  return (
    <motion.div
      className={`absolute origin-bottom ${className ?? ''}`}
      style={{ scale }}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center">
        <span className="block h-9 w-9 rounded-full bg-[#7BC98A] sm:h-12 sm:w-12" />
        <span className="-mt-5 block h-7 w-7 rounded-full bg-[#5FB873] sm:-mt-7 sm:h-9 sm:w-9" />
        <span className="block h-4 w-1.5 rounded bg-[#A97C50]" />
      </div>
    </motion.div>
  );
}

const SKYLINE = [46, 78, 58, 96, 64, 84, 52, 110, 70, 60, 92, 56, 104, 66, 80, 50, 98, 62, 86, 54, 74, 100, 58, 68];

function CompareScene({ p, stage }: { p: MotionValue<number>; stage: number }) {
  const sunY = useTransform(p, [0, 1], [64, -96]);
  const crack1 = useTransform(p, [0.2, 0.3], [0, 1]);
  const crack2 = useTransform(p, [0.42, 0.52], [0, 1]);
  const rentFill = useTransform(p, [0.2, 0.85], [0.08, 1]);
  const caption = STAGE_CAPTIONS[stage];

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#EAF3FF_0%,#F6FAFF_46%,#FFFFFF_78%)]">
      {/* sky: sun + clouds scroll var halu halu pudhe */}
      <motion.div
        className="absolute bottom-[96px] left-1/2 -ml-6 h-12 w-12 rounded-full bg-[#FFC94D] shadow-[0_0_0_14px_rgba(255,201,77,0.22)] sm:-ml-8 sm:h-16 sm:w-16"
        style={{ y: sunY }}
        aria-hidden="true"
      />
      <Cloud p={p} drift={6} className="left-[4%] top-[36%] sm:top-[31%]" />
      <Cloud p={p} drift={-5} className="right-[4%] top-[34%] scale-75 sm:top-[37%]" />

      {/* heading + stage caption */}
      <div className="relative z-20 px-4 pt-[92px] text-center sm:pt-[96px]">
        <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#4285F4] sm:text-xs">
          Custom build vs template
        </span>
        <h2
          id="custom-vs-template"
          className="mx-auto mt-2 max-w-3xl text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#0A0F1E] sm:text-4xl lg:text-[44px]"
        >
          Your business grows.{' '}
          <span className="bg-[linear-gradient(90deg,#4285F4,#5B5BD6,#7C3AED,#F97316)] bg-clip-text text-transparent">
            Which one grows with you?
          </span>
        </h2>
        <div className="mx-auto mt-3 flex min-h-[46px] max-w-xl items-start justify-center sm:min-h-[32px]">
          <motion.p
            key={stage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASING }}
            className="text-[15px] font-bold leading-snug sm:text-xl"
            style={{ color: caption.accent }}
            aria-hidden="true"
          >
            {caption.text}
          </motion.p>
        </div>
        <div className="mt-1 flex items-center justify-center gap-1.5" aria-hidden="true">
          {STAGE_CAPTIONS.map((s, i) => (
            <span
              key={s.text}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === stage ? 22 : 7,
                backgroundColor: i === stage ? s.accent : '#CBD5E1',
              }}
            />
          ))}
        </div>
      </div>

      {/* scene: don buildings ekach ground var, full width */}
      <div className="relative z-10 min-h-0 flex-1">
        {/* durche shahar — horizon */}
        <div className="absolute inset-x-0 bottom-[52px] flex items-end gap-1 px-1" aria-hidden="true">
          {SKYLINE.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-md bg-[#DCE9FA]"
              style={{ height: h * 0.85 }}
            />
          ))}
        </div>

        <Tree p={p} className="bottom-[40px] left-[1%] sm:left-[2%]" />
        <Tree p={p} className="bottom-[40px] right-[1%] sm:right-[2%]" />
        <Tree p={p} className="bottom-[40px] left-[46%] hidden lg:block" />

        {/* ground + road, bottom bar chya mage paryant */}
        <div className="absolute inset-x-0 -bottom-[90px] h-[142px]" aria-hidden="true">
          <div className="h-[16px] bg-[#DDF0DF]" />
          <div className="h-full bg-[#E8ECF3]">
            <div className="mt-[22px] border-t-[3px] border-dashed border-white" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-[38px] flex items-end justify-center gap-3 px-3 sm:gap-[7vw]">
          {/* ── LEFT: template box, size toch rahato ── */}
          <div className="relative w-[140px] shrink-0 sm:w-[300px]">
            <div className="relative h-[164px] rounded-t-lg border-2 border-slate-300 bg-[linear-gradient(180deg,#EEF1F6,#E2E7F0)] shadow-[0_18px_36px_-22px_rgba(10,15,30,0.4)] sm:h-[182px]">
              <div className="absolute -inset-x-1.5 -top-2.5 h-3 rounded bg-slate-400" aria-hidden="true" />
              <p className="pt-4 text-center text-[13px] font-black tracking-[0.28em] text-slate-500 sm:pt-5 sm:text-lg">
                TEMPLATE
              </p>
              <div className="mx-auto mt-3 grid w-fit grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2.5" aria-hidden="true">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className="h-5 w-6 rounded-[3px] bg-slate-300/80 sm:h-8 sm:w-10" />
                ))}
              </div>
              {/* bhinti crack — scroll var */}
              <motion.svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ opacity: crack1 }}
                aria-hidden="true"
              >
                <polyline points="12,30 17,44 12,56 19,70" fill="none" stroke="#8A97AC" strokeWidth="0.9" />
              </motion.svg>
              <motion.svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ opacity: crack2 }}
                aria-hidden="true"
              >
                <polyline points="88,28 83,42 89,54 82,68" fill="none" stroke="#8A97AC" strokeWidth="0.9" />
                <polyline points="83,42 74,48" fill="none" stroke="#8A97AC" strokeWidth="0.7" />
              </motion.svg>
              {/* rent meter — bharat rahato, amount nahi */}
              <div className="absolute inset-x-0 bottom-0 border-t border-slate-300 bg-white/75 px-2.5 py-2 sm:px-4 sm:py-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wide text-slate-500 sm:text-xs">
                    Rent
                  </span>
                  <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-200 sm:h-2.5">
                    <motion.span
                      className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#F97316,#EF4444)]"
                      style={{ scaleX: rentFill }}
                    />
                  </span>
                  <Clock3 size={13} className="shrink-0 text-slate-400" aria-hidden="true" />
                </div>
              </div>
            </div>
            {/* lock badge */}
            <Pop p={p} at={0.4} rotate={3} className="absolute -right-2 -top-6 z-10 sm:-right-5">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-700 px-2.5 py-1.5 text-[10.5px] font-extrabold text-white shadow-lg sm:px-3.5 sm:text-[13px]">
                <Lock size={12} strokeWidth={2.5} /> Locked with agency
              </span>
            </Pop>
            {/* rebuild board */}
            <Pop p={p} at={0.48} rotate={-6} className="absolute -left-3 bottom-11 z-10 sm:-left-8 sm:bottom-12">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border-2 border-amber-400 bg-amber-50 px-2.5 py-1.5 text-[10.5px] font-extrabold text-amber-700 shadow-md sm:px-3.5 sm:text-[13px]">
                <Hammer size={12} strokeWidth={2.5} /> Rebuild needed
              </span>
            </Pop>
            {/* grahak ranga — template kadey adakleli */}
            <Pop p={p} at={0.2} className="absolute inset-x-0 top-full mt-2 flex justify-center">
              <span className="flex gap-1.5" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                ))}
              </span>
            </Pop>
          </div>

          {/* ── RIGHT: VOOO LABS custom — majle vadhtat ── */}
          <div className="relative h-[calc(var(--fh)*4+30px)] w-[186px] shrink-0 [--fh:74px] sm:w-[340px] sm:[--fh:72px]">
            {FLOORS.map((floor, i) => (
              <Floor key={floor.name} p={p} floor={floor} index={i} />
            ))}
            {/* name plate */}
            <div className="absolute inset-x-0 bottom-0 flex h-[26px] items-center justify-center gap-2 rounded-lg bg-[#0A0F1E]">
              <span className="flex gap-0.5 sm:gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
                <span className="h-2 w-2 rounded-full bg-[#5B5BD6]" />
                <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              </span>
              <span className="whitespace-nowrap text-[10px] font-black tracking-wide text-white sm:text-[13px]">
                VOOO LABS <span className="font-bold text-slate-400">· custom build</span>
              </span>
            </div>
            {/* chavi badge — shevti */}
            <div className="absolute inset-x-0 bottom-[calc(var(--fh)*4+42px)] flex justify-center">
              <Pop p={p} at={0.8}>
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0A0F1E] px-3.5 py-2 text-[12px] font-extrabold text-white shadow-[0_16px_34px_-14px_rgba(10,15,30,0.7)] sm:px-5 sm:py-2.5 sm:text-[15px]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316] sm:h-7 sm:w-7">
                    <KeyRound size={14} strokeWidth={2.5} />
                  </span>
                  In your name
                </span>
              </Pop>
            </div>
            {/* grahak — aat yetat */}
            <Pop p={p} at={0.2} className="absolute inset-x-0 top-full mt-2 flex justify-center">
              <span className="flex gap-1.5" aria-hidden="true">
                {['#4285F4', '#5B5BD6', '#7C3AED', '#F97316'].map((c) => (
                  <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
                ))}
              </span>
            </Pop>
          </div>
        </div>
      </div>
    </div>
  );
}

function Comparison({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Entry / exit hold: pahila stage purna dislyavarach pudhe,
  // shevatcha stage vachun zalyavarach scene sutto.
  const progress = useTransform(scrollYProgress, [0, 0.03, 0.97, 1], [0, 0, 1, 1]);
  const [stage, setStage] = useState(0);
  const staticProgress = useMotionValue(1);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(STAGE_CAPTIONS.length - 1, Math.max(0, Math.floor(v * STAGE_CAPTIONS.length)));
    setStage((prev) => (prev === i ? prev : i));
  });

  return (
    <div>
      {/* comparison facts crawlers / screen readers sathi */}
      <div className="sr-only">
        <h3>VOOO LABS custom build vs generic templates</h3>
        <ul>
          {COMPARISON_ROWS.map((row) => (
            <li key={row.factor}>
              {row.factor}: VOOO LABS — {row.voooLabs} Generic templates — {row.generic}
            </li>
          ))}
        </ul>
        {STAGE_CAPTIONS.map((s) => (
          <p key={s.text}>{s.text}</p>
        ))}
      </div>

      {reduce ? (
        <div className="relative h-[100dvh] min-h-[620px] overflow-hidden pb-[84px]">
          <CompareScene p={staticProgress} stage={STAGE_CAPTIONS.length - 1} />
        </div>
      ) : (
        <div ref={ref} id="compare-scene" className="relative h-[320dvh] sm:h-[340dvh]">
          <div className="sticky top-0 h-[100dvh] overflow-hidden pb-[84px]">
            <CompareScene p={progress} stage={stage} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── answer card ───────────────────────── */

function AnswerCard({ faq, p, index }: { faq: Faq; p: MotionValue<number>; index: number }) {
  const Icon = faq.icon;
  return (
    <article
      className="relative flex h-full flex-col justify-center overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-[0_24px_55px_-32px_rgba(10,15,30,0.38)] sm:p-8"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full"
        style={{ background: `radial-gradient(circle, ${faq.accent}26, transparent 70%)` }}
        aria-hidden="true"
      />
      <p
        className="relative font-mono text-[10px] font-black uppercase tracking-[0.16em] sm:text-[11px]"
        style={{ color: faq.accent }}
      >
        Question {index + 1} of {N}
      </p>
      {/* prashna chat bubble sarkha — "you ask" */}
      <Rise p={p} from={0.02} to={0.2} className="relative mt-3">
        <p
          className="w-fit max-w-[92%] rounded-2xl rounded-bl-md px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-16px_rgba(10,15,30,0.55)] sm:text-base"
          style={{ backgroundColor: faq.accent }}
        >
          {faq.question}
        </p>
      </Rise>
      <Rise p={p} from={0.24} to={0.48} className="relative mt-4">
        <div className="flex items-start gap-3.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12"
            style={{ backgroundColor: faq.soft, color: faq.accent }}
          >
            <Icon size={22} />
          </span>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{faq.answer}</p>
        </div>
      </Rise>
      <div className="relative mt-5 border-t border-dashed border-slate-200 pt-4">
        <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">In short</p>
        <div className="flex flex-wrap gap-2">
          {faq.short.map((chip, i) => (
            <Chip key={chip} p={p} from={0.55 + i * 0.13} label={chip} accent={faq.accent} soft={faq.soft} />
          ))}
        </div>
      </div>
    </article>
  );
}

function StackShell({
  progress, index, children,
}: {
  progress: MotionValue<number>; index: number; children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.012;
  const inAt = index === 0 ? [0, 0.012] : [start - fade, start + fade * 0.7];
  const outAt = index === N - 1 ? [0.988, 1] : [end - fade * 0.7, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [0, 0, 0, -54] : index === N - 1 ? [54, 0, 0, 0] : [54, 0, 0, -54],
  );
  const scale = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0.95] : index === N - 1 ? [0.95, 1, 1, 1] : [0.95, 1, 1, 0.95],
  );
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ opacity, y, scale, visibility, zIndex: index }}
    >
      {children}
    </motion.div>
  );
}

function QuestionList({ active }: { active: number }) {
  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400" aria-hidden="true">
        <MessageCircle size={14} /> You ask — just keep scrolling
      </p>
      <ol className="flex flex-col items-start gap-2" aria-hidden="true">
        {HOME_FAQS.map((faq, i) => {
          const isActive = i === active;
          const done = i < active;
          return (
            <li
              key={faq.id}
              className="rounded-2xl rounded-bl-md border px-4 py-2.5 text-left text-sm font-bold transition-all duration-300 sm:text-[15px]"
              style={
                isActive
                  ? {
                      backgroundColor: faq.accent,
                      borderColor: faq.accent,
                      color: '#fff',
                      transform: 'translateX(8px) scale(1.02)',
                      boxShadow: '0 16px 35px -18px rgba(10,15,30,0.55)',
                    }
                  : {
                      borderColor: '#E2E8F0',
                      backgroundColor: '#F8F9FC',
                      color: done ? '#94A3B8' : '#334155',
                      opacity: done ? 0.65 : 1,
                    }
              }
            >
              {faq.question}
            </li>
          );
        })}
      </ol>
      <Link
        to="/contact"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition-colors hover:text-[#5B5BD6]"
      >
        <span>Your question is different? Ask us</span>
        <ArrowRight size={15} />
      </Link>
    </div>
  );
}

function ProgressRail({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div aria-hidden="true">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-black uppercase tracking-wide text-slate-400 sm:text-xs">
          Question {active + 1} of {N}
        </span>
        <span
          className="text-[11px] font-black uppercase tracking-wide transition-colors duration-300 sm:text-xs"
          style={{ color: HOME_FAQS[active].accent }}
        >
          {HOME_FAQS[active].question}
        </span>
      </div>
      <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#4285F4,#5B5BD6,#7C3AED,#F97316)]"
          style={{ scaleX: fill }}
        />
      </div>
    </div>
  );
}

function StaticFaq({ index }: { index: number }) {
  const p = useMotionValue(1);
  return (
    <div className="relative min-h-[300px]">
      <AnswerCard faq={HOME_FAQS[index]} p={p} index={index} />
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function Slide5_FaqSection() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry / exit hold: pahile uttar purna dislyavarach pudhe,
  // shevatche uttar vachun zalyavarach section sutto.
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const locals = [
    useLocal(progress, 0),
    useLocal(progress, 1),
    useLocal(progress, 2),
    useLocal(progress, 3),
    useLocal(progress, 4),
    useLocal(progress, 5),
    useLocal(progress, 6),
  ];
  const faq = HOME_FAQS[active];

  return (
    <section
      aria-labelledby="homepage-faq"
      className="relative border-t border-slate-200/80 bg-white"
    >
      {/* MATCHED STUDIO TOP HAIRLINE GRADIENT */}
      <motion.div
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.85, ease: EASING }}
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500"
        aria-hidden="true"
      />

      {/* full Q&A for crawlers / screen readers — schema shi julte */}
      <div className="sr-only">
        {HOME_FAQS.map((f) => (
          <div key={f.id}>
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </div>
        ))}
      </div>

      {/* PART 1: comparison — full-screen don buildings scene */}
      <Comparison reduce={reduce} />

      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        {/* PART 2 heading */}
        <div className="mb-4 text-left sm:text-center">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            Real questions, straight answers
          </span>
          <h2 id="homepage-faq" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Ask like a customer. <span className="text-[#7C3AED]">Get a straight answer.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:mx-auto sm:text-base">
            Just keep scrolling — every question in your head opens with its answer. No technical words, no fake promises.
          </p>
        </div>
      </div>

      {reduce ? (
        <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
          {HOME_FAQS.map((f, i) => <StaticFaq key={f.id} index={i} />)}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition-colors hover:text-[#5B5BD6]"
          >
            <span>Your question is different? Ask us</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[355dvh] lg:h-[375dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 transition-[background] duration-500"
              style={{ background: `radial-gradient(720px circle at 84% 14%, ${faq.accent}10, transparent 62%)` }}
              aria-hidden="true"
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-[92px] pt-[88px] sm:px-6 lg:pt-[100px]">
              <ProgressRail progress={progress} active={active} />

              <div className="grid min-h-0 flex-1 items-stretch gap-5 pt-5 lg:grid-cols-12 lg:gap-10">
                <div className="hidden min-h-0 flex-col justify-center lg:col-span-5 lg:flex">
                  <QuestionList active={active} />
                </div>

                <div className="relative min-h-[320px] sm:min-h-[360px] lg:col-span-7 lg:min-h-0">
                  <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400 lg:hidden" aria-hidden="true">
                    <BadgeCheck size={14} /> VOOO LABS answers
                  </p>
                  <div className="absolute inset-0 top-7 lg:top-0">
                    {HOME_FAQS.map((f, i) => (
                      <StackShell key={f.id} progress={progress} index={i}>
                        <AnswerCard faq={f} p={locals[i]} index={i} />
                      </StackShell>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition-colors hover:text-[#5B5BD6] lg:hidden"
              >
                <span>Your question is different? Ask us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

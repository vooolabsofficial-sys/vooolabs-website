import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FileSpreadsheet,
  Laptop,
  Layers,
  Cpu,
  Lock,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import LiquidButton from '../shared/LiquidButton';
import { DuotoneCheckIcon, DuotoneProblemIcon, DuotoneSolutionIcon } from '../shared/StudioIcons';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * Home Solution section — scroll pravas (1000x plan, section 4).
 * No tabs, no buttons, no swipe, no drag, no auto-rotate:
 * the page scroll itself moves through the four services.
 * Scroll down = next service, scroll up = previous service.
 * Excel -> CRM: the scroll is the slider.
 * SEO -> GEO -> AEO: three scenes, one after another, on scroll.
 */

interface Pillar {
  title: string;
  description: string;
}

interface ChapterData {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  ghost: string;
  subtitle: string;
  serviceParam: string;
  serviceState: string;
  route: string;
  icon: React.ElementType;
  accent: string;
  bottleneck: string;
  solution: string;
  pillars: Pillar[];
  facts: string[];
}

const CHAPTERS: ChapterData[] = [
  {
    id: 'websites',
    index: '01',
    title: 'Business Websites',
    shortTitle: 'Websites',
    ghost: 'WEBSITE',
    subtitle: 'Turn visitors into direct inquiries',
    serviceParam: 'websites',
    serviceState: 'Business Websites',
    route: '/services/websites',
    facts: ['Ready in time per project', '100% code is yours', '30-day bug-fix warranty'],
    icon: Laptop,
    accent: '#4285F4',
    bottleneck:
      'Template websites are slow on mobile and hide the important details. Visitors leave in seconds, without calling you.',
    solution:
      'We build a fast, clear website that makes people trust you quickly — and sends enquiries straight to your WhatsApp and phone.',
    pillars: [
      { title: 'Clear in 5 seconds', description: 'Any visitor understands what you do and why to trust you, within seconds.' },
      { title: 'Fast on mobile', description: 'Built from scratch, so it opens fast on any phone and enquiry is one tap.' },
      { title: 'Domain, security, hosting — done', description: 'Domain, SSL security and hosting — we set up everything for you.' },
      { title: '100% code is yours', description: 'You get the full code in your own account. No lock-in, ever.' },
    ],
  },
  {
    id: 'web-apps',
    index: '02',
    title: 'Custom Web Apps & Portals',
    shortTitle: 'Web Apps',
    ghost: 'PORTAL',
    subtitle: 'Self-service logins & live tracking',
    serviceParam: 'web-apps',
    serviceState: 'Custom Web Apps & Portals',
    route: '/services/web-apps',
    facts: ['Time decided per project', '100% code is yours', '30-day bug-fix warranty'],
    icon: Layers,
    accent: '#5B5BD6',
    bottleneck:
      'Your team spends hours daily answering the same calls — "What is my status?", "Please send the bill again."',
    solution:
      'We build a simple login page for your customers and staff — bookings, status and documents, all updated live in one place.',
    pillars: [
      { title: 'Separate logins', description: 'Your team sees everything. Each customer sees only their own work.' },
      { title: 'Customers check themselves', description: 'Live status and documents, so the repeat phone calls stop.' },
      { title: 'Safe and always on', description: 'Works smoothly as your customers and daily work grow.' },
      { title: 'Automatic updates', description: 'WhatsApp and email updates go automatically when something changes.' },
    ],
  },
  {
    id: 'software',
    index: '03',
    title: 'Custom Business Software',
    shortTitle: 'Software',
    ghost: 'SOFTWARE',
    subtitle: 'Unified operations & GST billing',
    serviceParam: 'software',
    serviceState: 'Custom Business Software',
    route: '/services/business-software',
    facts: ['Time decided per project', '100% code is yours', '30-day bug-fix warranty'],
    icon: Cpu,
    accent: '#7C3AED',
    bottleneck:
      'Excel starts failing: stock does not match, GST bills are late, follow-ups are forgotten, and you cannot see what is happening.',
    solution:
      'We build software around how your business actually works — customers, orders, stock and GST billing in one place.',
    pillars: [
      { title: 'Made for your way of working', description: 'Shaped around your staff, your branches and your approvals.' },
      { title: 'GST billing without errors', description: 'Correct bills, order records and payment tracking — no spreadsheet mistakes.' },
      { title: 'See everything, from anywhere', description: 'Daily sales, pending orders and team work — live on your phone.' },
      { title: '100% code is yours', description: 'The software and its code belong to your company, fully.' },
    ],
  },
  {
    id: 'ai-growth',
    index: '04',
    title: 'Google SEO, GEO, AEO & Ads',
    shortTitle: 'Google & AI',
    ghost: 'GOOGLE',
    subtitle: 'SEO, ChatGPT (GEO/AEO) & Google Maps',
    serviceParam: 'seo-ai',
    serviceState: 'Google SEO, GEO, AEO & Ads',
    route: '/seo-ai',
    facts: ['Google + Maps + AI', 'Monthly report', 'No fake ranking promises'],
    icon: Search,
    accent: '#F97316',
    bottleneck:
      'Customers now ask Google, Google Maps and ChatGPT who to choose. If you do not show up there, they choose your competitor.',
    solution:
      'We make your business show up on Google, Maps and AI answers — and run focused ads for people ready to buy.',
    pillars: [
      { title: 'Found on Google and AI', description: 'Your website is set up so Google and ChatGPT can read it and recommend you.' },
      { title: 'Found near you', description: 'A proper Google Maps presence where nearby customers look first.' },
      { title: 'Ads for ready buyers', description: 'Ads shown only to people actively searching for your service.' },
      { title: 'Pages that bring calls', description: 'Fast, simple pages that turn clicks into calls and WhatsApp enquiries.' },
    ],
  },
];

const N = CHAPTERS.length;

/* ───────────────────────── small scroll helpers ───────────────────────── */

/** Local 0→1 progress inside one service's quarter of the scroll. */
function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: the scene settles and stays readable before the
  // next movement starts, so nothing scrolls away half-seen.
  return useTransform(raw, [0, 0.14, 0.86, 1], [0, 0.06, 0.94, 1]);
}

/** Fade + rise driven by scroll range [from, to] of a local progress. */
function Rise({
  p,
  from,
  to,
  className,
  style,
  children,
}: {
  p: MotionValue<number>;
  from: number;
  to: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [26, 0]);
  return (
    <motion.div className={className} style={{ ...style, opacity, y }}>
      {children}
    </motion.div>
  );
}

/* ───────────────────────── scene shell (depth stack) ───────────────────────── */

function SceneShell({
  progress,
  index,
  accent,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  accent: string;
  children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.035;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.6];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade * 0.6, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -70] : [70, 0, 0, -70]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.94] : [0.94, 1, 1, 0.94]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -7] : [7, 0, 0, -7]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ opacity, y, scale, rotateY, visibility, transformPerspective: 1100, zIndex: index }}
    >
      <div className="relative h-full overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_28px_56px_-28px_rgba(10,15,30,0.4)]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(10,15,30,0.07) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(460px circle at 88% -10%, ${accent}2b, transparent 65%)` }}
        />
        <span className="absolute right-3 top-3 z-20 rounded-full bg-slate-900 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
          Demo preview
        </span>
        <div className="relative flex h-full flex-col justify-center p-4 sm:p-6">{children}</div>
      </div>
    </motion.div>
  );
}

/* ───────────────────────── 01 · Websites scene ───────────────────────── */

function WebsiteScene({ p, accent }: { p: MotionValue<number>; accent: string }) {
  const loadW = useTransform(p, [0, 0.3], [8, 100]);
  const loadWidth = useMotionTemplate`${loadW}%`;
  const waX = useTransform(p, [0.55, 0.85], [70, 0]);
  const waOpacity = useTransform(p, [0.55, 0.8], [0, 1]);
  const waRotate = useTransform(p, [0.55, 0.9], [4, -1]);
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[240px_1fr] sm:gap-6">
      {/* phone, front layer */}
      <div className="relative mx-auto w-[190px] shrink-0 rounded-[30px] border-[6px] border-slate-900 bg-white shadow-[0_30px_55px_-20px_rgba(10,15,30,0.55)] sm:w-[240px]">
        <div className="px-4 pb-5 pt-3">
          <p className="text-center font-mono text-[9px] text-slate-400">yourbusiness.in</p>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <motion.div className="h-full rounded-full" style={{ width: loadWidth, backgroundColor: accent }} />
          </div>
          <Rise p={p} from={0.18} to={0.42}>
            <p className="mt-3.5 text-[16px] font-extrabold leading-snug text-slate-900">Your business, done properly.</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Clear services. Real work. Prices and process — no confusion.
            </p>
          </Rise>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['Services', 'Our work', 'Reviews'].map((t, i) => (
              <Rise key={t} p={p} from={0.3 + i * 0.09} to={0.48 + i * 0.09}>
                <span className="block rounded-full px-2.5 py-1 text-[10px] font-bold" style={{ backgroundColor: `${accent}18`, color: accent }}>
                  {t}
                </span>
              </Rise>
            ))}
          </div>
          <Rise p={p} from={0.45} to={0.65} className="mt-4">
            <span className="flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-500 py-2.5 text-xs font-bold text-white shadow-[0_12px_24px_-10px_rgba(16,185,129,0.8)]">
              <MessageCircle size={13} /> Enquire on WhatsApp
            </span>
          </Rise>
        </div>
      </div>

      {/* side story, back layer */}
      <div className="relative hidden sm:block">
        <ul className="space-y-3 text-[15px] font-medium text-slate-700">
          {[
            'What you do — clear in one line',
            'Why trust you — work, reviews, process',
            'How to reach you — one tap, always visible',
          ].map((t, i) => (
            <Rise key={t} p={p} from={0.25 + i * 0.13} to={0.45 + i * 0.13}>
              <li className="flex gap-2.5">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: accent }} /> {t}
              </li>
            </Rise>
          ))}
        </ul>
        {/* WhatsApp enquiry card floats in front */}
        <motion.div
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_24px_44px_-18px_rgba(10,15,30,0.45)]"
          style={{ x: waX, opacity: waOpacity, rotate: waRotate }}
        >
          <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
              <MessageCircle size={15} />
            </span>
            New enquiry on your WhatsApp
          </p>
          <p className="mt-2.5 rounded-xl bg-[#F8F9FC] px-3 py-2 text-xs leading-relaxed text-slate-600">
            “Hello, I saw your website. I want details and pricing. Please call me.”
          </p>
          <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 size={14} /> No form-filling. Straight to you.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────── 02 · Web Apps scene ───────────────────────── */

function PortalScene({ p, accent }: { p: MotionValue<number>; accent: string }) {
  const loginOpacity = useTransform(p, [0.25, 0.45], [1, 0]);
  const loginScale = useTransform(p, [0.25, 0.45], [1, 0.92]);
  const loginY = useTransform(p, [0.25, 0.45], [0, -34]);
  const statusOpacity = useTransform(p, [0.38, 0.55], [0, 1]);
  const statusY = useTransform(p, [0.38, 0.6], [44, 0]);
  const fill = useTransform(p, [0.5, 0.8], [0.04, 0.78]);
  const stages = ['Booked', 'In progress', 'Ready', 'Done'];
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <p className="mb-3 flex items-center gap-2 font-mono text-[10px] text-slate-400">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
        </span>
        portal.yourbusiness.in
      </p>

      <div className="relative min-h-[260px] sm:min-h-[330px]">
        {/* login card, moves back as scroll goes on */}
        <motion.div
          className="absolute inset-x-0 top-0 mx-auto max-w-sm rounded-2xl border border-slate-200 bg-[#F8F9FC] p-5 shadow-[0_24px_44px_-20px_rgba(10,15,30,0.4)]"
          style={{ opacity: loginOpacity, scale: loginScale, y: loginY }}
        >
          <p className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
            <Lock size={16} style={{ color: accent }} /> Customer login
          </p>
          <div className="mt-4 space-y-2.5">
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-xs text-slate-600">98••• •••21</div>
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-xs text-slate-600">OTP · · · ·</div>
          </div>
          <span className="mt-4 block rounded-lg py-2.5 text-center text-sm font-bold text-white" style={{ backgroundColor: accent }}>
            Open my portal →
          </span>
          <p className="mt-2.5 text-center text-[11px] text-slate-500">Each customer sees only their own work. Your team sees all.</p>
        </motion.div>

        {/* live status, rises in front */}
        <motion.div
          className="absolute inset-x-0 top-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_30px_55px_-22px_rgba(10,15,30,0.5)]"
          style={{ opacity: statusOpacity, y: statusY }}
        >
          <p className="text-[15px] font-bold text-slate-900">Demo Customer A — order status</p>
          <div className="relative mt-6">
            <span className="absolute left-4 right-4 top-4 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200">
              <motion.span className="block h-full origin-left rounded-full" style={{ scaleX: fill, backgroundColor: accent }} />
            </span>
            <div className="relative flex items-start justify-between">
              {stages.map((s, i) => (
                <div key={s} className="flex w-16 flex-col items-center gap-2 text-center">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full text-white shadow-md"
                    style={{ backgroundColor: i < 3 ? accent : '#CBD5E1' }}
                  >
                    <CheckCircle2 size={16} />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <Rise p={p} from={0.68} to={0.88} className="mt-5">
            <p className="flex items-center gap-2 rounded-xl bg-[#F8F9FC] px-3.5 py-2.5 text-xs font-semibold text-slate-700">
              <Bell size={14} style={{ color: accent }} /> WhatsApp alert sent automatically: “Your order is ready.”
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Customers help themselves — <span className="font-bold text-slate-900">the “what is my status?” calls stop.</span>
            </p>
            <div className="mt-4 hidden grid-cols-3 gap-2.5 sm:grid">
              {[
                { t: 'Demo Customer A', s: 'Ready', c: accent },
                { t: 'Demo Customer B', s: 'In progress', c: '#F97316' },
                { t: 'Demo Customer C', s: 'Booked', c: '#4285F4' },
              ].map((r) => (
                <div key={r.t} className="rounded-xl border border-slate-200 bg-white p-3 shadow-[0_10px_22px_-12px_rgba(10,15,30,0.3)]">
                  <p className="text-[11px] font-bold text-slate-900">{r.t}</p>
                  <span className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: r.c }}>{r.s}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 hidden text-[11px] font-semibold text-slate-400 sm:block">Owner view — every customer, live, in one place.</p>
          </Rise>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────── 03 · Software scene (scroll = slider) ───────────────────────── */

function SoftwareScene({ p, accent }: { p: MotionValue<number>; accent: string }) {
  // The scroll itself is the slider: Excel mess -> clean system.
  const reveal = useTransform(p, [0.08, 0.88], [4, 97]);
  const clipRight = useTransform(reveal, (v) => 100 - v);
  const clip = useMotionTemplate`inset(0 ${clipRight}% 0 0)`;
  const dividerLeft = useMotionTemplate`${reveal}%`;
  const cleanLabel = useTransform(p, [0.45, 0.65], [0.35, 1]);
  const messLabel = useTransform(p, [0.35, 0.6], [1, 0.35]);
  return (
    <div>
      <div className="relative min-h-[248px] overflow-hidden rounded-2xl border border-slate-200 shadow-[0_24px_44px_-20px_rgba(10,15,30,0.4)] sm:min-h-[320px]">
        {/* Excel side */}
        <div className="absolute inset-0 bg-[#F8F9FC] p-4 sm:p-5">
          <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-700">
            <FileSpreadsheet size={16} className="text-emerald-600" /> customers-final-v3.xlsx
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-600">the mess today</span>
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white text-[11px] sm:text-xs">
            {[
              ['Demo Customer A', 'Call?', '—'],
              ['Demo Customer B', 'Number missing', 'Order?'],
              ['Demo Customer C', 'Follow-up?', 'Bill pending'],
              ['Demo Customer D', 'Stock mismatch', '—'],
            ].map((r, i) => (
              <div key={i} className={`grid grid-cols-3 gap-2 px-3 py-3 ${i % 2 ? 'bg-slate-50' : ''} ${i === 1 ? 'rotate-[-0.4deg]' : ''}`}>
                <span className="font-semibold text-slate-700">{r[0]}</span>
                <span className="font-semibold text-red-500">{r[1]}</span>
                <span className="text-slate-400">{r[2]}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-500">Forgotten follow-ups. Wrong stock. Late GST bills.</p>
        </div>

        {/* Clean system, revealed by scrolling */}
        <motion.div
          className="absolute inset-0 p-4 sm:p-5"
          style={{ clipPath: clip, background: `linear-gradient(135deg, #ffffff 55%, ${accent}14)` }}
        >
          <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
            Your business software
            <span className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: accent }}>
              one clean system
            </span>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-2.5">
            {[
              { t: 'Customers', d: 'Every enquiry saved, reminder set', c: '#4285F4' },
              { t: 'Orders & stock', d: 'Live stock, no mismatch', c: '#F97316' },
              { t: 'GST billing', d: 'Correct invoice in one click', c: '#10B981' },
            ].map((c) => (
              <div key={c.t} className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_14px_28px_-14px_rgba(10,15,30,0.35)]">
                <span className="block h-1.5 w-8 rounded-full" style={{ backgroundColor: c.c }} />
                <p className="mt-2 text-[13px] font-extrabold text-slate-900">{c.t}</p>
                <p className="mt-0.5 hidden text-[11px] leading-relaxed text-slate-500 sm:block">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs font-bold" style={{ color: accent }}>
            <Bell size={13} /> Reminder today: call Demo Customer A · Invoice ready
          </p>
        </motion.div>

        {/* divider follows the scroll */}
        <motion.div className="pointer-events-none absolute inset-y-0 w-0.5 bg-slate-900/70" style={{ left: dividerLeft }}>
          <span className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900 text-[10px] font-extrabold text-white shadow-lg">
            ⇔
          </span>
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-between text-[13px] font-extrabold">
        <motion.span className="text-slate-900" style={{ opacity: messLabel }}>Excel chaos</motion.span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">keep scrolling</span>
        <motion.span style={{ color: accent, opacity: cleanLabel }}>Your software →</motion.span>
      </div>
    </div>
  );
}

/* ───────────────────────── 04 · SEO / GEO / AEO scenes ───────────────────────── */

function SubScene({
  p,
  slot,
  children,
}: {
  p: MotionValue<number>;
  slot: number;
  children: React.ReactNode;
}) {
  const a = slot / 3;
  const b = (slot + 1) / 3;
  const fade = 0.07;
  const inputs = slot === 0 ? [0, 0.02, b - fade, b + fade] : slot === 2 ? [a - fade, a + fade, 0.98, 1] : [a - fade, a + fade, b - fade, b + fade];
  const opacity = useTransform(p, inputs, slot === 0 ? [1, 1, 1, 0] : slot === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, inputs, slot === 0 ? [0, 0, 0, -46] : [46, 0, 0, -46]);
  const scale = useTransform(p, inputs, slot === 0 ? [1, 1, 1, 0.95] : [0.95, 1, 1, 0.95]);
  return (
    <motion.div className="absolute inset-0" style={{ opacity, y, scale, zIndex: slot }}>
      {children}
    </motion.div>
  );
}

function SearchScene({ p, accent }: { p: MotionValue<number>; accent: string }) {
  const labels = [
    { id: 'SEO', where: 'Google search list' },
    { id: 'GEO', where: 'AI recommends you' },
    { id: 'AEO', where: 'Direct answer box' },
  ];
  return (
    <div>
      {/* labels light up as the scroll reaches them — not tabs */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        {labels.map((m, i) => (
          <SearchLabel key={m.id} p={p} slot={i} accent={accent} label={m.id} where={m.where} />
        ))}
      </div>

      <div className="relative min-h-[252px] sm:min-h-[315px]">
        {/* SEO */}
        <SubScene p={p} slot={0}>
          <div className="mb-3 flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FC] px-4 py-2.5">
            <Search size={15} className="shrink-0 text-slate-400" />
            <span className="truncate text-sm font-medium text-slate-700">best business near me</span>
          </div>
          <div className="space-y-2.5">
            <div
              className="rounded-2xl border-2 bg-white p-4 shadow-[0_22px_40px_-18px_rgba(10,15,30,0.45)]"
              style={{ borderColor: accent }}
            >
              <p className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                yourbusiness.in
                <span className="rounded-full bg-orange-50 px-2 py-0.5 font-sans text-[10px] font-bold text-orange-700">↑ #1 result</span>
              </p>
              <p className="mt-0.5 text-base font-bold" style={{ color: accent }}>Your Business — found first</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                <Star size={11} className="fill-amber-400 text-amber-400" /> Reviews · <MapPin size={11} /> Maharashtra · Call &amp; WhatsApp buttons
              </p>
            </div>
            {['Competitor one', 'Competitor two'].map((c) => (
              <div key={c} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 opacity-55">
                <p className="text-sm font-semibold text-slate-500">{c}</p>
                <p className="text-[11px] text-slate-400">Below you — customers rarely scroll this far.</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-800">
            <span style={{ color: accent }}>SEO</span> — when people search on Google, your business comes up first.
          </p>
        </SubScene>

        {/* GEO */}
        <SubScene p={p} slot={1}>
          <div className="mx-auto max-w-md">
            <div className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
              Which company should I choose in Maharashtra?
            </div>
            <div className="mt-3 rounded-2xl rounded-bl-md border border-slate-200 bg-white p-4 shadow-[0_22px_40px_-18px_rgba(10,15,30,0.4)]">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
                <Sparkles size={13} /> AI answer
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                “<span className="font-extrabold text-slate-950">Your Business</span> is a trusted option — clear
                services, good reviews, and they serve across Maharashtra.”
              </p>
              <p className="mt-2.5 font-mono text-[10px] text-slate-400">Source: yourbusiness.in · read and recommended by AI</p>
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-800">
              <span style={{ color: accent }}>GEO</span> — when people ask ChatGPT or Gemini, the AI names your business.
            </p>
          </div>
        </SubScene>

        {/* AEO */}
        <SubScene p={p} slot={2}>
          <div className="mb-3 flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FC] px-4 py-2.5">
            <Search size={15} className="shrink-0 text-slate-400" />
            <span className="truncate text-sm font-medium text-slate-700">how much does a business website cost in Maharashtra?</span>
          </div>
          <div className="rounded-2xl border-2 bg-white p-4 shadow-[0_22px_40px_-18px_rgba(10,15,30,0.45)]" style={{ borderColor: accent }}>
            <p className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
              Direct answer · from your website
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              The time is decided after we see your project — clear before work starts. With{' '}
              <span className="font-extrabold text-slate-950">Your Business</span>, you own 100% of the code — no
              templates, no lock-in.
            </p>
            <p className="mt-2.5 font-mono text-[10px] text-slate-400">yourbusiness.in — answer shown before all other results</p>
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-800">
            <span style={{ color: accent }}>AEO</span> — when people ask a question, your business is the direct answer.
          </p>
        </SubScene>
      </div>
    </div>
  );
}

function SearchLabel({
  p,
  slot,
  accent,
  label,
  where,
}: {
  p: MotionValue<number>;
  slot: number;
  accent: string;
  label: string;
  where: string;
}) {
  const a = slot / 3;
  const b = (slot + 1) / 3;
  const active = useTransform(p, (v) => (v >= a - 0.02 && v < b ? 1 : 0.38));
  const fill = useTransform(p, [a, b], [0, 1]);
  return (
    <motion.div
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white px-3 py-2.5"
      style={{ opacity: active }}
    >
      <span className="block text-sm font-extrabold tracking-wide" style={{ color: accent }}>{label}</span>
      <span className="block text-[10px] font-semibold text-slate-500">{where}</span>
      <span className="mt-2 block h-1 overflow-hidden rounded-full bg-slate-100">
        <motion.span className="block h-full origin-left rounded-full" style={{ scaleX: fill, backgroundColor: accent }} />
      </span>
    </motion.div>
  );
}

/* ───────────────────────── progress rail (not buttons) ───────────────────────── */

function RailSegment({
  progress,
  chapter,
  index,
  active,
}: {
  progress: MotionValue<number>;
  chapter: ChapterData;
  index: number;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  const Icon = chapter.icon;
  return (
    <div className="min-w-0 flex-1">
      <div
        className={`flex items-center gap-1.5 text-[11px] font-extrabold transition-colors duration-300 sm:text-[13px] ${
          active ? 'text-slate-950' : 'text-slate-400'
        }`}
      >
        <Icon size={15} style={{ color: chapter.accent }} className="shrink-0" />
        <span className="truncate">{chapter.shortTitle}</span>
        <span className="ml-auto hidden font-mono text-[10px] text-slate-300 sm:inline">{chapter.index}</span>
      </div>
      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-200/80">
        <motion.span className="block h-full origin-left rounded-full" style={{ scaleX: fill, backgroundColor: chapter.accent }} />
      </span>
    </div>
  );
}

/* ───────────────────────── left text ───────────────────────── */

function ChapterText({ chapter }: { chapter: ChapterData }) {
  return (
    <div>
      <p className="font-mono text-xs font-extrabold uppercase tracking-widest" style={{ color: chapter.accent }}>
        {chapter.index} · {chapter.subtitle}
      </p>
      <h3 className="mt-1.5 text-[25px] font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl lg:text-[38px]">
        {chapter.title}
      </h3>

      <div className="mt-3.5 hidden space-y-3 lg:block">
        <div className="border-l-2 border-slate-300 py-0.5 pl-4">
          <div className="mb-1 flex items-center gap-2">
            <DuotoneProblemIcon size={15} />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">The problem today</span>
          </div>
          <p className="text-[15px] leading-relaxed text-slate-600">{chapter.bottleneck}</p>
        </div>
        <div className="border-l-2 py-0.5 pl-4" style={{ borderColor: chapter.accent }}>
          <div className="mb-1 flex items-center gap-2">
            <DuotoneSolutionIcon size={15} accentColor={chapter.accent} />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: chapter.accent }}>
              What we build for you
            </span>
          </div>
          <p className="text-[15px] font-medium leading-relaxed text-slate-900">{chapter.solution}</p>
        </div>
      </div>
      <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-slate-800 lg:hidden">{chapter.solution}</p>

      <ul className="mt-4 hidden gap-x-5 gap-y-2.5 sm:grid sm:grid-cols-2 lg:grid">
        {chapter.pillars.map((pillar) => (
          <li key={pillar.title} className="flex items-start gap-2.5">
            <DuotoneCheckIcon size={19} accentColor={chapter.accent} className="mt-0.5 shrink-0" />
            <span>
              <span className="block text-sm font-bold leading-snug text-slate-900">{pillar.title}</span>
              
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 hidden flex-wrap items-center gap-2 sm:flex">
        {chapter.facts.map((f) => (
          <span
            key={f}
            className="rounded-full px-3 py-1.5 text-[11px] font-extrabold sm:text-xs"
            style={{ backgroundColor: `${chapter.accent}16`, color: chapter.accent }}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="mt-4 hidden flex-wrap items-center gap-3 lg:flex">
        <LiquidButton
          to={`/contact?service=${chapter.serviceParam}`}
          state={{ selectedService: chapter.serviceState }}
          variant="primary"
          rounded="pill"
          size="md"
          magnetic={true}
        >
          <span>Ask price &amp; time</span>
          <ArrowRight size={16} />
        </LiquidButton>
        <LiquidButton to={chapter.route} variant="secondary" rounded="pill" size="md" magnetic={true}>
          <span>See this service</span>
        </LiquidButton>
      </div>
    </div>
  );
}

/* ───────────────────────── static fallback (reduced motion) ───────────────────────── */

function StaticScene({ chapter, index }: { chapter: ChapterData; index: number }) {
  // Final state of each scene, readable without any scrolling.
  const end = useMotionValue((index + 1) / N - 0.001);
  const p = useLocal(end, index);
  return (
    <div className="relative h-[430px] sm:h-[460px]">
      <SceneShell progress={end} index={index} accent={chapter.accent}>
        {chapter.id === 'websites' && <WebsiteScene p={p} accent={chapter.accent} />}
        {chapter.id === 'web-apps' && <PortalScene p={p} accent={chapter.accent} />}
        {chapter.id === 'software' && <SoftwareScene p={p} accent={chapter.accent} />}
        {chapter.id === 'ai-growth' && <SearchScene p={p} accent={chapter.accent} />}
      </SceneShell>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function Slide3_SolutionExplorer() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: first scene is fully on screen before it starts
  // moving, last scene stays readable before the section releases.
  const progress = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const local0 = useLocal(progress, 0);
  const local1 = useLocal(progress, 1);
  const local2 = useLocal(progress, 2);
  const local3 = useLocal(progress, 3);
  const locals = [local0, local1, local2, local3];
  const ghostX = useTransform(progress, [0, 1], ['4%', '-16%']);
  const chapter = CHAPTERS[active];

  return (
    <section className="relative border-b border-slate-200/80 bg-white" aria-label="Capabilities and Real-World Fit">
      {/* full copy for crawlers / screen readers — nothing hides behind a click */}
      <div className="sr-only">
        {CHAPTERS.map((c) => (
          <div key={c.id}>
            <h3>{c.title}</h3>
            <p>{c.bottleneck}</p>
            <p>{c.solution}</p>
            <ul>
              {c.pillars.map((pl) => (
                <li key={pl.title}>
                  {pl.title}: {pl.description}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="text-left"
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
            WHAT WE BUILD FOR YOU
          </span>
          <h2 id="core-solutions" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Four services. One goal: more customers, less manual work.
          </h2>
          <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-slate-600 sm:text-lg">
            Slow website, forgotten follow-ups, Excel chaos, or not found on Google — just keep scrolling and watch
            each fix work.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
          {CHAPTERS.map((c, i) => (
            <div key={c.id} className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ChapterText chapter={c} />
              </div>
              <div className="lg:col-span-7">
                <StaticScene chapter={c} index={i} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[400dvh] lg:h-[460dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            {/* soft colour wash follows the active service */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(760px circle at 82% 18%, ${chapter.accent}17, transparent 62%)` }}
              aria-hidden="true"
            />
            {/* giant ghost word drifting behind, depth layer */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute top-[15%] select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight lg:text-[8.5rem]"
              style={{
                x: ghostX,
                color: 'transparent',
                WebkitTextStroke: `1.5px ${chapter.accent}1f`,
              }}
            >
              {CHAPTERS.map((c) => c.ghost).join('  ·  ')}
            </motion.span>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[88px] pt-[92px] sm:px-6 sm:pb-[96px] lg:pt-[104px]">
              {/* progress rail */}
              <div className="flex gap-3 sm:gap-5" aria-hidden="true">
                {CHAPTERS.map((c, i) => (
                  <RailSegment key={c.id} progress={progress} chapter={c} index={i} active={i === active} />
                ))}
              </div>

              <div className="grid min-h-0 flex-1 items-center gap-4 pt-4 lg:grid-cols-12 lg:gap-10 lg:pt-6">
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={chapter.id}
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.38, ease: EASING }}
                    >
                      <ChapterText chapter={chapter} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative h-[35dvh] min-h-[272px] sm:h-[44dvh] lg:col-span-7 lg:h-[min(460px,54dvh)] lg:min-h-[340px]">
                  {CHAPTERS.map((c, i) => (
                    <SceneShell key={c.id} progress={progress} index={i} accent={c.accent}>
                      {c.id === 'websites' && <WebsiteScene p={locals[i]} accent={c.accent} />}
                      {c.id === 'web-apps' && <PortalScene p={locals[i]} accent={c.accent} />}
                      {c.id === 'software' && <SoftwareScene p={locals[i]} accent={c.accent} />}
                      {c.id === 'ai-growth' && <SearchScene p={locals[i]} accent={c.accent} />}
                    </SceneShell>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React, { useRef, useState } from 'react';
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
  ArrowRight, Boxes, Check, LayoutDashboard, MapPin, MessageSquare,
  Search, Sparkles, Store,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * "One business. Watch it grow." — scroll pravas (1000x plan, section 5).
 * No business tabs, no stage tabs, no Next button, no auto-advance:
 * the page scroll itself grows one demo business through four stages —
 * website -> customer portal -> business software -> found on Google & AI.
 * The same frame stays on screen; only its state changes.
 * Honest demo only: never presented as client work.
 */

const SHOP = {
  domain: 'yourshop.in',
  hero: 'New stock every week. Visit or order on WhatsApp.',
  items: ['New arrivals', 'Best prices', 'Home delivery'],
  enquiry: 'New enquiry: “Is this in stock?”',
  portalTitle: 'Customer order status',
  portalSteps: ['Order placed', 'Packed', 'Out for delivery'],
  softwareRows: [
    { label: 'Customers & follow-ups', tag: 'Reminder set' },
    { label: 'Stock', tag: 'Low-stock alert' },
    { label: 'GST billing', tag: 'Invoice ready' },
  ],
  query: 'best shop near me',
};

const STAGES = [
  {
    label: 'Website', short: 'Website', ghost: 'WEBSITE', accent: '#4285F4', route: '/services/websites',
    heading: 'First, people find you.',
    caption: 'A clear website where customers see your products and enquire in one tap.',
  },
  {
    label: 'Customer portal', short: 'Portal', ghost: 'PORTAL', accent: '#5B5BD6', route: '/services/web-apps',
    heading: 'Then customers track it themselves.',
    caption: 'Order status on their phone — so the “where is my order?” calls stop.',
  },
  {
    label: 'Business software', short: 'Software', ghost: 'SOFTWARE', accent: '#7C3AED', route: '/services/business-software',
    heading: 'Inside, one system runs the day.',
    caption: 'Customers, stock and GST billing in one screen — not scattered in Excel.',
  },
  {
    label: 'Found on Google & AI', short: 'Google & AI', ghost: 'GOOGLE', accent: '#F97316', route: '/seo-ai',
    heading: 'Finally, new customers find you.',
    caption: 'Google search and AI answers send nearby customers straight to your business.',
  },
];

const N = STAGES.length;

/* ───────────────────────── small scroll helpers ───────────────────────── */

/** Local 0→1 progress inside one stage's quarter of the scroll, with hold. */
function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: the scene settles and stays readable before moving on.
  return useTransform(raw, [0, 0.16, 0.84, 1], [0, 0.07, 0.93, 1]);
}

function Rise({
  p, from, to, className, children,
}: {
  p: MotionValue<number>; from: number; to: number;
  className?: string; children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [22, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

/* ───────────────────────── scenes (same business, growing) ───────────────────────── */

function WebsiteScene({ p }: { p: MotionValue<number> }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)] sm:p-5">
      <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
        <span className="h-2 w-2 rounded-full bg-[#F97316]" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500">{SHOP.domain}</span>
      </div>
      <p className="pt-3 text-base font-extrabold leading-snug text-slate-900 sm:text-lg">{SHOP.hero}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {SHOP.items.map((item, i) => (
          <Rise key={item} p={p} from={0.12 + i * 0.14} to={0.34 + i * 0.14}>
            <span className="inline-block rounded-full bg-[#4285F4]/10 px-2.5 py-1 text-[11px] font-bold text-[#4285F4]">
              {item}
            </span>
          </Rise>
        ))}
      </div>
      <Rise p={p} from={0.55} to={0.8} className="mt-4">
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800 sm:text-sm">
          <MessageSquare size={15} className="shrink-0" /> {SHOP.enquiry}
        </div>
      </Rise>
    </div>
  );
}

function PortalScene({ p }: { p: MotionValue<number> }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)] sm:p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 sm:text-base">
          <LayoutDashboard size={16} className="text-[#5B5BD6]" /> {SHOP.portalTitle}
        </span>
        <span className="rounded-full bg-[#5B5BD6]/10 px-2 py-0.5 text-[10px] font-bold text-[#5B5BD6]">Live</span>
      </div>
      <ol className="mt-4 space-y-3">
        {SHOP.portalSteps.map((step, i) => (
          <Rise key={step} p={p} from={0.12 + i * 0.2} to={0.36 + i * 0.2}>
            <li className="flex items-center gap-2.5 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5B5BD6] text-white">
                <Check size={12} strokeWidth={3.5} />
              </span>
              <span className="font-semibold text-slate-800">{step}</span>
              {i === SHOP.portalSteps.length - 1 && (
                <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                  <MessageSquare size={11} /> Customer told on WhatsApp
                </span>
              )}
            </li>
          </Rise>
        ))}
      </ol>
      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:text-sm">Your customer sees this on their phone. No status calls.</p>
    </div>
  );
}

function SoftwareScene({ p }: { p: MotionValue<number> }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)] sm:p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 sm:text-base">
          <Boxes size={16} className="text-[#7C3AED]" /> Your daily work, one screen
        </span>
        <span className="font-mono text-[10px] text-slate-400">CRM · ERP · GST</span>
      </div>
      <ul className="mt-2 divide-y divide-slate-100">
        {SHOP.softwareRows.map((row, i) => (
          <Rise key={row.label} p={p} from={0.12 + i * 0.2} to={0.38 + i * 0.2}>
            <li className="flex items-center justify-between py-3 text-sm">
              <span className="font-semibold text-slate-800">{row.label}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED]/10 px-2 py-0.5 text-[10px] font-bold text-[#7C3AED]">
                <Check size={10} strokeWidth={3.5} /> {row.tag}
              </span>
            </li>
          </Rise>
        ))}
      </ul>
      <p className="border-t border-slate-100 pt-3 text-xs text-slate-500 sm:text-sm">Built around how your business already runs.</p>
    </div>
  );
}

function FoundScene({ p }: { p: MotionValue<number> }) {
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)] sm:p-5">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 sm:text-sm">
          <Search size={14} className="text-[#F97316]" /> {SHOP.query}
        </div>
        <Rise p={p} from={0.18} to={0.45} className="mt-3">
          <div className="rounded-xl border-2 border-[#F97316]/60 bg-[#F97316]/5 px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900 sm:text-base">
              <MapPin size={14} className="text-[#F97316]" /> Your Shop <span className="rounded bg-[#F97316] px-1.5 py-0.5 text-[9px] font-bold text-white">Demo</span>
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-slate-500">{SHOP.domain} · Maharashtra</p>
          </div>
        </Rise>
        <p className="mt-2 px-1 text-xs text-slate-400">Other businesses below…</p>
      </div>
      <Rise p={p} from={0.5} to={0.78}>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)] sm:p-5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
            <Sparkles size={12} /> AI answer
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            “For this, <strong className="text-slate-900">Your Shop</strong> is a good option — see {SHOP.domain}.”
          </p>
        </div>
      </Rise>
    </div>
  );
}

const SCENES = [WebsiteScene, PortalScene, SoftwareScene, FoundScene];

/* ───────────────────────── depth-stack shell ───────────────────────── */

function SceneShell({
  progress, index, accent, children,
}: {
  progress: MotionValue<number>; index: number; accent: string; children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.022;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.6];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade * 0.6, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -64] : [64, 0, 0, -64]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.94] : [0.94, 1, 1, 0.94]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -6] : [6, 0, 0, -6]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ opacity, y, scale, rotateY, visibility, transformPerspective: 1100, zIndex: index }}
    >
      <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[26px] border border-slate-200 bg-[#F8F9FC] p-4 shadow-[0_28px_56px_-28px_rgba(10,15,30,0.4)] sm:p-6">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(440px circle at 88% -10%, ${accent}24, transparent 65%)` }}
        />
        <span className="absolute right-3 top-3 z-20 rounded-full bg-slate-900 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
          Demo preview
        </span>
        <div className="relative">{children}</div>
      </div>
    </motion.div>
  );
}

function RailSegment({
  progress, index, active,
}: {
  progress: MotionValue<number>; index: number; active: boolean;
}) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  const stage = STAGES[index];
  return (
    <div className="min-w-0 flex-1" aria-hidden="true">
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="h-full origin-left rounded-full"
          style={{ scaleX: fill, backgroundColor: stage.accent }}
        />
      </div>
      <p
        className="mt-1.5 truncate text-[10px] font-bold leading-tight sm:text-[11px]"
        style={{ color: active ? '#0F172A' : '#94A3B8' }}
      >
        {stage.short}
      </p>
    </div>
  );
}

function StageText({ index }: { index: number }) {
  const stage = STAGES[index];
  return (
    <div>
      <p className="font-mono text-[11px] font-black uppercase tracking-[0.16em]" style={{ color: stage.accent }}>
        Step {index + 1} of 4 · {stage.label}
      </p>
      <h3 className="mt-2 text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
        {stage.heading}
      </h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">{stage.caption}</p>
      <Link
        to={stage.route}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
        style={{ backgroundColor: stage.accent }}
      >
        See this service <ArrowRight size={15} />
      </Link>
    </div>
  );
}

function StaticStage({ index }: { index: number }) {
  const p = useMotionValue(1);
  const Scene = SCENES[index];
  return (
    <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5"><StageText index={index} /></div>
      <div className="relative rounded-[26px] border border-slate-200 bg-[#F8F9FC] p-4 sm:p-6 lg:col-span-7">
        <span className="absolute right-3 top-3 z-20 rounded-full bg-slate-900 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
          Demo preview
        </span>
        <Scene p={p} />
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function WorkDemoSection() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: first stage fully visible before it moves,
  // last stage stays readable before the section releases.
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
  const ghostX = useTransform(progress, [0, 1], ['4%', '-14%']);
  const stage = STAGES[active];

  return (
    <section aria-labelledby="homepage-what-we-build" className="relative border-t border-slate-200/80 bg-white">
      {/* full copy for crawlers / screen readers */}
      <div className="sr-only">
        <p>
          Demo preview of one shop growing in four steps. This is not client work —
          real projects are shown only with permission. The same growth applies to
          clinics, traders and service businesses.
        </p>
        <ol>
          {STAGES.map((s) => (
            <li key={s.label}>{s.label}: {s.heading} {s.caption}</li>
          ))}
        </ol>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="max-w-2xl text-left"
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#4285F4]">What we build</span>
          <h2 id="homepage-what-we-build" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            One business. <span className="text-[#5B5BD6]">Watch it grow.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <Store size={15} className="mr-1.5 inline -mt-0.5 text-[#5B5BD6]" />
            Demo preview — your business could look like this. Just keep scrolling:
            website, portal, software, then found on Google &amp; AI. The same growth
            works for a clinic, trader or service business. Real projects are shown
            only with permission.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 sm:px-6">
          {STAGES.map((s, i) => <StaticStage key={s.label} index={i} />)}
          <p className="text-center text-sm font-medium text-slate-500">
            Your project could be the next one here — shown only with your permission.
          </p>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[340dvh] lg:h-[380dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(760px circle at 82% 18%, ${stage.accent}14, transparent 62%)` }}
              aria-hidden="true"
            />
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute top-[19%] select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight lg:text-[8.5rem]"
              style={{
                x: ghostX,
                color: 'transparent',
                WebkitTextStroke: `1.5px ${stage.accent}1f`,
              }}
            >
              {STAGES.map((s) => s.ghost).join('  ·  ')}
            </motion.span>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[92px] pt-[92px] sm:px-6 lg:pt-[104px]">
              <div className="flex gap-3 sm:gap-5">
                {STAGES.map((s, i) => (
                  <RailSegment key={s.label} progress={progress} index={i} active={i === active} />
                ))}
              </div>

              <div className="grid min-h-0 flex-1 items-center gap-4 pt-4 lg:grid-cols-12 lg:gap-10 lg:pt-6">
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={stage.label}
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.38, ease: EASING }}
                    >
                      <StageText index={active} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative h-[38dvh] min-h-[288px] sm:h-[46dvh] lg:col-span-7 lg:h-[min(460px,54dvh)] lg:min-h-[340px]">
                  {STAGES.map((s, i) => {
                    const Scene = SCENES[i];
                    return (
                      <SceneShell key={s.label} progress={progress} index={i} accent={s.accent}>
                        <Scene p={locals[i]} />
                      </SceneShell>
                    );
                  })}
                </div>
              </div>

              <p className="hidden pt-2 text-center text-sm font-medium text-slate-500 lg:block">
                Your project could be the next one here — shown only with your permission.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

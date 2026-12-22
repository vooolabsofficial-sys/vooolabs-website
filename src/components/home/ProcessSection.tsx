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
  ArrowRight, BadgeCheck, Check, Globe2, KeyRound, MessageCircle,
  MonitorSmartphone, PenTool, PhoneCall, Rocket, Search, ShieldCheck, Sparkles,
} from 'lucide-react';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * "Your project, stop by stop." — scroll pravas (1000x plan, section 6).
 * No project tabs, no stop buttons, no Back/Next:
 * the page scroll itself travels the road Talk -> Design -> Build ->
 * Launch -> Grow. The 4-colour road fills as you scroll; at every stop
 * "You do / We do / You get" is visible. Time is decided after we see
 * the project — no timing guarantee anywhere.
 */

const STOPS = [
  {
    id: 'talk', num: '1', title: 'Talk', accent: '#4285F4', soft: '#EEF4FF', icon: PhoneCall,
    heading: 'First, we understand your problem.',
    body: 'No technical lecture. Tell us what is troubling your business today — fewer enquiries, Excel confusion, missed follow-ups, anything.',
    you: 'Tell your problem in simple words',
    we: 'Ask the right questions and explain the fix',
    get: 'Clear plan, price and time before you decide',
  },
  {
    id: 'design', num: '2', title: 'Design', accent: '#5B5BD6', soft: '#F0F0FF', icon: PenTool,
    heading: 'See it before we build it.',
    body: 'We show you the actual screens first. You check the words, colours and flow on your phone, then tell us what to change.',
    you: 'Look, tap and say what feels wrong',
    we: 'Fix the design until it feels like your business',
    get: 'A design you approved — no surprise later',
  },
  {
    id: 'build', num: '3', title: 'Build', accent: '#7C3AED', soft: '#F5F0FF', icon: MonitorSmartphone,
    heading: 'Watch it take shape, link by link.',
    body: 'We build custom code — no ready-made template. You get a preview link, so progress is something you can open, not just hear about.',
    you: 'Open the preview link and try it',
    we: 'Build, test on real phones and keep you updated',
    get: 'A working product, checked before launch',
  },
  {
    id: 'launch', num: '4', title: 'Launch', accent: '#F97316', soft: '#FFF4EA', icon: Rocket,
    heading: 'It goes live — in your name.',
    body: 'Domain, hosting, source code and customer data stay yours. We hand over the keys properly, so you are never locked in.',
    you: 'Start using it with your customers',
    we: 'Set up domain, security, Google basics and handover',
    get: '100% code, domain and data in your name',
  },
  {
    id: 'grow', num: '5', title: 'Grow', accent: '#4285F4', soft: '#EEF4FF', icon: Sparkles,
    heading: 'Launch is the start, not the end.',
    body: 'Then we help people find you — Google, Maps, AI answers and Instagram — while the 30-day bug-fix warranty keeps launch worries away.',
    you: 'Reply to enquiries and run your business',
    we: 'Improve visibility and fix launch bugs',
    get: '30-day warranty and a system ready to grow',
  },
] as const;

const N = STOPS.length;

/* ───────────────────────── small scroll helpers ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: readable before the road moves to the next stop.
  return useTransform(raw, [0, 0.16, 0.84, 1], [0, 0.07, 0.93, 1]);
}

function Rise({
  p, from, to, className, children,
}: {
  p: MotionValue<number>; from: number; to: number;
  className?: string; children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [20, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

function GrowBar({
  p, from, to, className,
}: {
  p: MotionValue<number>; from: number; to: number; className?: string;
}) {
  const scaleX = useTransform(p, [from, to], [0, 1]);
  return <motion.div className={className} style={{ scaleX }} />;
}

/* ───────────────────────── scenes ───────────────────────── */

function SceneShell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-4 shadow-[0_24px_55px_-32px_rgba(10,15,30,0.38)] sm:p-5" aria-hidden="true">
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <span className="rounded-full bg-slate-950 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white">{label}</span>
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" /><i className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" /><i className="h-2.5 w-2.5 rounded-full bg-[#F97316]" /></span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

function TalkScene({ p }: { p: MotionValue<number> }) {
  return (
    <SceneShell label="Stop 1 · Talk">
      <div className="space-y-2.5 sm:space-y-3">
        <Rise p={p} from={0.05} to={0.3}>
          <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-[#EEF4FF] p-3 text-[13px] font-semibold text-slate-800 sm:p-4 sm:text-sm">“Customers ask on WhatsApp, then we forget to follow up.”</div>
        </Rise>
        <Rise p={p} from={0.28} to={0.52}>
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-slate-950 p-3 text-[13px] font-semibold text-white sm:p-4 sm:text-sm">“Then we build one place for every customer and reminder.”</div>
        </Rise>
        <Rise p={p} from={0.52} to={0.78}>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            {['Plan clear', 'Price clear', 'Time clear'].map((x) => (
              <span key={x} className="rounded-xl border border-blue-100 bg-blue-50 px-2 py-2.5 text-xs font-extrabold text-[#2563EB] sm:py-3">{x}</span>
            ))}
          </div>
        </Rise>
      </div>
    </SceneShell>
  );
}

function DesignScene({ p }: { p: MotionValue<number> }) {
  return (
    <SceneShell label="Stop 2 · Design">
      <div className="mx-auto w-full max-w-sm rounded-[1.5rem] border border-slate-200 bg-[#F8F9FC] p-4">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500"><span>yourbusiness.in</span><span className="rounded-full bg-indigo-100 px-2 py-1 text-[#5B5BD6]">Preview</span></div>
        <GrowBar p={p} from={0.08} to={0.34} className="mt-4 h-7 w-4/5 origin-left rounded-lg bg-[#5B5BD6] sm:mt-5 sm:h-8" />
        <GrowBar p={p} from={0.22} to={0.48} className="mt-3 h-3 w-full origin-left rounded bg-slate-300" />
        <GrowBar p={p} from={0.34} to={0.58} className="mt-2 h-3 w-2/3 origin-left rounded bg-slate-300/70" />
        <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5">
          {['Services', 'Work', 'Reviews'].map((x, i) => (
            <Rise key={x} p={p} from={0.48 + i * 0.1} to={0.68 + i * 0.1}>
              <span className="block rounded-xl bg-white px-2 py-2.5 text-center text-xs font-bold text-slate-700 shadow-sm sm:py-3">{x}</span>
            </Rise>
          ))}
        </div>
        <Rise p={p} from={0.74} to={0.94} className="mt-4 sm:mt-5">
          <div className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-2.5 text-sm font-extrabold text-white sm:py-3"><Check size={16} strokeWidth={3} /> You approve this design</div>
        </Rise>
      </div>
    </SceneShell>
  );
}

function BuildScene({ p }: { p: MotionValue<number> }) {
  const rows = ['Screens ready', 'Your work connected', 'Tested on phones', 'Preview link shared'];
  const barScale = useTransform(p, [0.08, 0.85], [0.08, 0.9]);
  return (
    <SceneShell label="Stop 3 · Build">
      <div className="rounded-2xl border border-slate-200 bg-[#F8F9FC] p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Building your project</p>
            <p className="mt-1 text-lg font-black text-slate-950 sm:text-2xl">Time decided per project</p>
          </div>
          <span className="shrink-0 rounded-full bg-purple-100 px-3 py-1.5 text-xs font-extrabold text-[#7C3AED]">No template</span>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-200 sm:mt-5">
          <motion.div className="h-full origin-left rounded-full bg-[#7C3AED]" style={{ scaleX: barScale }} />
        </div>
        <div className="mt-4 space-y-2 sm:mt-5 sm:space-y-2.5">
          {rows.map((row, i) => (
            <Rise key={row} p={p} from={0.16 + i * 0.16} to={0.4 + i * 0.16}>
              <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[13px] font-bold text-slate-800 shadow-sm sm:py-3 sm:text-sm">
                <span>{row}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED]"><Check size={14} strokeWidth={3} /></span>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}

function LaunchScene({ p }: { p: MotionValue<number> }) {
  const keys = ['Domain', 'Source code', 'Hosting', 'Customer data'];
  const stampOpacity = useTransform(p, [0.68, 0.85], [0, 1]);
  const stampScale = useTransform(p, [0.68, 0.9], [1.5, 1]);
  const stampRotate = useTransform(p, [0.68, 0.9], [-14, -7]);
  return (
    <SceneShell label="Stop 4 · Launch">
      <div className="relative rounded-2xl border border-orange-100 bg-[#FFF8F1] p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F97316] text-white sm:h-12 sm:w-12"><Globe2 size={23} /></span>
          <div><p className="font-black text-slate-950">yourbusiness.in is live</p><p className="text-xs font-semibold text-slate-500">Secure · Fast · Ready for customers</p></div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6">
          {keys.map((key, i) => (
            <Rise key={key} p={p} from={0.14 + i * 0.13} to={0.38 + i * 0.13}>
              <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[13px] font-extrabold text-slate-800 shadow-sm sm:py-3 sm:text-sm"><KeyRound size={15} className="shrink-0 text-[#F97316]" />{key}</div>
            </Rise>
          ))}
        </div>
        <motion.div
          style={{ opacity: stampOpacity, scale: stampScale, rotate: stampRotate }}
          className="absolute -bottom-3 right-4 rounded-lg border-[3px] border-[#F97316] bg-white/90 px-3 py-1.5 font-mono text-xs font-black uppercase tracking-widest text-[#EA580C]"
        >
          In your name
        </motion.div>
      </div>
      <p className="mt-6 text-center text-[13px] font-bold text-slate-600 sm:mt-7 sm:text-sm">Leave any time. The keys go with you.</p>
    </SceneShell>
  );
}

function GrowScene({ p }: { p: MotionValue<number> }) {
  return (
    <SceneShell label="Stop 5 · Grow">
      <div className="space-y-2.5 sm:space-y-3">
        <Rise p={p} from={0.05} to={0.32}>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#4285F4]"><Search size={20} /></span>
            <div><p className="text-sm font-black text-slate-950">Found on Google &amp; AI</p><p className="text-xs text-slate-500">Search, Maps and AI answers point to you</p></div>
            <BadgeCheck className="ml-auto shrink-0 text-[#4285F4]" />
          </div>
        </Rise>
        <Rise p={p} from={0.3} to={0.56}>
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-3.5 sm:p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600"><MessageCircle size={20} /></span>
            <div><p className="text-sm font-black text-slate-950">New WhatsApp enquiry</p><p className="text-xs text-slate-600">“I found you on Google. Please share details.”</p></div>
          </div>
        </Rise>
        <Rise p={p} from={0.54} to={0.8}>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950 p-3.5 text-white sm:p-4">
            <ShieldCheck className="shrink-0 text-[#F97316]" />
            <div><p className="text-sm font-black">30-day bug-fix warranty</p><p className="text-xs text-slate-300">Launch problem? We fix it.</p></div>
          </div>
        </Rise>
      </div>
    </SceneShell>
  );
}

const SCENES = [TalkScene, DesignScene, BuildScene, LaunchScene, GrowScene];

/* ───────────────────────── depth-stack shell ───────────────────────── */

function StackShell({
  progress, index, children,
}: {
  progress: MotionValue<number>; index: number; children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.018;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.6];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade * 0.6, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -60] : [60, 0, 0, -60]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.95] : [0.95, 1, 1, 0.95]);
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

/* ───────────────────────── road + text ───────────────────────── */

function Road({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute left-[10%] right-[10%] top-5 h-1 rounded-full bg-slate-200 sm:top-6" />
      <motion.div
        className="absolute left-[10%] top-5 h-1 w-[80%] origin-left rounded-full bg-[linear-gradient(90deg,#4285F4,#5B5BD6,#7C3AED,#F97316,#4285F4)] sm:top-6"
        style={{ scaleX: fill }}
      />
      <ol className="relative grid grid-cols-5">
        {STOPS.map((s, i) => {
          const StepIcon = s.icon;
          const selected = i === active;
          const done = i < active;
          return (
            <li key={s.id} className="flex flex-col items-center gap-1.5 text-center">
              <span
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white shadow-lg transition-transform duration-300 sm:h-12 sm:w-12"
                style={{
                  backgroundColor: selected || done ? s.accent : '#E8EBF3',
                  color: selected || done ? '#fff' : '#64748B',
                  transform: selected ? 'scale(1.14)' : undefined,
                }}
              >
                {done ? <Check size={19} strokeWidth={3} /> : <StepIcon size={19} />}
              </span>
              <span className={`text-[11px] font-black sm:text-sm ${selected ? 'text-slate-950' : 'text-slate-500'}`}>{s.title}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function StopText({ index }: { index: number }) {
  const stop = STOPS[index];
  const Icon = stop.icon;
  return (
    <article className="flex h-full flex-col justify-center rounded-[1.7rem] border border-slate-200 bg-white p-4 shadow-[0_24px_55px_-34px_rgba(10,15,30,0.35)] sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white sm:h-11 sm:w-11" style={{ backgroundColor: stop.accent }}><Icon size={20} /></span>
        <div>
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.16em] sm:text-[11px]" style={{ color: stop.accent }}>Stop {stop.num} of 5 · {stop.title}</p>
          <h3 className="text-lg font-black leading-tight tracking-tight text-slate-950 sm:text-2xl">{stop.heading}</h3>
        </div>
      </div>
      <p className="mt-3 hidden text-sm leading-relaxed text-slate-600 sm:block sm:text-[15px]">{stop.body}</p>
      <dl className="mt-3 space-y-2 sm:mt-5 sm:space-y-2.5">
        {([
          ['You do', stop.you],
          ['We do', stop.we],
          ['You get', stop.get],
        ] as const).map(([label, value], i) => (
          <div
            key={label}
            className="grid grid-cols-[72px_1fr] items-center gap-2.5 rounded-2xl px-3 py-2.5 sm:grid-cols-[82px_1fr] sm:gap-3 sm:px-3.5 sm:py-3"
            style={{ backgroundColor: i === 2 ? stop.soft : '#F8F9FC' }}
          >
            <dt className="text-[11px] font-black uppercase tracking-wide sm:text-xs" style={{ color: i === 2 ? stop.accent : '#64748B' }}>{label}</dt>
            <dd className="text-[13px] font-bold leading-snug text-slate-800 sm:text-sm">{value}</dd>
          </div>
        ))}
      </dl>
      {index === N - 1 && (
        <a
          href="/contact"
          className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5"
        >
          Start with a talk <ArrowRight size={16} />
        </a>
      )}
    </article>
  );
}

function StaticStop({ index }: { index: number }) {
  const p = useMotionValue(1);
  const Scene = SCENES[index];
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
      <StopText index={index} />
      <div className="relative min-h-[320px]">
        <Scene p={p} />
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function ProcessSection() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const local0 = useLocal(progress, 0);
  const local1 = useLocal(progress, 1);
  const local2 = useLocal(progress, 2);
  const local3 = useLocal(progress, 3);
  const local4 = useLocal(progress, 4);
  const locals = [local0, local1, local2, local3, local4];
  const stop = STOPS[active];

  return (
    <section
      aria-labelledby="homepage-process"
      className="relative border-t border-slate-200/80 bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F8FF_52%,#FFF9F3_100%)]"
    >
      {/* full copy for crawlers / screen readers */}
      <ol className="sr-only">
        {STOPS.map((s) => (
          <li key={s.id}>{s.title}: {s.heading} {s.body} You do: {s.you}. We do: {s.we}. You get: {s.get}.</li>
        ))}
      </ol>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">How your project happens</span>
          <h2 id="homepage-process" className="mt-3 text-3xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl">
            Your project, <span className="text-[#4285F4]">stop</span> <span className="text-[#5B5BD6]">by</span> <span className="text-[#F97316]">stop.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Just keep scrolling — the road travels with you. At every stop you will
            know three things: what you do, what we do, and what you get.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="relative mx-auto max-w-6xl space-y-12 px-5 py-14 sm:px-6">
          {STOPS.map((s, i) => <StaticStop key={s.id} index={i} />)}
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[340dvh] lg:h-[375dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(720px circle at 84% 14%, ${stop.accent}12, transparent 62%)` }}
              aria-hidden="true"
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[92px] pt-[88px] sm:px-6 lg:pt-[100px]">
              <Road progress={progress} active={active} />

              <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] items-stretch gap-3 pt-3 sm:gap-5 sm:pt-5 lg:grid-cols-2 lg:grid-rows-1 lg:gap-8">
                <div className="min-h-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={stop.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.36, ease: EASING }}
                      className="h-full"
                    >
                      <StopText index={active} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative min-h-[240px] sm:min-h-[300px] lg:min-h-0">
                  {STOPS.map((s, i) => {
                    const Scene = SCENES[i];
                    return (
                      <StackShell key={s.id} progress={progress} index={i}>
                        <Scene p={locals[i]} />
                      </StackShell>
                    );
                  })}
                </div>
              </div>

              <p className="hidden pt-3 text-center text-sm font-semibold text-slate-600 lg:block">
                Time is <strong className="text-slate-950">decided after we see your project</strong> and clear before work starts · Every launch includes a <strong className="text-slate-950">30-day bug-fix warranty</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="relative mx-auto max-w-6xl px-5 pb-14 text-center text-sm font-semibold text-slate-600 sm:px-6 lg:hidden">
        Time is <strong className="text-slate-950">decided after we see your project</strong> and clear before work starts · Every launch includes a <strong className="text-slate-950">30-day bug-fix warranty</strong>.
      </p>
    </section>
  );
}

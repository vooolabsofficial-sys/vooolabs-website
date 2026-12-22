import React, { useRef, useState } from 'react';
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
import { ArrowRight, BellRing, Inbox, MessageCircle, Search } from 'lucide-react';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * "Pick your problem. We build the fix." — scroll pravas (1000x plan).
 * No cards to hover, nothing to click to see the next problem:
 * the page scroll brings the 3 problems one by one, each with depth,
 * each joined to its service. Scroll back and the problem comes back.
 * Fake aakde nahi, demo nav spasht.
 */

const PROBLEMS = [
  {
    id: 'excel',
    ghost: 'EXCEL',
    question: 'Losing customers in Excel?',
    line: 'Follow-ups get forgotten. Numbers get lost. Orders get missed.',
    fix: 'We build a simple CRM around your work.',
    points: ['Follow-up reminders', 'Order & bill tracking', 'Every customer in one place'],
    to: '/services/business-software',
    accent: '#7C3AED',
    soft: '#F5F0FF',
  },
  {
    id: 'google',
    ghost: 'GOOGLE',
    question: 'Not found on Google?',
    line: 'Customers search. Your competitors show up. You do not.',
    fix: 'We help Google and AI search find you.',
    points: ['Google Search', 'Google Maps', 'AI answers'],
    to: '/seo-ai',
    accent: '#F97316',
    soft: '#FFF7ED',
  },
  {
    id: 'website',
    ghost: 'ENQUIRY',
    question: 'Website, but no enquiries?',
    line: 'People visit, look around, and leave without asking.',
    fix: 'We build websites that bring enquiries.',
    points: ['Clear services', 'One-tap WhatsApp', 'Fast on any phone'],
    to: '/services/websites',
    accent: '#4285F4',
    soft: '#EFF6FF',
  },
] as const;

const N = PROBLEMS.length;

/* ───────────────────────── small scroll helpers ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: the problem is fully seen before scroll moves on.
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

/* ───────────────────────── scenes ───────────────────────── */

function SceneShell({
  label, accent, children,
}: {
  label: string; accent: string; children: React.ReactNode;
}) {
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-4 shadow-[0_24px_55px_-32px_rgba(10,15,30,0.38)] sm:p-5"
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <span
          className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white"
          style={{ backgroundColor: accent }}
        >
          {label}
        </span>
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

function ExcelRow({
  p, from, name, note,
}: {
  p: MotionValue<number>; from: number; name: string; note: string;
}) {
  // Rows fade away as you scroll — the customer is getting lost.
  const opacity = useTransform(p, [from, from + 0.22], [1, 0.25]);
  const x = useTransform(p, [from, from + 0.22], [0, 14]);
  return (
    <motion.div
      style={{ opacity, x }}
      className="flex items-center justify-between rounded-xl bg-[#F8F9FC] px-3.5 py-2.5 text-[13px] font-bold text-slate-700 sm:px-4 sm:py-5 sm:text-[15px]"
    >
      <span>{name}</span>
      <span className="text-xs font-extrabold text-[#B91C1C]">{note}</span>
    </motion.div>
  );
}

function ExcelScene({ p }: { p: MotionValue<number> }) {
  return (
    <SceneShell label="Problem 1 · Excel" accent="#7C3AED">
      <div className="relative">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-26px_rgba(10,15,30,0.4)]">
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-[#F8F9FC] px-3.5 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="ml-1 text-xs font-bold text-slate-500">customers-final-v3.xlsx</span>
          </div>
          <div className="space-y-2 px-3.5 py-3.5">
            <ExcelRow p={p} from={0.1} name="Demo Customer A" note="Call?" />
            <ExcelRow p={p} from={0.3} name="Demo Customer B" note="Number missing" />
            <ExcelRow p={p} from={0.5} name="Demo Customer C" note="Order?" />
          </div>
        </div>
        <Rise p={p} from={0.68} to={0.9} className="absolute -bottom-4 right-3">
          <span className="flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(124,58,237,0.8)] sm:text-[13px]">
            <BellRing className="h-4 w-4" /> Follow-up reminder set
          </span>
        </Rise>
      </div>
      <p className="mt-8 text-center text-[13px] font-bold text-slate-600 sm:text-[15px]">
        In a CRM, nobody gets forgotten.
      </p>
    </SceneShell>
  );
}

function GoogleScene({ p }: { p: MotionValue<number> }) {
  // Your business rises from Page 3 to the top as you scroll.
  const y = useTransform(p, [0.35, 0.8], [0, -140]);
  const shadow = useTransform(p, [0.35, 0.8], [
    '0 4px 14px -8px rgba(10,15,30,0.25)',
    '0 22px 40px -18px rgba(249,115,22,0.65)',
  ]);
  return (
    <SceneShell label="Problem 2 · Google" accent="#F97316">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-26px_rgba(10,15,30,0.4)]">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F8F9FC] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-600 sm:text-[13px]">best shop near me</span>
        </div>
        <div className="relative space-y-2 px-3.5 py-3.5">
          <div className="rounded-xl bg-slate-100 px-3.5 py-3 text-[13px] font-bold text-slate-500 sm:px-4 sm:py-5 sm:text-[15px]">
            Competitor Business
          </div>
          <div className="rounded-xl bg-slate-50 px-3.5 py-3 text-[13px] font-bold text-slate-400 sm:px-4 sm:py-5 sm:text-[15px]">
            Another Business
          </div>
          <motion.div
            style={{ y, boxShadow: shadow }}
            className="relative z-10 rounded-xl border-2 border-dashed border-[#F97316]/70 bg-[#FFF7ED] px-3.5 py-3 text-[13px] font-extrabold text-[#C2410C] sm:px-4 sm:py-5 sm:text-[15px]"
          >
            Your Business · Page 3
          </motion.div>
        </div>
      </div>
      <p className="mt-7 text-center text-[13px] font-bold text-slate-600 sm:text-[15px]">
        We help you climb where customers look.
      </p>
    </SceneShell>
  );
}

function InboxScene({ p }: { p: MotionValue<number> }) {
  const emptyOpacity = useTransform(p, [0.4, 0.65], [1, 0.35]);
  return (
    <SceneShell label="Problem 3 · Website" accent="#4285F4">
      <div className="relative">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-26px_rgba(10,15,30,0.4)]">
          <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F8F9FC] px-3.5 py-2.5">
            <Inbox className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-500 sm:text-[13px]">Website enquiries</span>
          </div>
          <motion.div style={{ opacity: emptyOpacity }} className="px-3.5 py-7 text-center sm:py-16">
            <p className="text-base font-extrabold text-slate-400 sm:text-lg">No enquiries yet</p>
            <p className="mt-1 text-[13px] text-slate-400 sm:text-sm">Visitors come. Nobody asks.</p>
          </motion.div>
        </div>
        <Rise p={p} from={0.55} to={0.82} className="absolute -bottom-4 right-3">
          <span className="flex items-center gap-1.5 rounded-full bg-[#4285F4] px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(66,133,244,0.8)] sm:text-[13px]">
            <MessageCircle className="h-4 w-4" /> New WhatsApp enquiry
          </span>
        </Rise>
      </div>
      <p className="mt-8 text-center text-[13px] font-bold text-slate-600 sm:text-sm">
        A website built to bring enquiries, not just visitors.
      </p>
    </SceneShell>
  );
}

const SCENES = [ExcelScene, GoogleScene, InboxScene];

/* ───────────────────────── depth-stack shell ───────────────────────── */

function StackShell({
  progress, index, children,
}: {
  progress: MotionValue<number>; index: number; children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.02;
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

/* ───────────────────────── text + progress ───────────────────────── */

function ProblemText({ index }: { index: number }) {
  const problem = PROBLEMS[index];
  return (
    <article
      className="flex h-full flex-col justify-center rounded-[1.7rem] border border-slate-200 p-4 shadow-[0_24px_55px_-34px_rgba(10,15,30,0.35)] sm:p-8"
      style={{ backgroundColor: problem.soft }}
    >
      <p
        className="font-mono text-[10px] font-black uppercase tracking-[0.16em] sm:text-[11px]"
        style={{ color: problem.accent }}
      >
        Problem {index + 1} of 3
      </p>
      <h3 className="mt-2 text-xl font-black leading-tight tracking-tight text-slate-950 sm:mt-3 sm:text-4xl">
        {problem.question}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-lg">{problem.line}</p>
      <ul className="mt-4 hidden flex-wrap gap-2 sm:mt-6 sm:flex" aria-hidden="true">
        {problem.points.map((point) => (
          <li
            key={point}
            className="rounded-full bg-white/80 px-3.5 py-2 text-[13px] font-extrabold shadow-sm"
            style={{ color: problem.accent }}
          >
            {point}
          </li>
        ))}
      </ul>
      <Link
        to={problem.to}
        className="group mt-4 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:mt-7 sm:px-6 sm:py-3.5 sm:text-[15px]"
        style={{ backgroundColor: problem.accent, ['--tw-ring-color' as string]: problem.accent }}
      >
        {problem.fix}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}

function ProgressRail({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div aria-hidden="true">
      <div className="flex items-center justify-between gap-3">
        {PROBLEMS.map((problem, i) => (
          <span
            key={problem.id}
            className="text-[11px] font-black uppercase tracking-wide transition-colors duration-300 sm:text-xs"
            style={{ color: i === active ? problem.accent : '#94A3B8' }}
          >
            {problem.ghost}
          </span>
        ))}
      </div>
      <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#7C3AED,#F97316,#4285F4)]"
          style={{ scaleX: fill }}
        />
      </div>
    </div>
  );
}

function StaticProblem({ index }: { index: number }) {
  const p = useMotionValue(1);
  const Scene = SCENES[index];
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
      <ProblemText index={index} />
      <div className="relative min-h-[300px]">
        <Scene p={p} />
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function ProblemSection() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry / exit hold: first problem fully seen before anything moves,
  // last problem fully read before the section lets go.
  const progress = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const local0 = useLocal(progress, 0);
  const local1 = useLocal(progress, 1);
  const local2 = useLocal(progress, 2);
  const locals = [local0, local1, local2];
  const problem = PROBLEMS[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-6%']);

  return (
    <section aria-labelledby="home-problem-heading" className="relative bg-white">
      {/* full copy for crawlers / screen readers */}
      <ol className="sr-only">
        {PROBLEMS.map((item) => (
          <li key={item.id}>{item.question} {item.line} {item.fix}</li>
        ))}
      </ol>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#5B5BD6]">Sound familiar?</p>
          <h2
            id="home-problem-heading"
            className="mt-3 text-3xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl"
          >
            Pick your problem. <span className="text-[#7C3AED]">We build the fix.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Most Maharashtra businesses come to us with one of these three problems.
            Just keep scrolling — see which one is yours.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="relative mx-auto max-w-6xl space-y-12 px-5 py-14 sm:px-6">
          {PROBLEMS.map((item, i) => <StaticProblem key={item.id} index={i} />)}
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[300dvh] lg:h-[320dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 transition-[background] duration-500"
              style={{ background: `radial-gradient(720px circle at 84% 14%, ${problem.accent}12, transparent 62%)` }}
              aria-hidden="true"
            />
            <motion.span
              className="pointer-events-none absolute left-0 top-[54%] select-none whitespace-nowrap text-[19vw] font-black leading-none tracking-tight lg:text-[13rem]"
              style={{ x: ghostX, color: `${problem.accent}0D` }}
              aria-hidden="true"
            >
              {problem.ghost}
            </motion.span>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[92px] pt-[88px] sm:px-6 lg:pt-[100px]">
              <ProgressRail progress={progress} active={active} />

              <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] items-stretch gap-3 pt-4 sm:gap-5 sm:pt-5 lg:my-auto lg:max-h-[500px] lg:grid-cols-2 lg:grid-rows-1 lg:gap-8">
                <div className="min-h-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={problem.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.36, ease: EASING }}
                      className="h-full"
                    >
                      <ProblemText index={active} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative min-h-[250px] sm:min-h-[310px] lg:min-h-0">
                  {PROBLEMS.map((item, i) => {
                    const Scene = SCENES[i];
                    return (
                      <StackShell key={item.id} progress={progress} index={i}>
                        <Scene p={locals[i]} />
                      </StackShell>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

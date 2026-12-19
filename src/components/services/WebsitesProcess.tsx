import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Hammer,
  Lock,
  MessageCircle,
  Palette,
  PhoneCall,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

type Step = {
  id: string;
  icon: typeof PhoneCall;
  title: string;
  when: string;
  daysFilled: number;
  youDo: string;
  weDo: string;
  youGet: string;
};

const STEPS: Step[] = [
  {
    id: 'talk',
    icon: PhoneCall,
    title: 'Talk',
    when: 'Day 1 · one call',
    daysFilled: 1,
    youDo: 'Tell us about your business and your customers, in simple words.',
    weDo: 'Ask the right questions and understand what your website must do.',
    youGet: 'A clear price and time, before any work starts. No surprises.',
  },
  {
    id: 'design',
    icon: Palette,
    title: 'Design preview',
    when: 'Days 2–5',
    daysFilled: 5,
    youDo: 'Look at the design on your phone and tell us what to change.',
    weDo: 'Design your website around your business — colours, photos, words.',
    youGet: 'A real preview link you can open and check, before we build.',
  },
  {
    id: 'build',
    icon: Hammer,
    title: 'Build',
    when: 'Week 2',
    daysFilled: 12,
    youDo: 'Send your logo, photos and price list on WhatsApp. That is all.',
    weDo: 'Build every page, add WhatsApp & Call buttons, set up Google.',
    youGet: 'A fast website that opens well on every phone.',
  },
  {
    id: 'launch',
    icon: Rocket,
    title: 'Launch',
    when: 'Final step · live',
    daysFilled: 18,
    youDo: 'Check the final website and say “go live”.',
    weDo: 'Put it live on your domain with the security lock and hosting.',
    youGet: 'Domain, hosting and 100% code — all in your name.',
  },
  {
    id: 'support',
    icon: ShieldCheck,
    title: 'Support',
    when: '30 days after launch',
    daysFilled: 21,
    youDo: 'Use the website. If anything looks wrong, message us.',
    weDo: 'Fix any bug free for 30 days and help you get started.',
    youGet: 'Peace of mind, and the same person who built it, on call.',
  },
];

function layer(step: number, from: number, reduce: boolean) {
  const on = step >= from;
  return {
    initial: false as const,
    animate: reduce
      ? { opacity: on ? 1 : 0.12 }
      : { opacity: on ? 1 : 0.12, y: on ? 0 : 8, scale: on ? 1 : 0.97 },
    transition: { duration: 0.55, ease: EASING },
  };
}

function PosterBuild({ step, reduce }: { step: number; reduce: boolean }) {
  return (
    <div className="relative mx-auto w-[320px] max-w-full [perspective:1100px]">
      {/* back layers for 3D depth */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-[4deg] rounded-[30px] bg-blue-200/70" aria-hidden="true" />
      <div className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-[3deg] rounded-[30px] bg-white ring-1 ring-slate-200" aria-hidden="true" />

      <div
        className="relative overflow-hidden rounded-[30px] border border-slate-300 bg-white shadow-[0_45px_80px_-35px_rgba(15,23,42,0.5)] [transform:rotateY(-6deg)_rotateX(2deg)]"
        role="img"
        aria-label="Your website poster filling up step by step, from first call to launch"
      >
        {/* browser bar */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200">
            <motion.span {...layer(step, 3, reduce)} className="flex items-center">
              <Lock className="h-3 w-3 text-emerald-600" />
            </motion.span>
            yourbusiness.in
          </span>
          <motion.span
            {...layer(step, 3, reduce)}
            className="ml-auto rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white"
          >
            Live
          </motion.span>
        </div>

        <div className="space-y-3 px-4 py-4" aria-hidden="true">
          {/* talk: call bubble */}
          <motion.div {...layer(step, 0, reduce)} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#4285F4] text-white shadow">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span className="rounded-2xl rounded-bl-md bg-blue-50 px-3 py-2 text-[11px] font-bold text-slate-800 ring-1 ring-blue-100">
              “We sell TVs and fridges…”
            </span>
          </motion.div>

          {/* design: wireframe becomes coloured hero */}
          <motion.div
            {...layer(step, 1, reduce)}
            className={`rounded-2xl px-4 py-4 transition-colors duration-700 ${
              step >= 2 ? 'bg-[#4285F4] text-white' : 'bg-slate-100 text-slate-500 ring-2 ring-dashed ring-slate-300'
            }`}
          >
            <p className="text-[15px] font-extrabold leading-snug">
              TVs, fridges &amp; more,
              <br />
              at honest prices.
            </p>
            <p className={`mt-1 text-[10px] font-semibold ${step >= 2 ? 'text-white/85' : 'text-slate-400'}`}>
              {step >= 2 ? 'Sharma Electronics · Open today till 9 PM' : 'Design preview — your colours come here'}
            </p>
          </motion.div>

          {/* build: products + buttons */}
          <motion.div {...layer(step, 2, reduce)} className="grid grid-cols-3 gap-2">
            {['TV', 'Fridge', 'Washer'].map((name, i) => (
              <div key={name} className="rounded-xl bg-slate-50 p-2 text-center ring-1 ring-slate-200">
                <div
                  className="mx-auto mb-1.5 h-9 rounded-lg"
                  style={{ background: ['#DBEAFE', '#E0E7FF', '#FFEDD5'][i] }}
                />
                <p className="text-[10px] font-extrabold text-slate-700">{name}</p>
              </div>
            ))}
          </motion.div>
          <motion.div {...layer(step, 2, reduce)} className="flex gap-2">
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[12px] font-extrabold text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </span>
            <span className="flex flex-1 items-center justify-center rounded-xl bg-slate-900 py-2.5 text-[12px] font-extrabold text-white">
              Call now
            </span>
          </motion.div>

          {/* launch: enquiry arrives */}
          <motion.div
            {...layer(step, 3, reduce)}
            className="flex items-center gap-2.5 rounded-2xl bg-emerald-50 px-3.5 py-3 ring-1 ring-emerald-200"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-extrabold text-slate-900">New enquiry</span>
              <span className="block truncate text-[11px] font-medium text-slate-600">
                “Hi, what is the price of the 43-inch TV?”
              </span>
            </span>
          </motion.div>

          {/* support: warranty stamp */}
          <motion.div {...layer(step, 4, reduce)} className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-700">
              <ShieldCheck className="h-4 w-4 text-[#4285F4]" /> 30-day warranty
            </span>
            <span className="-rotate-6 rounded-md border-2 border-[#4285F4] px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-[#4285F4]">
              In your name
            </span>
          </motion.div>
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-5 left-8 right-8 h-5 rounded-full bg-slate-900/15 blur-lg" aria-hidden="true" />
    </div>
  );
}

function Calendar({ filled, reduce }: { filled: number; reduce: boolean }) {
  return (
    <div className="mx-auto mt-10 w-[320px] max-w-full rounded-3xl bg-white p-4 shadow-[0_25px_50px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-200">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Your project steps</p>
        <p className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-extrabold text-[#4285F4]">
          Day {Math.min(filled, 21)} of 21
        </p>
      </div>
      <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
        {Array.from({ length: 21 }, (_, i) => {
          const day = i + 1;
          const done = day <= filled;
          return (
            <motion.span
              key={day}
              animate={reduce ? undefined : { scale: done ? [1, 1.18, 1] : 1 }}
              transition={{ duration: 0.4, delay: done ? Math.min(i, 6) * 0.03 : 0 }}
              className={`grid aspect-square place-items-center rounded-lg text-[10px] font-extrabold transition-colors duration-500 ${
                done ? 'bg-[#4285F4] text-white' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {done ? <Check className="h-3 w-3" /> : day}
            </motion.span>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] font-bold text-slate-500" aria-hidden="true">
        <span>Week 1 · Talk + design</span>
        <span>Week 2 · Build</span>
        <span>Week 3 · Live</span>
      </div>
    </div>
  );
}

export default function WebsitesProcess() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 3600);
    return () => clearInterval(t);
  }, [reduce, paused]);

  const step = STEPS[active];

  return (
    <section
      id="website-process"
      className="relative scroll-mt-20 overflow-hidden bg-[#F4F8FF] py-16 text-left sm:py-20"
      aria-label="How your website is built, step by step"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        className="pointer-events-none absolute -top-4 left-0 select-none text-[110px] font-black leading-none tracking-tight text-blue-100/80 sm:text-[160px]"
        aria-hidden="true"
      >
        STEP BY STEP
      </span>
      <div className="relative mx-auto max-w-6xl px-6">
        <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest" style={{ color: BLUE }}>
          How it works
        </span>
        <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Built step by step. Watch it fill up.
        </h2>
        <p className="mt-3 max-w-xl text-base font-medium text-slate-600">
          Tap each step. The calendar fills, and your website poster fills with it — from the first call to the first
          enquiry.
        </p>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-28">
            <PosterBuild step={active} reduce={reduce} />
            <Calendar filled={step.daysFilled} reduce={reduce} />
            <p className="mt-6 text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Demo preview · your website, week by week
            </p>
          </div>

          <div>
            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Website building steps">
              {STEPS.map((s, i) => {
                const SIcon = s.icon;
                const isActive = i === active;
                const isDone = i < active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActive(i);
                      setPaused(true);
                    }}
                    className={`flex min-h-[56px] items-center gap-2.5 rounded-2xl px-4 py-2.5 text-left transition-all duration-300 ${
                      isActive
                        ? 'bg-[#4285F4] text-white shadow-[0_20px_35px_-18px_rgba(66,133,244,0.85)]'
                        : 'bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-blue-50 hover:ring-blue-200'
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : isDone
                            ? 'bg-blue-50 text-[#4285F4]'
                            : 'bg-slate-50 text-[#4285F4] ring-1 ring-slate-200'
                      }`}
                    >
                      {isDone ? <Check className="h-[18px] w-[18px]" /> : <SIcon className="h-[18px] w-[18px]" />}
                    </span>
                    <span>
                      <span className="block text-[15px] font-extrabold leading-tight">
                        {i + 1}. {s.title}
                      </span>
                      <span className={`block text-[11px] font-bold ${isActive ? 'text-white/85' : 'text-slate-500'}`}>
                        {s.when}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-3xl bg-white p-6 shadow-[0_25px_50px_-35px_rgba(15,23,42,0.5)] ring-1 ring-slate-200">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.id}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASING }}
                >
                  <p className="text-xl font-extrabold text-slate-950">
                    {step.title} <span className="text-base font-bold text-[#4285F4]">· {step.when}</span>
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      { label: 'You do', text: step.youDo, cls: 'bg-slate-50 ring-slate-200' },
                      { label: 'We do', text: step.weDo, cls: 'bg-blue-50 ring-blue-100' },
                      { label: 'You get', text: step.youGet, cls: 'bg-emerald-50 ring-emerald-100' },
                    ].map((col) => (
                      <div key={col.label} className={`rounded-2xl p-4 ring-1 ${col.cls}`}>
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500">{col.label}</p>
                        <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-slate-800">{col.text}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* progress line */}
            <div className="mt-6" aria-hidden="true">
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  className="h-full rounded-full bg-[#4285F4]"
                  animate={{ width: `${((active + 1) / STEPS.length) * 100}%` }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: EASING }}
                />
              </div>
              <p className="mt-2.5 text-sm font-semibold text-slate-600">
                Step {active + 1} of {STEPS.length} — price and time are clear before we start. Most websites are live
                step by step, then 30 days of free bug-fix support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

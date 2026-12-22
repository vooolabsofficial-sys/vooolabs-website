import { useRef, useState } from 'react';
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
  Check,
  Hammer,
  Lock,
  MessageCircle,
  Palette,
  PhoneCall,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

/**
 * Websites process — scroll pravas.
 * No step tabs, no auto-advance, no day-count promise:
 * the road fills and the website poster fills with it, moved
 * only by the page scroll. Time is decided per project.
 */

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

type Step = {
  id: string;
  icon: typeof PhoneCall;
  title: string;
  when: string;
  youDo: string;
  weDo: string;
  youGet: string;
};

const STEPS: Step[] = [
  {
    id: 'talk',
    icon: PhoneCall,
    title: 'Talk',
    when: 'Step 1 · one call',
    youDo: 'Tell us about your business and your customers, in simple words.',
    weDo: 'Ask the right questions and understand what your website must do.',
    youGet: 'A clear price and time, before any work starts. No surprises.',
  },
  {
    id: 'design',
    icon: Palette,
    title: 'Design preview',
    when: 'Step 2 · you check first',
    youDo: 'Look at the design on your phone and tell us what to change.',
    weDo: 'Design your website around your business — colours, photos, words.',
    youGet: 'A real preview link you can open and check, before we build.',
  },
  {
    id: 'build',
    icon: Hammer,
    title: 'Build',
    when: 'Step 3 · we build',
    youDo: 'Send your logo, photos and price list on WhatsApp. That is all.',
    weDo: 'Build every page, add WhatsApp & Call buttons, set up Google.',
    youGet: 'A fast website that opens well on every phone.',
  },
  {
    id: 'launch',
    icon: Rocket,
    title: 'Launch',
    when: 'Step 4 · go live',
    youDo: 'Check the final website and say “go live”.',
    weDo: 'Put it live on your domain with the security lock and hosting.',
    youGet: 'Domain, hosting and 100% code — all in your name.',
  },
  {
    id: 'support',
    icon: ShieldCheck,
    title: 'Support',
    when: '30 days after launch',
    youDo: 'Use the website. If anything looks wrong, message us.',
    weDo: 'Fix any bug free for 30 days and help you get started.',
    youGet: 'Peace of mind — our team is one message away.',
  },
];

const N = STEPS.length;

/** Poster layer that joins when the scroll reaches its step. */
function Layer({
  p,
  step,
  className,
  children,
}: {
  p: MotionValue<number>;
  step: number;
  className?: string;
  children: React.ReactNode;
}) {
  const from = step / N;
  const opacity = useTransform(p, [from, from + 0.09], [0.14, 1]);
  const y = useTransform(p, [from, from + 0.09], [14, 0]);
  const scale = useTransform(p, [from, from + 0.09], [0.96, 1]);
  return (
    <motion.div className={className} style={{ opacity, y, scale }}>
      {children}
    </motion.div>
  );
}

function PosterBuild({ p, active }: { p: MotionValue<number>; active: number }) {
  const liveOpacity = useTransform(p, [3 / N, 3 / N + 0.09], [0.14, 1]);
  return (
    <div className="relative mx-auto w-[300px] max-w-full sm:w-[320px]" style={{ perspective: 1100 }}>
      {/* back layers for 3D depth */}
      <div
        className="absolute inset-0 translate-x-4 translate-y-4 rotate-[4deg] rounded-[30px] bg-blue-200/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-[3deg] rounded-[30px] bg-white ring-1 ring-slate-200"
        aria-hidden="true"
      />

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
            <motion.span style={{ opacity: liveOpacity }} className="flex items-center">
              <Lock className="h-3 w-3 text-emerald-600" />
            </motion.span>
            yourbusiness.in
          </span>
          <motion.span
            style={{ opacity: liveOpacity }}
            className="ml-auto rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white"
          >
            Live
          </motion.span>
        </div>

        <div className="space-y-3 px-4 py-4" aria-hidden="true">
          {/* talk: call bubble */}
          <Layer p={p} step={0} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#4285F4] text-white shadow">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span className="rounded-2xl rounded-bl-md bg-blue-50 px-3 py-2 text-[11px] font-bold text-slate-800 ring-1 ring-blue-100">
              “We sell TVs and fridges…”
            </span>
          </Layer>

          {/* design: wireframe becomes coloured hero at build */}
          <Layer p={p} step={1}>
            <div
              className={`rounded-2xl px-4 py-4 transition-colors duration-700 ${
                active >= 2
                  ? 'bg-[#4285F4] text-white'
                  : 'bg-slate-100 text-slate-500 ring-2 ring-dashed ring-slate-300'
              }`}
            >
              <p className="text-[15px] font-extrabold leading-snug">
                TVs, fridges &amp; more,
                <br />
                at honest prices.
              </p>
              <p className={`mt-1 text-[10px] font-semibold ${active >= 2 ? 'text-white/85' : 'text-slate-400'}`}>
                {active >= 2
                  ? 'Sharma Electronics · Open today till 9 PM'
                  : 'Design preview — your colours come here'}
              </p>
            </div>
          </Layer>

          {/* build: products + buttons */}
          <Layer p={p} step={2} className="grid grid-cols-3 gap-2">
            {['TV', 'Fridge', 'Washer'].map((name, i) => (
              <div key={name} className="rounded-xl bg-slate-50 p-2 text-center ring-1 ring-slate-200">
                <div
                  className="mx-auto mb-1.5 h-9 rounded-lg"
                  style={{ background: ['#DBEAFE', '#E0E7FF', '#FFEDD5'][i] }}
                />
                <p className="text-[10px] font-extrabold text-slate-700">{name}</p>
              </div>
            ))}
          </Layer>
          <Layer p={p} step={2} className="flex gap-2">
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[12px] font-extrabold text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </span>
            <span className="flex flex-1 items-center justify-center rounded-xl bg-slate-900 py-2.5 text-[12px] font-extrabold text-white">
              Call now
            </span>
          </Layer>

          {/* launch: enquiry arrives */}
          <Layer
            p={p}
            step={3}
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
          </Layer>

          {/* support: warranty stamp */}
          <Layer p={p} step={4} className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-700">
              <ShieldCheck className="h-4 w-4 text-[#4285F4]" /> 30-day warranty
            </span>
            <span className="-rotate-6 rounded-md border-2 border-[#4285F4] px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-[#4285F4]">
              In your name
            </span>
          </Layer>
        </div>
      </div>
      <div
        className="pointer-events-none absolute -bottom-5 left-8 right-8 h-5 rounded-full bg-slate-900/15 blur-lg"
        aria-hidden="true"
      />
    </div>
  );
}

function RoadNode({ p, index, active }: { p: MotionValue<number>; index: number; active: number }) {
  const from = index / N;
  const scale = useTransform(p, [from, from + 0.07], [0.7, 1]);
  const step = STEPS[index];
  const Icon = step.icon;
  const state = index === active ? 'active' : index < active ? 'done' : 'todo';
  return (
    <div className="relative z-10 flex w-14 flex-col items-center gap-1.5" aria-hidden="true">
      <motion.span
        style={{ scale }}
        className={`grid h-11 w-11 place-items-center rounded-full shadow-md transition-colors duration-500 ${
          state === 'todo'
            ? 'bg-white text-slate-400 ring-1 ring-slate-300'
            : 'bg-[#4285F4] text-white shadow-blue-500/30'
        } ${state === 'active' ? 'ring-4 ring-blue-200' : ''}`}
      >
        {state === 'done' ? <Check className="h-5 w-5" strokeWidth={3} /> : <Icon className="h-5 w-5" />}
      </motion.span>
      <span
        className={`whitespace-nowrap text-center text-[11px] font-extrabold leading-tight ${
          state === 'todo' ? 'text-slate-400' : 'text-slate-800'
        }`}
      >
        {step.id === 'design' ? 'Design' : step.title}
      </span>
    </div>
  );
}

/** The road fills with the scroll — five stops, no day promise. */
function Road({ p, active }: { p: MotionValue<number>; active: number }) {
  const fill = useTransform(p, [0, 1], [0.02, 1]);
  return (
    <div className="relative mx-auto mt-6 w-full max-w-[560px]">
      <div className="absolute left-7 right-7 top-[22px] h-2 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
        <motion.div className="h-full origin-left rounded-full bg-[#4285F4]" style={{ scaleX: fill }} />
      </div>
      <div className="relative flex items-start justify-between">
        {STEPS.map((s, i) => (
          <RoadNode key={s.id} p={p} index={i} active={active} />
        ))}
      </div>
    </div>
  );
}

function StepPanel({ step, index }: { step: Step; index: number }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-[0_25px_50px_-35px_rgba(15,23,42,0.5)] ring-1 ring-slate-200 sm:p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASING }}
        >
          <p className="text-lg font-extrabold text-slate-950 sm:text-xl">
            {index + 1}. {step.title}{' '}
            <span className="text-sm font-bold text-[#4285F4] sm:text-base">· {step.when}</span>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
            {[
              { label: 'You do', text: step.youDo, cls: 'bg-slate-50 ring-slate-200' },
              { label: 'We do', text: step.weDo, cls: 'bg-blue-50 ring-blue-100' },
              { label: 'You get', text: step.youGet, cls: 'bg-emerald-50 ring-emerald-100' },
            ].map((col) => (
              <div key={col.label} className={`rounded-2xl px-2.5 py-2.5 ring-1 sm:p-4 ${col.cls}`}>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 sm:text-[11px]">{col.label}</p>
                <p className="mt-1 text-[12px] font-medium leading-snug text-slate-800 sm:text-[14px] sm:leading-relaxed">{col.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StaticPoster() {
  const end = useMotionValue(1);
  return <PosterBuild p={end} active={N - 1} />;
}

/* ───────────────────────── section ───────────────────────── */

export default function WebsitesProcess() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['1%', '-9%']);
  const step = STEPS[active];

  return (
    <section
      id="website-process"
      className="relative scroll-mt-20 bg-[#F4F8FF] text-left"
      aria-label="How your website is built, step by step"
    >
      <div className="sr-only">
        <ol>
          {STEPS.map((s) => (
            <li key={s.id}>
              {s.title} ({s.when}). You do: {s.youDo} We do: {s.weDo} You get: {s.youGet}
            </li>
          ))}
        </ol>
        <p>
          Price and time are clear before we start. Time is decided after we see your project, then
          30 days of free bug-fix support after launch.
        </p>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
        >
          <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest" style={{ color: BLUE }}>
            How it works
          </span>
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Built step by step. Watch it fill up.
          </h2>
          <p className="mt-3 max-w-xl text-base font-medium text-slate-600">
            Just keep scrolling. The road fills, and your website poster fills with it — from the
            first call to the first enquiry.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <StaticPoster />
              <p className="mt-8 text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Demo preview · your website, step by step
              </p>
            </div>
            <div className="space-y-4">
              {STEPS.map((s, i) => (
                <StepPanel key={s.id} step={s} index={i} />
              ))}
            </div>
          </div>
          <p className="mt-8 text-sm font-semibold text-slate-600">
            Price and time are clear before we start. Time is decided after we see your project,
            then 30 days of free bug-fix support after launch.
          </p>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[290dvh] lg:h-[305dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight text-blue-100/80 lg:text-[160px]"
              style={{ x: ghostX }}
            >
              STEP BY STEP
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(680px circle at 20% 40%, ${BLUE}16, transparent 62%)` }}
            />

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[92px] pt-[92px] sm:px-6 sm:pb-24 lg:pt-[104px]">
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <div>
                  <div className="h-[330px] sm:h-auto">
                    <div className="origin-top max-sm:scale-[0.76]">
                      <PosterBuild p={progress} active={active} />
                    </div>
                  </div>
                  <p className="mt-5 hidden text-center text-[11px] font-bold uppercase tracking-widest text-slate-400 lg:block">
                    Demo preview · your website, step by step
                  </p>
                </div>
                <div>
                  <StepPanel step={step} index={active} />
                  <p className="mt-4 hidden text-sm font-semibold text-slate-600 lg:block">
                    Step {active + 1} of {N} — price and time are clear before we start. Time is
                    decided after we see your project, then 30 days of free bug-fix support.
                  </p>
                </div>
              </div>
              <Road p={progress} active={active} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

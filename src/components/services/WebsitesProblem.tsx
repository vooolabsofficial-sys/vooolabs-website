import { useRef, useState } from 'react';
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
  Check,
  CircleHelp,
  LoaderCircle,
  MessageCircle,
  MousePointerClick,
  Phone,
  Search,
  Timer,
  UserRoundX,
} from 'lucide-react';

/**
 * Websites problem — scroll pravas.
 * Three reasons, one scene at a time, moved only by the page scroll.
 * The spinner, question badge and magnifier are driven by scroll
 * progress (no auto loops): stop scrolling and the scene stops.
 */

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;
const N = 3;

/** Local 0→1 progress inside one scene's third of the scroll, with hold plateau. */
function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return useTransform(raw, [0, 0.16, 0.84, 1], [0, 0.07, 0.93, 1]);
}

function PhoneShell({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative" style={{ perspective: 900 }}>
      {/* back layers for depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-5 translate-y-4 rotate-[5deg] rounded-[34px] bg-blue-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-4 translate-y-2 -rotate-[4deg] rounded-[34px] bg-white ring-1 ring-slate-200"
      />
      <div
        className="relative mx-auto h-[300px] w-[168px] rounded-[32px] border border-slate-300 bg-white p-2 shadow-[0_35px_60px_-25px_rgba(15,23,42,0.5)] [transform:rotateX(6deg)_rotateY(-9deg)] sm:h-[340px] sm:w-[190px]"
        role="img"
        aria-label={label}
      >
        <div className="absolute left-1/2 top-2 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-slate-900/85" />
        <div className="relative h-full overflow-hidden rounded-[25px] bg-slate-50 px-3.5 pb-3.5 pt-8">
          {children}
        </div>
      </div>
      <div
        className="pointer-events-none absolute -bottom-5 left-6 right-6 h-5 rounded-full bg-slate-900/15 blur-md"
        aria-hidden="true"
      />
    </div>
  );
}

function SlowScene({ p }: { p: MotionValue<number> }) {
  const spin = useTransform(p, [0, 1], [0, 540]);
  const barW = useTransform(p, [0.1, 0.85], ['12%', '46%']);
  const leftX = useTransform(p, [0.55, 0.85], [0, 14]);
  const leftOpacity = useTransform(p, [0.55, 0.9], [1, 0.35]);
  return (
    <PhoneShell label="A slow website still loading while the customer leaves">
      <div className="space-y-2.5" aria-hidden="true">
        <div className="h-3 w-20 rounded bg-slate-300" />
        <div className="h-20 rounded-xl bg-blue-100" />
        <div className="h-2.5 w-24 rounded bg-slate-200" />
        <div className="h-2.5 w-16 rounded bg-slate-200" />
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
          <motion.div className="h-full rounded-full" style={{ width: barW, backgroundColor: BLUE }} />
        </div>
      </div>
      <div className="absolute inset-0 grid place-items-center bg-white/55 pt-6" aria-hidden="true">
        <motion.div style={{ rotate: spin }}>
          <LoaderCircle className="h-14 w-14 text-[#4285F4]" strokeWidth={2.4} />
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-5 left-3.5 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-950 px-3 py-2 text-[11px] font-bold text-white shadow-lg"
        style={{ x: leftX, opacity: leftOpacity }}
        aria-hidden="true"
      >
        <UserRoundX className="h-4 w-4" /> Customer left
      </motion.div>
    </PhoneShell>
  );
}

function UnclearScene({ p }: { p: MotionValue<number> }) {
  const badgeY = useTransform(p, [0, 0.5, 1], [0, -10, 0]);
  const badgeRotate = useTransform(p, [0, 0.5, 1], [-5, 6, -5]);
  const chipScale = useTransform(p, [0.5, 0.75], [0.85, 1]);
  const chipOpacity = useTransform(p, [0.5, 0.7], [0, 1]);
  return (
    <PhoneShell label="A confusing website where the visitor cannot understand what is sold">
      <div className="space-y-3" aria-hidden="true">
        <div className="h-3.5 w-24 rounded bg-slate-400" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-16 rounded-xl bg-orange-100" />
          <div className="h-16 rounded-xl bg-purple-100" />
          <div className="h-16 rounded-xl bg-emerald-100" />
          <div className="h-16 rounded-xl bg-blue-100" />
        </div>
        <div className="h-2.5 w-full rounded bg-slate-300" />
        <div className="h-2.5 w-4/5 rounded bg-slate-300" />
        <div className="h-2.5 w-3/5 rounded bg-slate-300" />
      </div>
      <motion.div
        className="absolute right-3.5 top-12 grid place-items-center rounded-full bg-amber-400 p-3 text-slate-950 shadow-[0_14px_28px_-10px_rgba(217,119,6,0.8)]"
        style={{ y: badgeY, rotate: badgeRotate }}
        aria-hidden="true"
      >
        <CircleHelp className="h-7 w-7" />
      </motion.div>
      <motion.div
        className="absolute bottom-5 left-3.5 flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[11px] font-extrabold text-slate-800 shadow-md ring-1 ring-slate-200"
        style={{ scale: chipScale, opacity: chipOpacity }}
        aria-hidden="true"
      >
        <Timer className="h-4 w-4 text-amber-600" /> 5 sec… still unclear
      </motion.div>
    </PhoneShell>
  );
}

function HiddenContactScene({ p }: { p: MotionValue<number> }) {
  const magX = useTransform(p, [0.05, 0.35, 0.6, 0.85], [0, 52, 22, 58]);
  const magY = useTransform(p, [0.05, 0.35, 0.6, 0.85], [0, 26, 78, 118]);
  const dimOpacity = useTransform(p, [0.6, 0.9], [1, 0.45]);
  return (
    <PhoneShell label="A visitor searching for a hidden contact button">
      <div className="space-y-3" aria-hidden="true">
        <div className="h-3.5 w-20 rounded bg-slate-800" />
        <div className="h-24 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 p-2.5">
          <div className="h-2.5 w-16 rounded bg-white/90" />
          <div className="mt-2.5 h-2.5 w-12 rounded bg-white/70" />
        </div>
        <div className="h-2.5 w-full rounded bg-slate-200" />
        <div className="h-2.5 w-4/5 rounded bg-slate-200" />
        <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-2.5 text-[9px] font-semibold text-slate-400">
          <span>About</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5">Contact?</span>
        </div>
      </div>
      <motion.div
        className="absolute left-5 top-28 grid h-14 w-14 place-items-center rounded-full border-4 border-slate-950 bg-white/35 text-slate-950 shadow-lg"
        style={{ x: magX, y: magY }}
        aria-hidden="true"
      >
        <Search className="h-6 w-6" strokeWidth={2.6} />
      </motion.div>
      <motion.div className="absolute bottom-5 right-3.5 flex gap-1.5" style={{ opacity: dimOpacity }} aria-hidden="true">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-200 text-slate-400">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-200 text-slate-400">
          <Phone className="h-4 w-4" />
        </span>
      </motion.div>
    </PhoneShell>
  );
}

const REASONS = [
  {
    title: 'It opens too slowly',
    line: 'The page keeps loading on mobile. The customer does not wait — they go back and call someone else.',
    fix: 'Fast on every phone, even on slow mobile internet.',
    scene: SlowScene,
  },
  {
    title: 'Nobody understands it in 5 seconds',
    line: 'Too many words, too many colours. The visitor cannot tell what you sell or why they should choose you.',
    fix: 'One clear message: what you sell, for whom, and why you.',
    scene: UnclearScene,
  },
  {
    title: 'Contacting you is hard work',
    line: 'The WhatsApp or Call button is hidden at the bottom. Most people will not search for it.',
    fix: 'One-tap WhatsApp and Call buttons, always in sight.',
    scene: HiddenContactScene,
  },
] as const;

/* ───────────────────────── scene shell (crossfade + depth) ───────────────────────── */

function SceneShell({
  progress,
  index,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.045;
  const inAt = index === 0 ? [0, 0.02] : [start - fade, start + fade * 0.6];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade * 0.6, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -64] : [64, 0, 0, -64]);
  const scale = useTransform(progress, [...inAt, ...outAt], index === 0 ? [1, 1, 1, 0.95] : [0.95, 1, 1, 0.95]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -6] : [6, 0, 0, -6]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center"
      style={{ opacity, y, scale, rotateY, visibility, transformPerspective: 1100, zIndex: index }}
    >
      {children}
    </motion.div>
  );
}

function ReasonScene({ index, p }: { index: number; p: MotionValue<number> }) {
  const reason = REASONS[index];
  const Scene = reason.scene;
  return (
    <div className="grid w-full items-center gap-6 sm:gap-10 lg:grid-cols-2">
      <div className="relative mx-auto w-[210px] sm:w-[240px]">
        <span className="absolute -left-3 -top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-slate-950 text-lg font-black text-white shadow-lg">
          {index + 1}
        </span>
        <Scene p={p} />
      </div>
      <div className="text-center lg:text-left">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em]" style={{ color: BLUE }}>
          Reason {index + 1} of {N}
        </p>
        <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          {reason.title}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
          {reason.line}
        </p>
        <div className="mx-auto mt-5 flex max-w-md items-start gap-3 rounded-2xl bg-blue-50 px-4 py-3.5 text-left ring-1 ring-blue-100 lg:mx-0">
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white"
            style={{ backgroundColor: BLUE }}
          >
            <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
          </span>
          <p className="text-[15px] font-bold leading-snug text-slate-900 sm:text-base">
            <span className="text-[#4285F4]">Our fix: </span>
            {reason.fix}
          </p>
        </div>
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
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{ scaleX: fill, backgroundColor: active ? BLUE : '#93C5FD' }}
      />
    </span>
  );
}

function StaticScene({ index }: { index: number }) {
  const end = useMotionValue(0.92);
  return <ReasonScene index={index} p={end} />;
}

/* ───────────────────────── section ───────────────────────── */

export default function WebsitesProblem() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.06, 0.94, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const local0 = useLocal(progress, 0);
  const local1 = useLocal(progress, 1);
  const local2 = useLocal(progress, 2);
  const locals = [local0, local1, local2];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);

  const header = (
    <div className="max-w-3xl">
      <p className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-[#4285F4]">
        <MousePointerClick className="h-4 w-4" aria-hidden="true" />
        The real problem
      </p>
      <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        Have a website but no enquiries?
        <span className="block text-[#4285F4]">3 common reasons.</span>
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
        Most websites do not fail because of design. They fail at three simple moments — and each
        one can be fixed. Keep scrolling, one reason at a time.
      </p>
    </div>
  );

  return (
    <section className="relative bg-white text-left" aria-label="Three common reasons a website gets no enquiries">
      <div className="sr-only">
        {REASONS.map((r, i) => (
          <div key={r.title}>
            <h3>
              Reason {i + 1}: {r.title}
            </h3>
            <p>{r.line}</p>
            <p>Our fix: {r.fix}</p>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
        >
          {header}
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-6">
          {REASONS.map((r, i) => (
            <StaticScene key={r.title} index={i} />
          ))}
          <p className="text-center text-base font-semibold text-slate-700">
            Sound familiar? The next section shows exactly what we build to fix all three.
          </p>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[255dvh] lg:h-[270dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-[10%] select-none whitespace-nowrap text-[34vw] font-black leading-none tracking-tighter text-blue-50 lg:text-[210px]"
              style={{ x: ghostX }}
            >
              WHY?
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(680px circle at 18% 30%, ${BLUE}14, transparent 62%)` }}
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-[92px] pt-[92px] sm:px-6 sm:pb-24 lg:pt-[104px]">
              <div className="flex gap-3" aria-hidden="true">
                {REASONS.map((r, i) => (
                  <RailSegment key={r.title} progress={progress} index={i} active={i === active} />
                ))}
              </div>
              <div className="relative min-h-0 flex-1">
                {REASONS.map((r, i) => (
                  <SceneShell key={r.title} progress={progress} index={i}>
                    <ReasonScene index={i} p={locals[i]} />
                  </SceneShell>
                ))}
              </div>
              <p className="text-center text-sm font-semibold text-slate-600 sm:text-base">
                Sound familiar? The next section shows exactly what we build to fix all three.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

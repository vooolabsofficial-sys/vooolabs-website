import { motion, useReducedMotion } from 'framer-motion';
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

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

function PhoneShell({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div
      className="relative mx-auto h-[238px] w-[132px] rounded-[26px] border border-slate-300 bg-white p-2 shadow-[0_24px_45px_-22px_rgba(15,23,42,0.45)] [transform:rotateX(7deg)_rotateY(-9deg)]"
      role="img"
      aria-label={label}
    >
      <div className="absolute left-1/2 top-2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-slate-900/85" />
      <div className="relative h-full overflow-hidden rounded-[20px] bg-slate-50 px-3 pb-3 pt-7">
        {children}
      </div>
      <div className="pointer-events-none absolute -bottom-4 left-4 right-4 h-4 rounded-full bg-slate-900/15 blur-md" />
    </div>
  );
}

function SlowScene({ reduce }: { reduce: boolean }) {
  return (
    <PhoneShell label="A slow website still loading while the customer leaves">
      <div className="space-y-2" aria-hidden="true">
        <div className="h-2.5 w-16 rounded bg-slate-300" />
        <div className="h-16 rounded-xl bg-blue-100" />
        <div className="h-2 w-20 rounded bg-slate-200" />
        <div className="h-2 w-14 rounded bg-slate-200" />
      </div>
      <div className="absolute inset-0 grid place-items-center bg-white/55 pt-5" aria-hidden="true">
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
        >
          <LoaderCircle className="h-11 w-11 text-[#4285F4]" strokeWidth={2.4} />
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-4 left-3 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-950 px-2.5 py-1.5 text-[10px] font-bold text-white shadow-lg"
        animate={reduce ? undefined : { x: [0, 7, 0], opacity: [1, 0.72, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <UserRoundX className="h-3.5 w-3.5" /> Customer left
      </motion.div>
    </PhoneShell>
  );
}

function UnclearScene({ reduce }: { reduce: boolean }) {
  return (
    <PhoneShell label="A confusing website where the visitor cannot understand what is sold">
      <div className="space-y-2.5" aria-hidden="true">
        <div className="h-3 w-20 rounded bg-slate-400 blur-[1px]" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-14 rounded-xl bg-orange-100" />
          <div className="h-14 rounded-xl bg-purple-100" />
          <div className="h-14 rounded-xl bg-emerald-100" />
          <div className="h-14 rounded-xl bg-blue-100" />
        </div>
        <div className="h-2 w-full rounded bg-slate-300 blur-[1px]" />
        <div className="h-2 w-4/5 rounded bg-slate-300 blur-[1px]" />
        <div className="h-2 w-3/5 rounded bg-slate-300 blur-[1px]" />
      </div>
      <motion.div
        className="absolute right-3 top-10 grid h-11 w-11 place-items-center rounded-full bg-amber-400 text-slate-950 shadow-[0_12px_24px_-10px_rgba(217,119,6,0.8)]"
        animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-4, 5, -4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <CircleHelp className="h-6 w-6" />
      </motion.div>
      <div className="absolute bottom-4 left-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[10px] font-extrabold text-slate-800 shadow-md ring-1 ring-slate-200" aria-hidden="true">
        <Timer className="h-3.5 w-3.5 text-amber-600" /> 5 sec… still unclear
      </div>
    </PhoneShell>
  );
}

function HiddenContactScene({ reduce }: { reduce: boolean }) {
  return (
    <PhoneShell label="A visitor searching for a hidden contact button">
      <div className="space-y-2.5" aria-hidden="true">
        <div className="h-3 w-16 rounded bg-slate-800" />
        <div className="h-20 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 p-2">
          <div className="h-2 w-14 rounded bg-white/90" />
          <div className="mt-2 h-2 w-10 rounded bg-white/70" />
        </div>
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-4/5 rounded bg-slate-200" />
        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-2 text-[8px] font-semibold text-slate-400">
          <span>About</span>
          <span className="rounded bg-slate-100 px-1 py-0.5">Contact?</span>
        </div>
      </div>
      <motion.div
        className="absolute left-5 top-24 grid h-12 w-12 place-items-center rounded-full border-4 border-slate-950 bg-white/35 text-slate-950 shadow-lg backdrop-blur-[1px]"
        animate={reduce ? undefined : { x: [0, 42, 18, 48, 0], y: [0, 18, 58, 92, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <Search className="h-5 w-5" strokeWidth={2.6} />
      </motion.div>
      <div className="absolute bottom-4 right-3 flex gap-1.5" aria-hidden="true">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-200 text-slate-400">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-200 text-slate-400">
          <Phone className="h-3.5 w-3.5" />
        </span>
      </div>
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

export default function WebsitesProblem() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      className="relative overflow-hidden bg-white py-16 text-left sm:py-20"
      aria-label="Three common reasons a website gets no enquiries"
    >
      <div
        className="pointer-events-none absolute -right-24 top-8 select-none text-[150px] font-black leading-none tracking-tighter text-blue-50 sm:text-[210px]"
        aria-hidden="true"
      >
        WHY?
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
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
            Most websites do not fail because of design. They fail at three simple moments —
            and each one can be fixed.
          </p>
        </div>

        <div className="mt-11 grid gap-6 md:grid-cols-3 [perspective:1200px]">
          {REASONS.map((reason, idx) => {
            const Scene = reason.scene;
            return (
              <motion.article
                key={reason.title}
                initial={reduce ? false : { opacity: 0, y: 34, rotateX: 5 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.28 }}
                transition={{ duration: 0.65, delay: idx * 0.13, ease: EASING }}
                whileHover={reduce ? undefined : { y: -7, rotateX: 1.5, rotateY: idx === 1 ? 0 : idx === 0 ? -1.5 : 1.5 }}
                className="group relative flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-gradient-to-b from-blue-50/90 via-white to-white shadow-[0_24px_55px_-34px_rgba(15,23,42,0.45)]"
              >
                <div className="absolute left-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-base font-black text-white shadow-lg">
                  {idx + 1}
                </div>
                <div className="px-6 pb-2 pt-9 [perspective:800px]">
                  <Scene reduce={reduce} />
                </div>

                <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
                  <h3 className="text-[22px] font-extrabold leading-tight tracking-tight text-slate-950">
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{reason.line}</p>

                  <div className="mt-auto pt-6">
                    <div className="flex items-start gap-3 rounded-2xl bg-blue-50 px-4 py-3.5 ring-1 ring-blue-100">
                      <span
                        className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white"
                        style={{ backgroundColor: BLUE }}
                      >
                        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <p className="text-[15px] font-bold leading-snug text-slate-900">
                        <span className="text-[#4285F4]">Our fix: </span>
                        {reason.fix}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-base font-semibold text-slate-700">
          Sound familiar? The next section shows exactly what we build to fix all three.
        </p>
      </div>
    </section>
  );
}

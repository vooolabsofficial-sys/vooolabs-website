import { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Check, CheckCheck, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../../content/company';

const PROBLEMS = [
  { id: 'website', label: 'I need a website', color: '#4285F4', msg: 'Hello VOOO LABS, I need a website for my business. What will it cost and how long will it take?', reply: 'Sure. Tell us about your business — we will share a clear price and time before we start.' },
  { id: 'excel', label: 'Excel is a mess', color: '#7C3AED', msg: 'Hello VOOO LABS, our customers and orders are in Excel and we keep missing follow-ups. Can you build a system?', reply: 'Yes. We will first understand how you work today, then build only what you need — at a price that fits.' },
  { id: 'google', label: 'Not found on Google', color: '#F97316', msg: 'Hello VOOO LABS, customers cannot find my business on Google. Can you help?', reply: 'Yes. Our team will check where you stand today and tell you honestly what will work — no fake promises.' },
  { id: 'portal', label: 'Customers keep calling', color: '#5B5BD6', msg: 'Hello VOOO LABS, customers keep calling to ask status. I want one link they can open.', reply: 'That is exactly a client portal. One link, no app download. Tell us about your business first.' },
] as const;

const STEPS = ['You message', 'Our team replies', 'Clear price & time', 'You decide'] as const;
const STEP_COLORS = ['#4285F4', '#5B5BD6', '#7C3AED', '#F97316'] as const;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One "what happens next" step. It appears as the strip scrolls into
 * view — scroll pudhe = step prakat, scroll mage = step mage.
 * Transform/opacity only; reduced-motion renders it fully static.
 */
function ScrollStep({
  progress,
  index,
  label,
  reduce,
}: {
  progress: MotionValue<number>;
  index: number;
  label: string;
  reduce: boolean;
}) {
  const start = index * 0.22;
  const opacity = useTransform(progress, [start, start + 0.22], [0.15, 1]);
  const y = useTransform(progress, [start, start + 0.22], [26, 0]);
  const scale = useTransform(progress, [start, start + 0.22], [0.94, 1]);

  return (
    <motion.div
      style={reduce ? undefined : { opacity, y, scale }}
      className="flex items-center gap-3 rounded-2xl bg-[#F8F9FC] px-4 py-3.5 shadow-[0_14px_28px_-18px_rgba(10,15,30,0.45)] ring-1 ring-slate-200/80"
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black text-white shadow-md"
        style={{ background: STEP_COLORS[index] }}
      >
        {index + 1}
      </span>
      <p className="font-bold leading-snug text-slate-800">{label}</p>
    </motion.div>
  );
}

export default function ContactHero({ problemId, onProblemChange }: { problemId: (typeof PROBLEMS)[number]['id']; onProblemChange: (id: (typeof PROBLEMS)[number]['id']) => void }) {
  const reduce = useReducedMotion();
  const problem = PROBLEMS.find((p) => p.id === problemId) ?? PROBLEMS[0];

  // Scroll-linked step reveal on the benefit strip (no pin, no auto).
  const stepsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ['start 0.95', 'start 0.45'],
  });

  // Gentle scroll parallax on the phone — depth, never an obstacle.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const phoneY = useTransform(heroProgress, [0, 1], [0, reduce ? 0 : 36]);

  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(problem.msg)}`;

  return (
    <section ref={heroRef} className="relative" aria-label="Contact VOOO LABS">
      <div aria-hidden className="pointer-events-none absolute -top-10 right-0 select-none text-[19vw] font-black leading-none tracking-tighter text-slate-900/[0.04]">HELLO</div>
      <div className="relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-600 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: problem.color }} />
            Contact · Online · Serving Maharashtra
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl">
            Tell us your problem.<br />
            <span style={{ color: problem.color }}>Get a clear price.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
            Good design should not cost a fortune. Pick your problem — your message is ready.
            It goes to the VOOO LABS team, who will understand your work first.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3" role="group" aria-label="Pick your problem">
            {PROBLEMS.map((p) => {
              const active = problem.id === p.id;
              return (
                <motion.button key={p.id} type="button" onClick={() => onProblemChange(p.id)}
                  aria-pressed={active}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  animate={reduce ? undefined : { scale: active ? 1.03 : 0.985, y: active ? -4 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 text-left text-base font-bold transition-[border-color,box-shadow,background-color] duration-300 ${active ? 'bg-white' : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300'}`}
                  style={active
                    ? { borderColor: p.color, color: '#0A0F1E', boxShadow: `0 22px 38px -18px ${p.color}99` }
                    : { boxShadow: '0 6px 14px -10px rgba(10,15,30,0.35)' }}>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                  {p.label}
                </motion.button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
              style={{ background: problem.color }}>
              <MessageCircle size={19} /> Send on WhatsApp <ArrowRight size={17} />
            </a>
            <a href={`tel:+${COMPANY.whatsapp}`} className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-base font-bold text-slate-800">
              <Phone size={17} /> Call
            </a>
            <a href={`mailto:${COMPANY.email}`} className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-base font-bold text-slate-800">
              <Mail size={17} /> {COMPANY.email}
            </a>
          </div>
          <p className="mt-3 text-sm text-slate-500">WhatsApp opens with your message ready — nothing is sent until you press send. The form below saves your enquiry for our team first, then opens WhatsApp.</p>
        </div>

        {/* 3D phone stage — layered depth, full chat visible, no auto steps */}
        <div className="[perspective:1200px]">
          <motion.div style={reduce ? undefined : { y: phoneY }} className="relative mx-auto w-full max-w-[400px]">
            {/* depth layers behind the phone */}
            <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 rotate-[3deg] rounded-[2.2rem] transition-colors duration-500"
              style={{ background: `${problem.color}26` }} />
            <div aria-hidden className="absolute inset-0 -translate-x-4 translate-y-3 -rotate-[2.5deg] rounded-[2.2rem] bg-white ring-1 ring-slate-200" />
            <motion.div
              animate={reduce ? undefined : { rotateY: -7, rotateX: 3 }}
              transition={{ type: 'spring', stiffness: 60, damping: 16 }}
              className="relative rounded-[2.2rem] border border-slate-200 bg-white p-3 shadow-[0_35px_70px_-25px_rgba(10,15,30,0.35)] [transform-style:preserve-3d]">
              <div className="rounded-[1.8rem] bg-[#F4F6FB] p-4" style={{ background: `linear-gradient(160deg, ${problem.color}14, #F4F6FB 55%)` }}>
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3">
                  <img src="/images/vooolabs-logo.png" alt="VOOO LABS" className="h-11 w-11 rounded-full bg-white object-contain p-1 ring-2 ring-white" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-950">VOOO LABS Team</p>
                    <p className="text-xs font-semibold" style={{ color: problem.color }}>VOOO LABS · team replies</p>
                  </div>
                  <span className="ml-auto rounded-full bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 shadow-sm">Demo chat</span>
                </div>

                <div className="space-y-3 py-4">
                  <AnimatePresence mode="wait">
                    <motion.div key={problem.id + '-msg'} initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}
                      className="ml-auto max-w-[88%] rounded-2xl rounded-br-md px-4 py-3 text-[15px] leading-relaxed text-white shadow-md" style={{ background: problem.color }}>
                      {problem.msg}
                      <span className="mt-1 flex items-center justify-end gap-1 text-[11px] opacity-90">You <CheckCheck size={13} /></span>
                    </motion.div>
                  </AnimatePresence>
                  <AnimatePresence mode="wait">
                    <motion.div key={problem.id + '-reply'} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, delay: reduce ? 0 : 0.12, ease: EASE }}
                      className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-slate-800 shadow-md">
                      {problem.reply}
                    </motion.div>
                  </AnimatePresence>
                  <div className="flex items-center gap-2 rounded-xl bg-[#0A0F1E] px-4 py-3 text-sm font-bold text-white shadow-lg">
                    <Check size={16} style={{ color: problem.color }} /> Clear price &amp; time — before work starts
                  </div>
                  <p className="text-center text-sm font-bold text-slate-600">
                    Then you decide. No pressure, no fake urgency.
                  </p>
                </div>

                {/* step line — display only, not buttons */}
                <div className="flex items-center gap-2" aria-hidden>
                  {STEPS.map((s, i) => (
                    <span key={s} className="h-2 flex-1 rounded-full" style={{ background: STEP_COLORS[i] }} />
                  ))}
                </div>
                <p className="mt-2 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
                  You message · Team replies · Clear price · You decide
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Benefit layer — steps prakat on scroll */}
      <div ref={stepsRef} className="relative mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_55px_-35px_rgba(10,15,30,0.45)] sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">What happens next · The benefit</p>
        <p className="mt-1 text-2xl font-extrabold text-slate-950">One message. Straight answer. Price that fits a small business.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <ScrollStep key={s} progress={scrollYProgress} index={i} label={s} reduce={!!reduce} />
          ))}
        </div>
      </div>
    </section>
  );
}

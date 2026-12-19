import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, CheckCheck, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../../content/company';

const PROBLEMS = [
  { id: 'website', label: 'I need a website', color: '#4285F4', msg: 'Hello VOOO LABS, I need a website for my business. What will it cost and how long will it take?', reply: 'Sure. Tell us about your business — we will share a clear price and time before we start.' },
  { id: 'excel', label: 'Excel is a mess', color: '#7C3AED', msg: 'Hello VOOO LABS, our customers and orders are in Excel and we keep missing follow-ups. Can you build a system?', reply: 'Yes. We will first understand how you work today, then build only what you need — at a price that fits.' },
  { id: 'google', label: 'Not found on Google', color: '#F97316', msg: 'Hello VOOO LABS, customers cannot find my business on Google. Can you help?', reply: 'Yes. Our team will check where you stand today and tell you honestly what will work — no fake promises.' },
  { id: 'portal', label: 'Customers keep calling', color: '#5B5BD6', msg: 'Hello VOOO LABS, customers keep calling to ask status. I want one link they can open.', reply: 'That is exactly a client portal. One link, no app download. Tell us about your business first.' },
] as const;

const STEPS = ['You message', 'Our team replies', 'Clear price & time', 'You decide'] as const;
const EASE = [0.22, 1, 0.36, 1] as const;

export default function ContactHero() {
  const reduce = useReducedMotion();
  const [problem, setProblem] = useState<(typeof PROBLEMS)[number]>(PROBLEMS[0]);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600);
    return () => clearInterval(t);
  }, [reduce, paused]);

  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(problem.msg)}`;

  return (
    <section className="relative" aria-label="Contact VOOO LABS">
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
            {PROBLEMS.map((p) => (
              <button key={p.id} type="button" onClick={() => { setProblem(p); setStep(0); }}
                aria-pressed={problem.id === p.id}
                className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 text-left text-base font-bold transition-all ${problem.id === p.id ? 'bg-white shadow-lg -translate-y-0.5' : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300'}`}
                style={problem.id === p.id ? { borderColor: p.color, color: '#0A0F1E' } : undefined}>
                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                {p.label}
              </button>
            ))}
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
          <p className="mt-3 text-sm text-slate-500">This page sends nothing. WhatsApp opens with your message ready — you press send.</p>
        </div>

        {/* 3D phone stage */}
        <div className="[perspective:1200px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <motion.div
            animate={reduce ? undefined : { rotateY: -7, rotateX: 3 }}
            transition={{ type: 'spring', stiffness: 60, damping: 16 }}
            className="relative mx-auto w-full max-w-[400px] rounded-[2.2rem] border border-slate-200 bg-white p-3 shadow-[0_35px_70px_-25px_rgba(10,15,30,0.35)] [transform-style:preserve-3d]">
            <div className="rounded-[1.8rem] bg-[#F4F6FB] p-4" style={{ background: `linear-gradient(160deg, ${problem.color}14, #F4F6FB 55%)` }}>
              <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3">
                <img src="/images/vooolabs-logo.png" alt="VOOO LABS" className="h-11 w-11 rounded-full bg-white object-contain p-1 ring-2 ring-white" />
                <div>
                  <p className="text-sm font-extrabold text-slate-950">VOOO LABS Team</p>
                  <p className="text-xs font-semibold" style={{ color: problem.color }}>VOOO LABS · team replies</p>
                </div>
                <span className="ml-auto rounded-full bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 shadow-sm">Demo chat</span>
              </div>

              <div className="min-h-[240px] space-y-3 py-4">
                <AnimatePresence mode="wait">
                  <motion.div key={problem.id + '-msg'} initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}
                    className="ml-auto max-w-[88%] rounded-2xl rounded-br-md px-4 py-3 text-[15px] leading-relaxed text-white shadow-md" style={{ background: problem.color }}>
                    {problem.msg}
                    <span className="mt-1 flex items-center justify-end gap-1 text-[11px] opacity-90">You <CheckCheck size={13} /></span>
                  </motion.div>
                </AnimatePresence>
                {step >= 1 && (
                  <motion.div key={problem.id + '-reply'} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}
                    className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-slate-800 shadow-md">
                    {problem.reply}
                  </motion.div>
                )}
                {step >= 2 && (
                  <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className="flex items-center gap-2 rounded-xl bg-[#0A0F1E] px-4 py-3 text-sm font-bold text-white shadow-lg">
                    <Check size={16} style={{ color: problem.color }} /> Clear price &amp; time — before work starts
                  </motion.div>
                )}
                {step >= 3 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm font-bold text-slate-600">
                    Then you decide. No pressure, no fake urgency.
                  </motion.p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {STEPS.map((s, i) => (
                  <button key={s} type="button" onClick={() => setStep(i)} aria-label={s}
                    className="h-2 flex-1 rounded-full transition-all" style={{ background: i <= step ? problem.color : '#E2E8F0' }} />
                ))}
              </div>
              <p className="mt-2 text-center text-xs font-bold uppercase tracking-widest text-slate-500">{STEPS[step]}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Benefit layer */}
      <div className="relative mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">What happens next · The benefit</p>
        <p className="mt-1 text-2xl font-extrabold text-slate-950">One message. Straight answer. Price that fits a small business.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white" style={{ background: ['#4285F4', '#5B5BD6', '#7C3AED', '#F97316'][i] }}>{i + 1}</span>
              <p className="font-bold text-slate-800">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

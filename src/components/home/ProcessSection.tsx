import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, MessageSquare, PenTool, ShieldCheck, TrendingUp } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    id: 'design',
    num: '01',
    title: 'Design',
    accent: '#4285F4',
    heading: 'First, we understand your business.',
    body: 'We map your customers, services and daily work before any screen is drawn — so the structure solves the real problem, not just looks modern.',
    points: ['Business & customer flow mapped', 'Pages and screens planned in steps', 'You approve the direction first'],
  },
  {
    id: 'build',
    num: '02',
    title: 'Build',
    accent: '#7C3AED',
    heading: 'Then we build it properly.',
    body: 'Custom code, no templates. Websites typically launch in 2–3 weeks, web apps and portals in 4–6 weeks, and larger business software in 6–10 weeks.',
    points: ['Clean custom code, mobile-first', 'SEO, GEO & AEO structure built in', 'Tested on real phones before launch'],
  },
  {
    id: 'grow',
    num: '03',
    title: 'Grow',
    accent: '#F97316',
    heading: 'Launch is the start, not the end.',
    body: 'You get 100% of the source code, domain and IP — zero lock-in — plus a 30-day post-launch bug-fix warranty while enquiries start coming in.',
    points: ['100% code, domain & IP in your name', '30-day bug-fix warranty', 'Google, Maps & AI visibility set up'],
  },
] as const;

function DesignVisual() {
  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-[#F8F9FC] p-4 sm:p-5" aria-hidden="true">
      <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
        <PenTool size={13} className="text-[#4285F4]" /> Wireframe · Demo preview
      </div>
      <div className="mt-4 space-y-2.5">
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASING }} className="h-7 w-3/5 origin-left rounded-md bg-[#4285F4]/25" />
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: EASING }} className="h-3.5 w-4/5 origin-left rounded bg-slate-300/70" />
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3, ease: EASING }} className="h-3.5 w-2/3 origin-left rounded bg-slate-300/50" />
        <div className="flex gap-2.5 pt-1.5">
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.45, duration: 0.45, ease: EASING }} className="h-9 w-28 rounded-full bg-[#4285F4]" />
          <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.58, duration: 0.45, ease: EASING }} className="h-9 w-28 rounded-full border-2 border-dashed border-slate-300" />
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">Structure first — every section earns its place.</p>
    </div>
  );
}

function BuildVisual() {
  const lines = ['w-4/5', 'w-3/5', 'w-2/3', 'w-1/2'];
  return (
    <div className="h-full rounded-2xl border border-slate-800 bg-[#0A0F1E] p-4 sm:p-5" aria-hidden="true">
      <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
        <span className="inline-flex items-center gap-2"><Code2 size={13} className="text-[#7C3AED]" /> Custom build</span>
        <span className="text-emerald-400">Zero templates</span>
      </div>
      <div className="mt-4 space-y-2.5">
        {lines.map((w, i) => (
          <motion.div key={w} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.16, ease: EASING }} className={`h-3 ${w} origin-left rounded ${i === 1 ? 'bg-[#7C3AED]/80' : 'bg-white/20'}`} />
        ))}
      </div>
      <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.75, duration: 0.45, ease: EASING }} className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
        <Check size={13} strokeWidth={3} /> Tested · Live on your domain
      </motion.div>
    </div>
  );
}

function GrowVisual() {
  const bars = [34, 48, 42, 64, 82, 100];
  return (
    <div className="relative h-full rounded-2xl border border-slate-200 bg-[#F8F9FC] p-4 sm:p-5" aria-hidden="true">
      <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
        <TrendingUp size={13} className="text-[#F97316]" /> Enquiries after launch · Demo preview
      </div>
      <div className="mt-5 flex h-24 items-end gap-2.5 sm:gap-3.5">
        {bars.map((h, i) => (
          <motion.div key={i} initial={{ height: '8%' }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.11, ease: EASING }} className={`flex-1 rounded-t-md ${i === bars.length - 1 ? 'bg-[#F97316]' : 'bg-[#F97316]/35'}`} />
        ))}
      </div>
      <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 0.45, ease: EASING }} className="absolute right-4 top-12 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-lg shadow-slate-900/10">
        <MessageSquare size={14} className="text-emerald-600" /> New WhatsApp enquiry
      </motion.div>
      <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500"><ShieldCheck size={13} className="text-emerald-600" /> 30-day bug-fix warranty included</p>
    </div>
  );
}

const VISUALS = [DesignVisual, BuildVisual, GrowVisual];

export default function ProcessSection() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="homepage-process" className="relative border-t border-slate-200/80 bg-[#F8F9FC] px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="text-left lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">How we work</span>
          <h2 id="homepage-process" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Design. Build. <span className="text-[#F97316]">Grow.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            A clear three-step process, the same promise on every project: first make it work, then make it beautiful. Online studio, serving businesses across Maharashtra.
          </p>

          <ol className="mt-8 hidden space-y-1 lg:block" aria-label="Process steps">
            {STEPS.map((step, i) => (
              <li key={step.id} className="flex items-center gap-3 py-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300" style={{ backgroundColor: active === i ? step.accent : '#E2E8F0', color: active === i ? '#fff' : '#64748B' }}>
                  {step.num}
                </span>
                <span className={`text-base font-bold transition-colors duration-300 ${active === i ? 'text-slate-950' : 'text-slate-400'}`}>{step.title}</span>
                <span className="h-px flex-1 overflow-hidden bg-slate-200">
                  <span className="block h-full origin-left transition-transform duration-500" style={{ backgroundColor: step.accent, transform: `scaleX(${active >= i ? 1 : 0})` }} />
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Websites 2–3 weeks', 'Web apps 4–6 weeks', 'Software 6–10 weeks'].map((chip) => (
              <span key={chip} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">{chip}</span>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          {STEPS.map((step, i) => {
            const Visual = VISUALS[i];
            return (
              <motion.article
                key={step.id}
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: '-42% 0px -42% 0px' }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASING }}
                className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_18px_45px_-24px_rgba(10,15,30,0.25)] sm:p-7"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-bold" style={{ color: step.accent }}>{step.num}</span>
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{step.title} — {step.heading}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{step.body}</p>
                <div className="mt-5 h-60 sm:h-56"><Visual /></div>
                <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs font-medium leading-relaxed text-slate-700 sm:text-[13px]">
                      <Check size={14} strokeWidth={3} className="mt-0.5 shrink-0" style={{ color: step.accent }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

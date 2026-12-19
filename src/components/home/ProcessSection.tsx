import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BadgeCheck, Check, Globe2, KeyRound, MessageCircle,
  MonitorSmartphone, PenTool, PhoneCall, Rocket, Search, ShieldCheck, Sparkles,
} from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

const PROJECTS = [
  { id: 'website', label: 'Website', time: '2–3 weeks', note: 'From first call to live website' },
  { id: 'webapp', label: 'Web app / portal', time: '4–6 weeks', note: 'From first call to customer login' },
  { id: 'software', label: 'Business software', time: '6–10 weeks', note: 'Built in phases, used step by step' },
] as const;

type ProjectId = (typeof PROJECTS)[number]['id'];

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

function SceneShell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative min-h-[310px] overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-4 shadow-[0_24px_55px_-32px_rgba(10,15,30,0.38)] sm:min-h-[340px] sm:p-6" aria-hidden="true">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-slate-950 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white">{label}</span>
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" /><i className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" /><i className="h-2.5 w-2.5 rounded-full bg-[#F97316]" /></span>
      </div>
      {children}
    </div>
  );
}

function TalkScene() {
  return (
    <SceneShell label="Stop 1 · Talk">
      <div className="space-y-3">
        <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="max-w-[86%] rounded-2xl rounded-bl-md bg-[#EEF4FF] p-4 text-sm font-semibold text-slate-800">“Customers ask on WhatsApp, then we forget to follow up.”</motion.div>
        <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 }} className="ml-auto max-w-[86%] rounded-2xl rounded-br-md bg-slate-950 p-4 text-sm font-semibold text-white">“Then we build one place for every customer and reminder.”</motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }} className="grid grid-cols-3 gap-2 pt-2 text-center">
          {['Plan clear', 'Price clear', 'Time clear'].map((x) => <span key={x} className="rounded-xl border border-blue-100 bg-blue-50 px-2 py-3 text-xs font-extrabold text-[#2563EB]">{x}</span>)}
        </motion.div>
      </div>
    </SceneShell>
  );
}

function DesignScene() {
  return (
    <SceneShell label="Stop 2 · Design">
      <div className="mx-auto max-w-sm rounded-[1.5rem] border border-slate-200 bg-[#F8F9FC] p-4">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500"><span>yourbusiness.in</span><span className="rounded-full bg-indigo-100 px-2 py-1 text-[#5B5BD6]">Preview</span></div>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="mt-5 h-8 w-4/5 origin-left rounded-lg bg-[#5B5BD6]" />
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.15 }} className="mt-3 h-3 w-full origin-left rounded bg-slate-300" />
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.28 }} className="mt-2 h-3 w-2/3 origin-left rounded bg-slate-300/70" />
        <div className="mt-5 grid grid-cols-3 gap-2">{['Services', 'Work', 'Reviews'].map((x, i) => <motion.span key={x} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.12 }} className="rounded-xl bg-white px-2 py-3 text-center text-xs font-bold text-slate-700 shadow-sm">{x}</motion.span>)}</div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.78 }} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-sm font-extrabold text-white"><Check size={16} strokeWidth={3} /> You approve this design</motion.div>
      </div>
    </SceneShell>
  );
}

function BuildScene({ project }: { project: (typeof PROJECTS)[number] }) {
  const rows = ['Screens ready', 'Your work connected', 'Tested on phones', 'Preview link shared'];
  return (
    <SceneShell label="Stop 3 · Build">
      <div className="rounded-2xl border border-slate-200 bg-[#F8F9FC] p-4">
        <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Building your {project.label.toLowerCase()}</p><p className="mt-1 text-2xl font-black text-slate-950">{project.time}</p></div><span className="rounded-full bg-purple-100 px-3 py-1.5 text-xs font-extrabold text-[#7C3AED]">No template</span></div>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-200"><motion.div initial={{ width: '8%' }} animate={{ width: '86%' }} transition={{ duration: 0.9, ease: EASING }} className="h-full rounded-full bg-[#7C3AED]" /></div>
        <div className="mt-5 space-y-2.5">
          {rows.map((row, i) => (
            <motion.div key={row} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 + i * 0.14 }} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-3 text-sm font-bold text-slate-800 shadow-sm">
              <span>{row}</span><span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED]"><Check size={14} strokeWidth={3} /></span>
            </motion.div>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}

function LaunchScene() {
  const keys = ['Domain', 'Source code', 'Hosting', 'Customer data'];
  return (
    <SceneShell label="Stop 4 · Launch">
      <div className="relative rounded-2xl border border-orange-100 bg-[#FFF8F1] p-5">
        <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F97316] text-white"><Globe2 size={24} /></span><div><p className="font-black text-slate-950">yourbusiness.in is live</p><p className="text-xs font-semibold text-slate-500">Secure · Fast · Ready for customers</p></div></div>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          {keys.map((key, i) => <motion.div key={key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.13 }} className="flex items-center gap-2 rounded-xl bg-white px-3 py-3 text-sm font-extrabold text-slate-800 shadow-sm"><KeyRound size={16} className="text-[#F97316]" />{key}</motion.div>)}
        </div>
        <motion.div initial={{ opacity: 0, scale: 1.5, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -7 }} transition={{ delay: 0.72, type: 'spring', stiffness: 260, damping: 18 }} className="absolute -bottom-3 right-4 rounded-lg border-[3px] border-[#F97316] bg-white/90 px-3 py-1.5 font-mono text-xs font-black uppercase tracking-widest text-[#EA580C]">In your name</motion.div>
      </div>
      <p className="mt-7 text-center text-sm font-bold text-slate-600">Leave any time. The keys go with you.</p>
    </SceneShell>
  );
}

function GrowScene() {
  return (
    <SceneShell label="Stop 5 · Grow">
      <div className="space-y-3">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#4285F4]"><Search size={20} /></span><div><p className="text-sm font-black text-slate-950">Found on Google & AI</p><p className="text-xs text-slate-500">Search, Maps and AI answers point to you</p></div><BadgeCheck className="ml-auto text-[#4285F4]" /></motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600"><MessageCircle size={20} /></span><div><p className="text-sm font-black text-slate-950">New WhatsApp enquiry</p><p className="text-xs text-slate-600">“I found you on Google. Please share details.”</p></div></motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex items-center gap-3 rounded-2xl bg-slate-950 p-4 text-white"><ShieldCheck className="text-[#F97316]" /><div><p className="text-sm font-black">30-day bug-fix warranty</p><p className="text-xs text-slate-300">Launch problem? We fix it.</p></div></motion.div>
      </div>
    </SceneShell>
  );
}

export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const [projectId, setProjectId] = useState<ProjectId>('website');
  const reduceMotion = useReducedMotion();
  const stop = STOPS[active];
  const project = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];
  const Icon = stop.icon;

  const scenes = [
    <TalkScene key="talk" />,
    <DesignScene key="design" />,
    <BuildScene key="build" project={project} />,
    <LaunchScene key="launch" />,
    <GrowScene key="grow" />,
  ];

  return (
    <section aria-labelledby="homepage-process" className="relative overflow-hidden border-t border-slate-200/80 bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F8FF_52%,#FFF9F3_100%)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute -right-28 top-10 h-72 w-72 rounded-full bg-[#4285F4]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-10 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">How your project happens</span>
          <h2 id="homepage-process" className="mt-3 text-3xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl">
            Your project, <span className="text-[#4285F4]">stop</span> <span className="text-[#5B5BD6]">by</span> <span className="text-[#F97316]">stop.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Tap through the journey. At every stop you will know three things: what you do, what we do, and what you get.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white/85 p-3 shadow-[0_18px_45px_-30px_rgba(10,15,30,0.35)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose your project type">
            {PROJECTS.map((p) => (
              <button key={p.id} type="button" role="tab" aria-selected={projectId === p.id} onClick={() => setProjectId(p.id)} className={`rounded-full px-4 py-2.5 text-sm font-extrabold transition ${projectId === p.id ? 'bg-slate-950 text-white shadow-lg shadow-slate-950/15' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {p.label}
              </button>
            ))}
          </div>
          <p className="px-1 text-sm text-slate-600"><strong className="text-slate-950">{project.time}</strong> · {project.note}</p>
        </div>

        <div className="relative mt-8">
          <div className="absolute left-[9%] right-[9%] top-6 hidden h-1 rounded-full bg-slate-200 md:block" />
          <motion.div className="absolute left-[9%] top-6 hidden h-1 origin-left rounded-full bg-[linear-gradient(90deg,#4285F4,#5B5BD6,#7C3AED,#F97316)] md:block" animate={{ width: `${(active / (STOPS.length - 1)) * 82}%` }} transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASING }} />
          <ol className="relative grid grid-cols-5 gap-1 sm:gap-3" aria-label="Project journey stops">
            {STOPS.map((s, i) => {
              const StepIcon = s.icon;
              const selected = i === active;
              const done = i < active;
              return (
                <li key={s.id}>
                  <button type="button" onClick={() => setActive(i)} aria-current={selected ? 'step' : undefined} className="group flex w-full flex-col items-center gap-2 rounded-2xl px-1 py-1 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-950">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5" style={{ backgroundColor: selected || done ? s.accent : '#E8EBF3', color: selected || done ? '#fff' : '#64748B', transform: selected ? 'scale(1.12)' : undefined }}>
                      {done ? <Check size={20} strokeWidth={3} /> : <StepIcon size={20} />}
                    </span>
                    <span className={`text-xs font-black sm:text-sm ${selected ? 'text-slate-950' : 'text-slate-500'}`}>{s.title}</span>
                    <span className="hidden font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 sm:block">Stop {s.num}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={stop.id} initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.42, ease: EASING }} className="flex flex-col rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-[0_24px_55px_-34px_rgba(10,15,30,0.35)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: stop.accent }}><Icon size={21} /></span>
                <div><p className="font-mono text-[11px] font-black uppercase tracking-[0.16em]" style={{ color: stop.accent }}>Stop {stop.num} of 5 · {stop.title}</p><h3 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">{stop.heading}</h3></div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{stop.body}</p>

              <dl className="mt-6 space-y-2.5">
                {[
                  ['You do', stop.you],
                  ['We do', stop.we],
                  ['You get', stop.get],
                ].map(([label, value], i) => (
                  <motion.div key={label} initial={reduceMotion ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1, duration: 0.35, ease: EASING }} className="grid grid-cols-[82px_1fr] items-center gap-3 rounded-2xl px-3.5 py-3" style={{ backgroundColor: i === 2 ? stop.soft : '#F8F9FC' }}>
                    <dt className="text-xs font-black uppercase tracking-wide" style={{ color: i === 2 ? stop.accent : '#64748B' }}>{label}</dt>
                    <dd className="text-sm font-bold leading-snug text-slate-800">{value}</dd>
                  </motion.div>
                ))}
              </dl>

              <div className="mt-auto flex items-center justify-between gap-3 pt-7">
                <button type="button" onClick={() => setActive(Math.max(0, active - 1))} disabled={active === 0} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-700 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-35">
                  <ArrowLeft size={16} /> Back
                </button>
                <span className="hidden text-xs font-bold text-slate-400 sm:block">{active + 1} / 5 stops</span>
                {active < STOPS.length - 1 ? (
                  <button type="button" onClick={() => setActive(active + 1)} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5" style={{ backgroundColor: stop.accent, boxShadow: `0 14px 28px -16px ${stop.accent}` }}>
                    Next stop <ArrowRight size={16} />
                  </button>
                ) : (
                  <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5">
                    Start with a talk <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${stop.id}-${projectId}`} initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99, y: -8 }} transition={{ duration: 0.42, ease: EASING }}>
              {scenes[active]}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-6 text-center text-sm font-semibold text-slate-600">
          Websites <strong className="text-slate-950">2–3 weeks</strong> · Web apps <strong className="text-slate-950">4–6 weeks</strong> · Business software <strong className="text-slate-950">6–10 weeks</strong> · Every launch includes a <strong className="text-slate-950">30-day bug-fix warranty</strong>.
        </p>

        <ol className="sr-only">
          {STOPS.map((s) => <li key={s.id}>{s.title}: {s.heading} You do: {s.you}. We do: {s.we}. You get: {s.get}.</li>)}
        </ol>
      </div>
    </section>
  );
}

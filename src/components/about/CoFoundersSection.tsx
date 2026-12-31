import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

const BLUE = '#4285F4';
const PURPLE = '#7C3AED';
const ORANGE = '#F97316';
const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.85, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function SectionHead({ kicker, colour, title, copy }: { kicker: string; colour: string; title: string; copy?: string }) {
  return (
    <Reveal>
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-black uppercase tracking-[0.14em] shadow-md shadow-slate-900/5" style={{ color: colour }}>
        <span className="h-2 w-2 rounded-full" style={{ background: colour }} aria-hidden="true" />{kicker}
      </span>
      <h2 className="mt-5 max-w-3xl text-[34px] font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl">{title}</h2>
      {copy ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{copy}</p> : null}
    </Reveal>
  );
}

/* ════════════════ Co-founders — lahan photo, 3D card ════════════════ */

const COFOUNDERS = [
  {
    name: 'Pranav Ranaware',
    role: 'Co-Founder',
    focus: 'Technology · Backend',
    image: '/images/pranav-ranaware.webp',
    alt: 'Pranav Ranaware, Co-Founder at VOOO LABS',
    line: 'Leads the backend — the systems behind the screen that keep every website and software fast, safe and reliable.',
    colour: BLUE,
    points: ['Backend systems', 'APIs & integrations', 'Databases & data safety'],
  },
  {
    name: 'Harshavardhan Tanpure',
    role: 'Co-Founder & CFO',
    focus: 'Finance',
    image: '/images/harshvardhan-tanpure.webp',
    alt: 'Harshavardhan Tanpure, Co-Founder and CFO at VOOO LABS',
    line: 'Leads finance — clear pricing, proper bills and honest money handling from the first quote to the final payment.',
    colour: PURPLE,
    points: ['Clear pricing & proper bills', 'Payments & records', 'Money planning'],
  },
] as const;

export default function CoFoundersSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F6FE] py-20 sm:py-32" aria-label="Co-founders of VOOO LABS">
      <span aria-hidden="true" className="pointer-events-none absolute -top-3 left-0 select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tight text-indigo-500/[0.07] lg:text-[9rem]">
        CO-FOUNDERS
      </span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(680px circle at 12% 18%, ${BLUE}12, transparent 62%), radial-gradient(680px circle at 88% 82%, ${PURPLE}12, transparent 62%)` }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="Co-founders"
          colour={PURPLE}
          title="Building VOOO LABS, together."
          copy="Technology and finance each have a clear owner — so every project moves step by step, with clear price and a proper bill."
        />
        <div className="mx-auto mt-20 grid max-w-5xl gap-20 sm:grid-cols-2 sm:gap-16 lg:gap-28">
          {COFOUNDERS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12} className={i === 1 ? 'sm:mt-16' : ''}>
              <article className="group relative" style={{ perspective: 1200 }}>
                {[BLUE, PURPLE, ORANGE].map((c, j) => (
                  <div key={c} aria-hidden="true" className="absolute inset-x-0 top-0 aspect-[4/5] rounded-[28px] transition-transform duration-500" style={{ background: c, opacity: 0.14, transform: `rotate(${-4 + j * 3.5 + (i === 1 ? 2 : 0)}deg)` }} />
                ))}
                <div className="relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(10,15,30,0.16)] ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-2">
                  <motion.img src={p.image} alt={p.alt} width={400} height={500} loading="lazy" decoding="async" initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.2, ease: EASE }} className="aspect-[4/5] w-full object-cover object-top" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0F1E]/55 to-transparent" />
                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-black uppercase tracking-[0.14em] shadow-md" style={{ color: p.colour }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: p.colour }} aria-hidden="true" />
                    {p.focus}
                  </span>
                </div>
                <p className="mt-7 text-[26px] font-black leading-tight tracking-tight text-slate-950">{p.name}</p>
                <p className="mt-1.5 text-[14px] font-black uppercase tracking-[0.12em]" style={{ color: p.colour }}>
                  {p.role} · VOOO LABS
                </p>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-slate-600">{p.line}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.points.map((point, j) => (
                    <motion.li key={point} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: 0.15 + j * 0.12, ease: EASE }} className="flex items-center gap-2.5 text-[15px] font-bold text-slate-800">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white" style={{ background: p.colour }}><Check size={12} strokeWidth={3.5} /></span>
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


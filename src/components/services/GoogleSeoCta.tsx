import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, BadgeCheck, Mail, MessageCircle, Phone, Search, Star } from 'lucide-react';
import { COMPANY } from '../../content/company';

const PROBLEMS = [
  { id: 'notfound', label: 'Not on Google at all', word: 'FOUND', msg: 'Hello VOOO LABS, my business does not show on Google at all. Please help me get found and share price and time.' },
  { id: 'page3', label: 'Stuck on Page 3', word: 'PAGE 1', msg: 'Hello VOOO LABS, my business is stuck on Page 3 of Google. I want to climb up. Please share price and time.' },
  { id: 'rival', label: 'Competitor is first', word: 'FIRST', msg: 'Hello VOOO LABS, my competitor shows first on Google and gets the calls. I want to come above. Please share price and time.' },
  { id: 'nocalls', label: 'Website, but no calls', word: 'CALLS', msg: 'Hello VOOO LABS, I have a website but no calls come from Google. Please check and share price and time.' },
] as const;

export default function GoogleSeoCta() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const p = PROBLEMS[active];
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(p.msg)}`;

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const ghostX = useTransform(scrollYProgress, [0, 1], ['3%', '-12%']);
  const cardY = useTransform(scrollYProgress, [0, 0.45, 1], [44, 0, -18]);

  const mx = useMotionValue(0); const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [6, -3]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, -4]), { stiffness: 120, damping: 18 });

  return (
    <section ref={sectionRef} aria-labelledby="gseo-cta" className="relative overflow-hidden border-t border-orange-100 bg-[#FFF6ED] py-16 sm:py-20">
      <AnimatePresence mode="wait">
        <motion.p key={p.word} aria-hidden="true"
          style={reduce ? undefined : { x: ghostX }}
          initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -30 }} transition={{ duration: 0.45 }}
          className="pointer-events-none absolute -top-4 right-0 select-none text-[17vw] font-black leading-none tracking-tighter text-orange-500/[0.08] lg:text-[200px]">
          {p.word}
        </motion.p>
      </AnimatePresence>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C]">Start here</p>
          <h2 id="gseo-cta" className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Pick your problem. We will do the climb.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-slate-600">
            Choose what is happening today. Your WhatsApp message is ready — just press send.
            Clear price and time before any work starts.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {PROBLEMS.map((pr, i) => (
              <motion.button key={pr.id} type="button" onClick={() => setActive(i)} aria-pressed={i === active}
                animate={reduce ? undefined : { y: i === active ? -4 : 0, rotate: i === active ? -1 : 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className={`min-h-[56px] rounded-3xl px-5 py-3 text-left text-base font-extrabold transition-colors ${i === active ? 'bg-[#F97316] text-white shadow-xl shadow-orange-500/35' : 'bg-white text-slate-800 ring-1 ring-orange-100 hover:ring-orange-300'}`}>
                {pr.label}
              </motion.button>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-base font-bold text-slate-700">
            <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-1.5 hover:text-[#EA580C]"><Mail size={17} /> {COMPANY.email}</a>
            <Link to="/contact" className="inline-flex items-center gap-1.5 hover:text-[#EA580C]">Contact form <ArrowRight size={16} /></Link>
            <Link to="/seo-ai/ai-search" className="inline-flex items-center gap-1.5 hover:text-[#EA580C]">Next: AI Search <ArrowRight size={16} /></Link>
          </p>
          <p className="mt-3 text-sm font-semibold text-slate-500">This page sends nothing. WhatsApp opens and you press send.</p>
        </motion.div>

        <motion.div style={reduce ? { perspective: 1200 } : { perspective: 1200, y: cardY }}
          onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
          onMouseLeave={() => { mx.set(0); my.set(0); }}>
          <div className="relative mx-auto max-w-[480px]">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rotate-2 rounded-[28px] bg-orange-400/35" />
            <motion.div style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
              className="relative rounded-[28px] bg-white p-6 shadow-2xl shadow-orange-900/15 ring-1 ring-orange-100 sm:p-7">
              <div className="flex items-center gap-2.5 rounded-full border-2 border-orange-200 bg-orange-50/60 px-4 py-3">
                <Search size={18} className="shrink-0 text-[#EA580C]" />
                <span className="truncate text-[15px] font-semibold text-slate-800">best business near me</span>
              </div>
              <div className="relative mt-4 rounded-2xl border-2 border-[#F97316] bg-white px-4 py-3.5 shadow-lg shadow-orange-500/20">
                <span className="absolute -right-2 -top-3 flex items-center gap-1 rounded-full bg-[#F97316] px-2.5 py-1 text-xs font-black text-white shadow-lg">
                  <BadgeCheck size={13} /> #1 · You
                </span>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-lg font-extrabold text-slate-950">Your Business</p>
                  <span className="flex gap-0.5" aria-hidden="true">{[0,1,2,3,4].map((i) => <Star key={i} size={13} className="fill-[#F97316] text-[#F97316]" />)}</span>
                </div>
                <p className="mt-1 text-sm text-slate-600">Seen first. Called first.</p>
                <div className="mt-3 flex gap-2">
                  <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F97316] py-2 text-sm font-extrabold text-white"><Phone size={14} /> Call</span>
                  <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0A0F1E] py-2 text-sm font-extrabold text-white"><MessageCircle size={14} /> WhatsApp</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={p.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                  className="mt-5 rounded-2xl bg-orange-50 p-4 ring-1 ring-orange-100">
                  <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C]">Your ready message</p>
                  <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-slate-700">{p.msg}</p>
                </motion.div>
              </AnimatePresence>

              <a href={whatsapp} target="_blank" rel="noreferrer"
                className="mt-5 flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#F97316] px-7 text-base font-extrabold text-white shadow-xl shadow-orange-500/30 transition-transform hover:-translate-y-0.5">
                <MessageCircle size={20} /> Send this on WhatsApp
              </a>
              <p className="mt-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">Demo preview</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

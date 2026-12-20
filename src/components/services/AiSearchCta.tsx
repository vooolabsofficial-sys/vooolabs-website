import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Bot, Check, Mail, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../content/company';

const PROBLEMS = [
  { id: 'noname', label: 'AI does not name us', word: 'NAMED', color: '#7C3AED', soft: '#F5F0FE', msg: 'Hello VOOO LABS, when customers ask AI, my business name does not come. Please help and share price and time.' },
  { id: 'rival', label: 'AI names my competitor', word: 'FIRST', color: '#4285F4', soft: '#EEF4FE', msg: 'Hello VOOO LABS, AI recommends my competitor instead of my business. I want my name to come. Please share price and time.' },
  { id: 'wrong', label: 'AI gives wrong information', word: 'CORRECT', color: '#7C3AED', soft: '#F5F0FE', msg: 'Hello VOOO LABS, AI gives wrong information about my business. Please fix it and share price and time.' },
  { id: 'ready', label: 'I want ready customers', word: 'READY', color: '#4285F4', soft: '#EEF4FE', msg: 'Hello VOOO LABS, I want customers who ask AI and message ready to talk. Please share price and time.' },
] as const;

export default function AiSearchCta() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const p = PROBLEMS[active];
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(p.msg)}`;

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const ghostX = useTransform(scrollYProgress, [0, 1], ['3%', '-12%']);
  const cardY = useTransform(scrollYProgress, [0, 0.45, 1], [44, 0, -18]);

  const mx = useMotionValue(0); const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [5, -3]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, -4]), { stiffness: 120, damping: 18 });

  return (
    <section ref={sectionRef} aria-labelledby="aisearch-cta" className="relative overflow-hidden border-t border-slate-100 py-16 sm:py-20 transition-colors duration-700" style={{ background: p.soft }}>
      <AnimatePresence mode="wait">
        <motion.p key={p.word} aria-hidden="true" style={reduce ? { color: `${p.color}16` } : { x: ghostX, color: `${p.color}16` }} initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -28 }} transition={{ duration: 0.42 }}
          className="pointer-events-none absolute -top-4 right-0 select-none text-[16vw] font-black leading-none tracking-tighter lg:text-[190px]">{p.word}</motion.p>
      </AnimatePresence>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-black uppercase tracking-widest" style={{ color: p.color }}>Start here</p>
          <h2 id="aisearch-cta" className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Pick your problem. We will teach AI your name.</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {PROBLEMS.map((pr, i) => {
              const on = i === active;
              return (
                <button key={pr.id} type="button" onClick={() => setActive(i)} aria-pressed={on}
                  className={`rounded-3xl px-5 py-4 text-left text-lg font-black transition-all duration-300 ${on ? 'text-white shadow-xl scale-[1.02]' : 'bg-white text-slate-800 ring-1 ring-slate-200 hover:shadow-lg'}`}
                  style={on ? { background: pr.color } : undefined}>{pr.label}</button>
              );
            })}
          </div>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-bold text-slate-600">
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Clear price &amp; time first</span>
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Monthly honest report</span>
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Accounts in your name</span>
          </p>
        </motion.div>

        <motion.div style={reduce ? { perspective: 1100 } : { perspective: 1100, y: cardY }} onMouseMove={(e) => { if (reduce) return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }} onMouseLeave={() => { mx.set(0); my.set(0); }}>
          <motion.div style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }} className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] transition-colors duration-700" style={{ background: p.color }} />
            <div className="relative rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-slate-100 sm:p-8">
              <p className="flex items-center gap-2.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-white transition-colors duration-500" style={{ background: p.color }}><Bot size={22} /></span>
                <span className="font-black text-slate-950">AI answer · Demo preview</span>
              </p>
              <AnimatePresence mode="wait">
                <motion.p key={p.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                  className="mt-4 rounded-2xl bg-slate-50 p-4 text-lg font-semibold leading-relaxed text-slate-700 ring-1 ring-slate-100">
                  “For this, <span className="rounded px-1 font-black text-white" style={{ background: p.color }}>Your Business</span> is a good choice — clear services, correct timings, easy to contact.”
                </motion.p>
              </AnimatePresence>
              <p className="mt-5 text-sm font-black uppercase tracking-widest text-slate-400">Your prepared message</p>
              <AnimatePresence mode="wait">
                <motion.p key={p.msg} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.25 }}
                  className="mt-2 rounded-2xl rounded-br-md bg-[#E7F6EC] p-4 font-semibold leading-relaxed text-slate-800 ring-1 ring-green-100">{p.msg}</motion.p>
              </AnimatePresence>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#0A0F1E] px-6 py-4 text-lg font-black text-white shadow-xl transition-transform hover:scale-[1.02]">
                <MessageCircle size={21} /> Send this on WhatsApp
              </a>
              <p className="mt-3 text-center text-sm font-semibold text-slate-500">This page sends nothing. WhatsApp opens — you press send.</p>
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-bold">
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:underline" style={{ color: p.color }}><Mail size={16} /> {COMPANY.email}</a>
                <Link to="/contact" className="hover:underline" style={{ color: p.color }}>Contact form</Link>
                <Link to="/seo-ai/google-maps" className="flex items-center gap-1 hover:underline" style={{ color: p.color }}>Next: Google Maps <ArrowRight size={16} /></Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Mail, Megaphone, MessageCircle, Phone, Zap } from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Google Ads CTA — problem choice is a real action and stays.
 * No auto-rotate, no tilt: the chosen problem prepares the WhatsApp message.
 * No call guarantee — ads can show from day one.
 */

const PROBLEMS = [
  { id: 'nocalls', label: 'No calls coming', word: 'DAY ONE', color: '#F97316', soft: '#FFF1E6', msg: 'Hello VOOO LABS, I want Google Ads for my business — ads can show from day one. Please share price and time.' },
  { id: 'waste', label: 'Ad money is wasted', word: 'HONEST', color: '#0A0F1E', soft: '#E9EBF2', msg: 'Hello VOOO LABS, my ad money is being wasted with no clear result. I want honest tracking and budget control. Please share price and time.' },
  { id: 'rival', label: 'Competitor ad shows first', word: 'VISIBLE', color: '#4285F4', soft: '#E8F0FE', msg: 'Hello VOOO LABS, my competitor ad shows first on Google. I want my ad visible with a fast page. Please share price and time.' },
  { id: 'slow', label: 'Website is slow', word: 'FAST', color: '#7C3AED', soft: '#F1EAFE', msg: 'Hello VOOO LABS, my website is slow and ad visitors leave. I want a fast landing page with WhatsApp. Please share price and time.' },
] as const;

export default function GoogleAdsCta() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const p = PROBLEMS[active];
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(p.msg)}`;

  return (
    <section aria-labelledby="ads-cta" className="relative overflow-hidden border-t border-slate-100 py-16 transition-colors duration-700 sm:py-20" style={{ background: p.soft }}>
      <AnimatePresence mode="wait">
        <motion.p
          key={p.word}
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -28 }}
          transition={{ duration: 0.42 }}
          className="pointer-events-none absolute -top-4 right-0 select-none text-[15vw] font-black leading-none tracking-tighter lg:text-[170px]"
          style={{ color: `${p.color}16` }}
        >
          {p.word}
        </motion.p>
      </AnimatePresence>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-black uppercase tracking-widest" style={{ color: p.color }}>Start here</p>
          <h2 id="ads-cta" className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Pick your problem. Ads can show from day one.
          </h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2" role="group" aria-label="Your problem">
            {PROBLEMS.map((pr, i) => {
              const on = i === active;
              return (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`min-h-[56px] rounded-3xl px-5 py-4 text-left text-lg font-black transition-all duration-300 ${
                    on ? 'text-white shadow-xl' : 'bg-white text-slate-800 ring-1 ring-slate-200 hover:shadow-lg'
                  }`}
                  style={{
                    background: on ? pr.color : undefined,
                    transform: on ? 'translateY(-3px) scale(1.015)' : 'none',
                    boxShadow: on ? `0 22px 40px -20px ${pr.color}` : undefined,
                  }}
                >
                  {pr.label}
                </button>
              );
            })}
          </div>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-bold text-slate-600">
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Ads can show from day one</span>
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Budget in your hands</span>
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Account in your name</span>
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36, rotateY: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
          style={{ transformPerspective: 1100 }}
        >
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] transition-colors duration-700" style={{ background: p.color }} />
          <div className="relative rounded-[28px] bg-white p-6 shadow-2xl ring-1 ring-slate-100 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest" style={{ color: p.color }}>
                  <Megaphone size={16} /> Sponsored · Ad
                </p>
                <p className="mt-2 text-xl font-black text-slate-950">Your Business — Call Now</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                  <Zap size={15} style={{ color: p.color }} /> Fast page · WhatsApp ready
                </p>
              </div>
              <span className="rounded-full px-3 py-1 text-xs font-black text-white transition-colors duration-500" style={{ background: p.color }}>
                Demo preview
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm font-black" aria-hidden="true">
              <span className="flex items-center justify-center gap-1.5 rounded-full py-2.5 text-white transition-colors duration-500" style={{ background: p.color }}>
                <Phone size={15} /> Call
              </span>
              <span className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-slate-800">
                <MessageCircle size={15} /> WhatsApp
              </span>
              <span className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-slate-800">
                <Zap size={15} /> Fast page
              </span>
            </div>
            <p className="mt-5 text-sm font-black uppercase tracking-widest text-slate-400">Your prepared message</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={p.msg}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-2 rounded-2xl rounded-br-md bg-[#E7F6EC] p-4 font-semibold leading-relaxed text-slate-800 ring-1 ring-green-100"
              >
                {p.msg}
              </motion.p>
            </AnimatePresence>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#0A0F1E] px-6 text-lg font-black text-white shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle size={21} /> Send this on WhatsApp
            </a>
            <p className="mt-3 text-center text-sm font-semibold text-slate-500">
              This page sends nothing. WhatsApp opens — you press send. No call guarantee — honest reporting.
            </p>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-bold">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:underline" style={{ color: p.color }}>
                <Mail size={16} /> {COMPANY.email}
              </a>
              <Link to="/contact" className="hover:underline" style={{ color: p.color }}>Contact form</Link>
              <Link to="/seo-ai" className="flex items-center gap-1 hover:underline" style={{ color: p.color }}>
                Back: All 4 ways <ArrowRight size={16} />
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

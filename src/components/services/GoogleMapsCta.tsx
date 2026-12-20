import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Mail, MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Google Maps CTA — problem choice is a real action and stays.
 * No auto-rotate, no tilt: the chosen problem prepares the WhatsApp message.
 */

const PROBLEMS = [
  { id: 'notfound', label: 'Not found on Maps', word: 'FOUND', color: '#5B5BD6', soft: '#ECECFA', msg: 'Hello VOOO LABS, my business is not found on Google Maps. Please set it up and share price and time.' },
  { id: 'rival', label: 'Competitor shows first', word: 'NEARBY', color: '#4285F4', soft: '#E8F0FE', msg: 'Hello VOOO LABS, my competitor shows first on Google Maps. I want nearby customers to find me easily. Please share price and time.' },
  { id: 'reviews', label: 'Very few reviews', word: 'TRUST', color: '#7C3AED', soft: '#F1EAFE', msg: 'Hello VOOO LABS, my Google profile has very few reviews. I want a genuine review system. Please share price and time.' },
  { id: 'noshop', label: 'I have no shop', word: 'AREA', color: '#F97316', soft: '#FFF1E6', msg: 'Hello VOOO LABS, I have no shop — I go to customers. I want a Google Maps profile with my address hidden. Please share price and time.' },
] as const;

export default function GoogleMapsCta() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const p = PROBLEMS[active];
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(p.msg)}`;

  return (
    <section aria-labelledby="maps-cta" className="relative overflow-hidden border-t border-slate-100 py-16 transition-colors duration-700 sm:py-20" style={{ background: p.soft }}>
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
          <h2 id="maps-cta" className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Pick your problem. We will put you on the map.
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
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Profile in your name</span>
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Only genuine reviews</span>
            <span className="flex items-center gap-1.5"><Check size={17} style={{ color: p.color }} strokeWidth={3.2} /> Address can stay hidden</span>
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
                <p className="text-xl font-black text-slate-950">Your Business</p>
                <p className="mt-1 flex items-center gap-1 text-sm font-bold text-slate-500">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} size={15} className="fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1">Genuine reviews</span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                  <MapPin size={15} style={{ color: p.color }} />
                  {p.id === 'noshop' ? 'Serves your area · Address hidden' : 'Near you · Open now'}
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
                <Navigation size={15} /> Directions
              </span>
              <span className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-slate-800">
                <MessageCircle size={15} /> WhatsApp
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
              This page sends nothing. WhatsApp opens — you press send.
            </p>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-bold">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:underline" style={{ color: p.color }}>
                <Mail size={16} /> {COMPANY.email}
              </a>
              <Link to="/contact" className="hover:underline" style={{ color: p.color }}>Contact form</Link>
              <Link to="/seo-ai/google-ads" className="flex items-center gap-1 hover:underline" style={{ color: p.color }}>
                Next: Google Ads <ArrowRight size={16} />
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

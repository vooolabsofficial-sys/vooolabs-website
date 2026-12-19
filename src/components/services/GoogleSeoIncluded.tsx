import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import {
  BadgeCheck, Check, FileBarChart2, FileStack, Gauge, MapPin, Navigation,
  Phone, Search, SearchCheck, ShieldCheck, Smartphone, TrendingUp,
} from 'lucide-react';

const ITEMS = [
  {
    id: 'fast', icon: Gauge, color: '#F97316', soft: '#FFF1E4',
    title: 'Fast page on every phone',
    line: 'Your page opens quickly, even on slow mobile internet.',
    benefit: 'Customers stay. Google notices.',
    ticks: ['Light pages, no heavy junk', 'Photos sized properly', 'Works on budget phones'],
  },
  {
    id: 'pages', icon: FileStack, color: '#4285F4', soft: '#E8F0FE',
    title: 'One page for each service',
    line: 'Every service gets its own clear page — not everything crammed on the homepage.',
    benefit: 'Google matches the exact search.',
    ticks: ['Each service, its own page', 'Clear heading and price clues', 'One-tap Call & WhatsApp'],
  },
  {
    id: 'info', icon: BadgeCheck, color: '#7C3AED', soft: '#F1EAFE',
    title: 'Correct information everywhere',
    line: 'Name, phone, services and timings match on your website, Google and Maps.',
    benefit: 'Google trusts you. Customers trust you.',
    ticks: ['Same name & number everywhere', 'Services listed clearly', 'Timings always correct'],
  },
  {
    id: 'console', icon: SearchCheck, color: '#5B5BD6', soft: '#ECECFC',
    title: 'Search Console connected',
    line: 'We connect Google’s own tool and submit your pages, so Google finds them properly.',
    benefit: 'Your pages get into Google’s list.',
    ticks: ['Account in your name', 'Sitemap submitted', 'Errors watched every month'],
  },
  {
    id: 'maps', icon: MapPin, color: '#F97316', soft: '#FFF1E4',
    title: 'Google Maps connected',
    line: 'Your Maps profile links to your website, with photos, services and directions.',
    benefit: 'Nearby customers reach your door.',
    ticks: ['Pin, photos & services', 'Call & Directions buttons', 'Reviews answered properly'],
  },
  {
    id: 'report', icon: FileBarChart2, color: '#4285F4', soft: '#E8F0FE',
    title: 'Monthly honest report',
    line: 'One simple report: where you show, how many calls came, what we do next.',
    benefit: 'You see real movement, no confusion.',
    ticks: ['Position on Google', 'Calls & enquiries counted', 'Next month plan in simple words'],
  },
] as const;

function Scene({ id, color }: { id: string; color: string }) {
  const pop = (d: number) => ({
    initial: { opacity: 0, y: 14, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay: d, type: 'spring' as const, stiffness: 300, damping: 22 },
  });
  if (id === 'fast') return (
    <div className="space-y-4">
      <motion.div {...pop(0.05)} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100">
        <Smartphone size={26} style={{ color }} />
        <div className="flex-1"><p className="font-extrabold text-slate-950">Your page opens</p><p className="text-sm text-slate-500">Before the customer gets bored</p></div>
        <span className="rounded-full px-3 py-1 text-sm font-black text-white" style={{ background: color }}>Fast</span>
      </motion.div>
      {[92, 78, 64].map((w, i) => (
        <motion.div key={w} {...pop(0.15 + i * 0.12)}>
          <div className="mb-1 flex justify-between text-sm font-bold text-slate-600"><span>{['Page speed', 'Mobile ready', 'Photos light'][i]}</span><Check size={16} style={{ color }} strokeWidth={3.2} /></div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: 0.3 + i * 0.15, duration: 0.7 }} className="h-full rounded-full" style={{ background: color }} /></div>
        </motion.div>
      ))}
      <motion.p {...pop(0.55)} className="rounded-2xl bg-[#0A0F1E] px-4 py-3 text-center font-extrabold text-white">Customer stays → calls you</motion.p>
    </div>
  );
  if (id === 'pages') return (
    <div className="relative h-[300px]">
      {['TV Repair', 'Fridge Repair', 'AC Service'].map((s, i) => (
        <motion.div key={s} initial={{ opacity: 0, y: 30, rotate: 0 }} animate={{ opacity: 1, y: i * 62, x: i * 26, rotate: (i - 1) * 3 }} transition={{ delay: 0.1 + i * 0.16, type: 'spring', stiffness: 220, damping: 22 }}
          className="absolute left-2 right-10 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100">
          <p className="text-xs font-bold text-slate-400">yourbusiness.in/{s.toLowerCase().replace(' ', '-')}</p>
          <p className="mt-1 text-lg font-black text-slate-950">{s} near you</p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-extrabold text-white" style={{ background: color }}><Phone size={13} /> Call now</span>
        </motion.div>
      ))}
      <motion.span {...pop(0.65)} className="absolute bottom-0 right-0 rounded-full bg-[#0A0F1E] px-4 py-2 font-extrabold text-white shadow-xl">3 services · 3 pages · 3 chances</motion.span>
    </div>
  );
  if (id === 'info') return (
    <div className="space-y-3">
      {[['Business name', 'Same everywhere'], ['Phone number', 'One correct number'], ['Services', 'Listed clearly'], ['Timings', 'Open / closed correct']].map(([a, b], i) => (
        <motion.div key={a} {...pop(0.08 + i * 0.13)} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100">
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ background: color }}><Check size={18} strokeWidth={3.2} /></span>
          <div><p className="font-extrabold text-slate-950">{a}</p><p className="text-sm text-slate-500">{b}</p></div>
          <span className="ml-auto flex gap-1" aria-hidden="true">{['#4285F4', '#7C3AED', '#F97316'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}</span>
        </motion.div>
      ))}
      <motion.p {...pop(0.65)} className="flex items-center justify-center gap-2 rounded-2xl bg-[#0A0F1E] px-4 py-3 font-extrabold text-white"><ShieldCheck size={18} /> Website · Google · Maps — all matching</motion.p>
    </div>
  );
  if (id === 'console') return (
    <div className="space-y-4">
      <motion.div {...pop(0.05)} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100">
        <Search size={24} style={{ color }} /><div><p className="font-extrabold text-slate-950">Google Search Console</p><p className="text-sm text-slate-500">Account in your name</p></div>
        <span className="ml-auto rounded-full px-3 py-1 text-sm font-black text-white" style={{ background: color }}>Connected</span>
      </motion.div>
      <div className="flex h-32 items-end gap-2.5 rounded-2xl bg-white p-4 ring-1 ring-slate-100" aria-hidden="true">
        {[22, 34, 30, 48, 62, 78, 96].map((h, i) => (
          <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.2 + i * 0.1, duration: 0.55 }} className="flex-1 rounded-t-lg" style={{ background: i === 6 ? color : `${color}55` }} />
        ))}
      </div>
      <motion.div {...pop(0.7)} className="flex items-center gap-2 rounded-2xl bg-[#0A0F1E] px-4 py-3 font-extrabold text-white"><TrendingUp size={18} /> Pages in Google’s list — growing</motion.div>
    </div>
  );
  if (id === 'maps') return (
    <div className="space-y-4">
      <div className="relative h-44 overflow-hidden rounded-2xl bg-[#FFF1E4] ring-1 ring-orange-100" aria-hidden="true">
        <svg viewBox="0 0 400 176" className="h-full w-full">
          <path d="M0 130 H400 M70 0 V176 M190 0 V176 M310 0 V176 M0 55 H400" stroke="#fff" strokeWidth="16" />
          <motion.path d="M40 145 C 120 145, 150 70, 255 62" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay: 0.2 }} />
        </svg>
        <motion.span initial={{ y: -46, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.75, type: 'spring', stiffness: 260, damping: 14 }} className="absolute left-[58%] top-4 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl" style={{ background: color }}>
          <MapPin size={24} />
        </motion.span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-extrabold text-slate-800 shadow">Customer</span>
        <span className="absolute right-3 top-3 rounded-full bg-[#0A0F1E] px-3 py-1 text-sm font-extrabold text-white shadow">Your business</span>
      </div>
      <motion.div {...pop(0.55)} className="grid grid-cols-3 gap-2 text-center font-extrabold">
        <span className="rounded-full py-2.5 text-white" style={{ background: color }}>Call</span>
        <span className="rounded-full bg-[#0A0F1E] py-2.5 text-white">WhatsApp</span>
        <span className="inline-flex items-center justify-center gap-1 rounded-full bg-orange-50 py-2.5 text-[#EA580C] ring-1 ring-orange-200"><Navigation size={15} /> Route</span>
      </motion.div>
    </div>
  );
  return (
    <div className="space-y-3">
      <motion.div {...pop(0.05)} className="rounded-2xl bg-white p-4 ring-1 ring-slate-100">
        <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color }}>This month</p>
        <p className="mt-1 text-xl font-black text-slate-950">You moved up on Google</p>
        <div className="mt-3 space-y-2.5">
          {[['Google position', 82], ['Calls from search', 66], ['Maps views', 74]].map(([a, w], i) => (
            <div key={a as string}><div className="mb-1 flex justify-between text-sm font-bold text-slate-600"><span>{a}</span><TrendingUp size={15} style={{ color }} /></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: 0.25 + i * 0.15, duration: 0.65 }} className="h-full rounded-full" style={{ background: color }} /></div></div>
          ))}
        </div>
      </motion.div>
      <motion.p {...pop(0.6)} className="rounded-2xl bg-[#0A0F1E] px-4 py-3 text-center font-extrabold text-white">Next month: 2 new service pages</motion.p>
    </div>
  );
}

export default function GoogleSeoIncluded() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const item = ITEMS[active];

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => { if (!paused.current) setActive((a) => (a + 1) % ITEMS.length); }, 4200);
    return () => clearInterval(t);
  }, [reduce]);

  const mx = useMotionValue(0); const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [6, -3]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, -3]), { stiffness: 120, damping: 18 });

  return (
    <section aria-labelledby="gseo-included" className="relative overflow-hidden bg-white py-16 sm:py-20"
      onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      <p aria-hidden="true" className="pointer-events-none absolute -top-4 left-0 select-none text-[16vw] font-black leading-none tracking-tighter text-orange-500/[0.06] lg:text-[190px]">INCLUDED</p>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C]">What you get · Everything included</p>
        <h2 id="gseo-included" className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Six things that push you up on Google.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Tap each one — see what we do, and the benefit you get from it.</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {ITEMS.map((it, i) => {
              const Icon = it.icon; const on = i === active;
              return (
                <button key={it.id} type="button" onClick={() => setActive(i)} aria-pressed={on}
                  className={`min-h-[64px] rounded-3xl p-4 text-left transition-all duration-300 ${on ? 'bg-[#0A0F1E] text-white shadow-2xl' : 'bg-orange-50/60 text-slate-800 ring-1 ring-orange-100 hover:bg-orange-50'}`}>
                  <span className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: it.color }}><Icon size={21} /></span>
                    <span className="text-base font-extrabold leading-snug">{it.title}</span>
                    <span className={`ml-auto text-sm font-black ${on ? 'text-orange-400' : 'text-slate-300'}`}>0{i + 1}</span>
                  </span>
                  {on && <span className="mt-2 block text-sm font-semibold text-orange-300">{it.benefit}</span>}
                </button>
              );
            })}
          </div>

          <div style={{ perspective: 1200 }}
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
            onMouseLeave={() => { mx.set(0); my.set(0); }}>
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rotate-2 rounded-[28px] transition-colors duration-700" style={{ background: `${item.color}33` }} />
              <motion.div style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
                className="relative rounded-[28px] bg-white p-6 shadow-2xl ring-1 ring-slate-100 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div key={item.id} initial={reduce ? false : { opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -36 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-black tracking-tight text-slate-950">{item.title}</h3>
                      <span className="rounded-full px-3 py-1 text-sm font-extrabold" style={{ background: item.soft, color: item.color }}>{item.benefit}</span>
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">{item.line}</p>
                    <div className="mt-5 min-h-[300px] rounded-3xl p-4 sm:p-5" style={{ background: item.soft }}>
                      <Scene id={item.id} color={item.color} />
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.ticks.map((t) => (
                        <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-700 ring-1 ring-slate-100">
                          <Check size={14} strokeWidth={3.2} style={{ color: item.color }} /> {t}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
                <p className="mt-4 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">Demo preview</p>
              </motion.div>
            </div>
            <div className="mt-5 flex justify-center gap-2">
              {ITEMS.map((it, i) => (
                <button key={it.id} type="button" aria-label={`Show ${it.title}`} onClick={() => setActive(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-9' : 'w-2.5 bg-slate-200'}`} style={i === active ? { background: item.color } : undefined} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { BadgeCheck, Camera, Check, FileBarChart2, LayoutGrid, MapPin, MessageCircle, Navigation, Newspaper, Star } from 'lucide-react';

const ITEMS = [
  { id: 'profile', icon: BadgeCheck, color: '#5B5BD6', soft: '#ECECFA', word: 'PROFILE', title: 'Complete profile setup', line: 'Name, phone, timings, website and description — filled properly, verified with Google.', benefit: 'Customers trust a complete profile.', rows: [['Business name & phone', 'Correct everywhere'], ['Timings', 'Right for every day'], ['Verified with Google', 'Profile fully yours']] },
  { id: 'category', icon: LayoutGrid, color: '#4285F4', soft: '#E8F0FE', word: 'SERVICES', title: 'Right category & services', line: 'The correct main category and every service listed, so you show for the right searches.', benefit: 'You appear when they search your work.', rows: [['Main category', 'Exactly your business'], ['All services listed', 'Nothing important missed'], ['Search words matched', '“Near me” finds you']] },
  { id: 'photos', icon: Camera, color: '#F97316', soft: '#FFF1E6', word: 'PHOTOS', title: 'Real photos that sell', line: 'Shop, work and team photos added properly — customers see before they call.', benefit: 'More calls, less doubt.', rows: [['Shop & work photos', 'Real, not stock'], ['Cover photo', 'Best first look'], ['Regular new photos', 'Profile stays alive']] },
  { id: 'reviews', icon: Star, color: '#7C3AED', soft: '#F1EAFE', title: 'Genuine review system', word: 'REVIEWS', line: 'A simple one-tap WhatsApp link after service, so happy customers easily leave real reviews.', benefit: 'Trust grows, customers choose you.', rows: [['One-tap review link', 'Sent on WhatsApp'], ['Only genuine reviews', 'No fake ratings, ever'], ['Every review answered', 'Polite, quick replies']] },
  { id: 'posts', icon: Newspaper, color: '#5B5BD6', soft: '#ECECFA', word: 'POSTS', title: 'Regular Google posts', line: 'Offers, new work and updates posted on your profile, so it never looks closed or old.', benefit: 'Customers see an active business.', rows: [['Offer posts', 'Seen right on Maps'], ['New work updates', 'Fresh proof of work'], ['Festival greetings', 'Business feels alive']] },
  { id: 'area', icon: Navigation, color: '#F97316', soft: '#FFF1E6', word: 'AREA', title: 'Service area set right', line: 'Shop or no shop — areas you serve are set correctly. No shop? Your home address stays hidden.', benefit: 'Right customers, full privacy.', rows: [['Areas you serve', 'Set town by town'], ['Address hidden option', 'For service businesses'], ['Directions or booking', 'As your work needs']] },
  { id: 'report', icon: FileBarChart2, color: '#4285F4', soft: '#E8F0FE', word: 'REPORT', title: 'Monthly honest report', line: 'Calls, direction requests and profile views — shown in simple words every month.', benefit: 'You see real customers coming.', rows: [['Calls from Maps', 'Counted clearly'], ['Direction requests', 'People coming to you'], ['Next month plan', 'Simple, clear steps']] },
] as const;

export default function GoogleMapsIncluded() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = ITEMS[active];
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (reduce || paused) return;
    timer.current = window.setTimeout(() => setActive((a) => (a + 1) % ITEMS.length), 4200);
    return () => window.clearTimeout(timer.current);
  }, [active, paused, reduce]);

  const mx = useMotionValue(0); const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [5, -3]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, -4]), { stiffness: 120, damping: 18 });

  return (
    <section aria-labelledby="maps-included" className="relative overflow-hidden py-16 sm:py-20 transition-colors duration-700" style={{ background: item.soft }}>
      <AnimatePresence mode="wait">
        <motion.p key={item.word} aria-hidden="true" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
          className="pointer-events-none absolute -top-3 right-0 select-none text-[15vw] font-black leading-none tracking-tighter lg:text-[170px]" style={{ color: `${item.color}14` }}>{item.word}</motion.p>
      </AnimatePresence>
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-sm font-black uppercase tracking-widest" style={{ color: item.color }}>What you get · Demo preview</p>
        <h2 id="maps-included" className="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Seven things that bring nearby customers.</h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">Tap each one — see what we do, and the benefit you get.</p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="grid gap-3 sm:grid-cols-2">
            {ITEMS.map((it, i) => {
              const Icon = it.icon; const on = i === active;
              return (
                <button key={it.id} type="button" onClick={() => setActive(i)} aria-pressed={on}
                  className={`rounded-3xl p-4 text-left ring-1 transition-all duration-300 ${on ? 'bg-white shadow-xl ring-transparent scale-[1.02]' : 'bg-white/60 ring-slate-200/70 hover:bg-white'} ${i === ITEMS.length - 1 ? 'sm:col-span-2' : ''}`}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl text-white" style={{ background: it.color }}><Icon size={20} /></span>
                  <span className="mt-3 block text-lg font-black leading-snug text-slate-950">{it.title}</span>
                  <span className="mt-1 block text-sm font-semibold" style={{ color: it.color }}>{it.benefit}</span>
                </button>
              );
            })}
          </div>

          <div style={{ perspective: 1100 }} onMouseMove={(e) => { if (reduce) return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }} onMouseLeave={() => { mx.set(0); my.set(0); }}>
            <motion.div style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }} className="relative">
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] transition-colors duration-700" style={{ background: item.color }} />
              <div className="relative rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-slate-100 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div key={item.id} initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -14 }} transition={{ duration: 0.35 }}>
                    <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest" style={{ color: item.color }}><MapPin size={17} /> {item.title}</p>
                    <p className="mt-3 text-lg font-semibold leading-relaxed text-slate-700">{item.line}</p>
                    <div className="mt-5 space-y-3">
                      {item.rows.map(([a, b], i) => (
                        <motion.div key={a} initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.14, type: 'spring', stiffness: 280, damping: 22 }}
                          className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white" style={{ background: item.color }}><Check size={18} strokeWidth={3.2} /></span>
                          <div><p className="font-extrabold text-slate-950">{a}</p><p className="text-sm text-slate-500">{b}</p></div>
                        </motion.div>
                      ))}
                    </div>
                    <motion.p initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, type: 'spring', stiffness: 300, damping: 20 }}
                      className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-[#0A0F1E] px-4 py-3 text-center font-extrabold text-white">
                      <MessageCircle size={18} /> Benefit: {item.benefit}
                    </motion.p>
                    <p className="mt-3 text-sm font-semibold text-slate-400">Demo preview — your business details will show here.</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
            <div className="mt-6 flex justify-center gap-2">
              {ITEMS.map((it, i) => (
                <button key={it.id} type="button" aria-label={`Show ${it.title}`} onClick={() => setActive(i)} className="h-2.5 rounded-full transition-all duration-300" style={{ width: i === active ? 30 : 10, background: i === active ? item.color : '#CBD5E1' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Check, FileBarChart2, MapPin, Megaphone, MessageCircle, Search, ShieldCheck, Zap } from 'lucide-react';

const ITEMS = [
  { id: 'keywords', icon: Search, color: '#F97316', soft: '#FFF1E6', word: 'KEYWORDS', title: 'Right keywords only', line: 'Ads show only for searches from ready buyers. Wrong searches are blocked with a negative list.', benefit: 'Budget goes to real buyers.', rows: [['Buyer searches chosen', 'Exact work, exact area'], ['Wrong searches blocked', 'No waste clicks'], ['Checked every week', 'List keeps improving']] },
  { id: 'copy', icon: Megaphone, color: '#0A0F1E', soft: '#E9EBF2', word: 'AD COPY', title: 'Ad copy that gets the tap', line: 'Clear headline, price hint and call button in the ad itself — customers know before they tap.', benefit: 'More taps from ready customers.', rows: [['Clear headline', 'Your work in one line'], ['Call button in ad', 'One tap to talk'], ['Trust points shown', 'Why choose you']] },
  { id: 'landing', icon: Zap, color: '#4285F4', soft: '#E8F0FE', word: 'FAST PAGE', title: 'Fast landing page', line: 'The ad opens a fast page made for that one service — not a slow, cluttered homepage.', benefit: 'Visitors stay and message.', rows: [['Opens in a blink', 'Fast on every phone'], ['One service, one page', 'No confusion'], ['WhatsApp button fixed', 'Always one tap away']] },
  { id: 'area', icon: MapPin, color: '#5B5BD6', soft: '#ECECFA', word: 'AREA', title: 'Right area, right time', line: 'Ads run only in areas you serve, and only when your business is open to take calls.', benefit: 'No calls you cannot serve.', rows: [['Areas you serve only', 'Town by town setting'], ['Open hours only', 'No night-time waste'], ['Weekend plan', 'As your work needs']] },
  { id: 'tracking', icon: MessageCircle, color: '#7C3AED', soft: '#F1EAFE', word: 'TRACKING', title: 'WhatsApp & call tracking', line: 'Every WhatsApp message and call from the ad is counted, so you know what your money brought.', benefit: 'You see real enquiries.', rows: [['WhatsApp taps counted', 'Message tagged from ad'], ['Calls counted', 'No guessing'], ['Best keyword known', 'Budget follows results']] },
  { id: 'guard', icon: ShieldCheck, color: '#F97316', soft: '#FFF1E6', word: 'BUDGET', title: 'Budget guard', line: 'Daily limit set by you. Pause anytime — spend stops fully. No surprise bill, ever.', benefit: 'Spend stays in your hands.', rows: [['Daily limit by you', 'Example ₹500/day'], ['Pause anytime', 'Spend stops fully'], ['No surprise bill', 'Honest, clear spend']] },
  { id: 'report', icon: FileBarChart2, color: '#4285F4', soft: '#E8F0FE', word: 'REPORT', title: 'Monthly honest report', line: 'Spend, calls and WhatsApp enquiries shown in simple words every month — no fake numbers.', benefit: 'You know every rupee\u2019s work.', rows: [['Total spend', 'Shown clearly'], ['Calls & messages', 'Counted from ads'], ['Next month plan', 'Simple, clear steps']] },
] as const;

export default function GoogleAdsIncluded() {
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
    <section aria-labelledby="ads-included" className="relative overflow-hidden py-16 sm:py-20 transition-colors duration-700" style={{ background: item.soft }}>
      <AnimatePresence mode="wait">
        <motion.p key={item.word} aria-hidden="true" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
          className="pointer-events-none absolute -top-3 right-0 select-none text-[15vw] font-black leading-none tracking-tighter lg:text-[170px]" style={{ color: `${item.color}14` }}>{item.word}</motion.p>
      </AnimatePresence>
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-sm font-black uppercase tracking-widest" style={{ color: item.color }}>What you get · Demo preview</p>
        <h2 id="ads-included" className="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Seven things that turn ad money into calls.</h2>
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
                    <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest" style={{ color: item.color }}><Megaphone size={17} /> {item.title}</p>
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

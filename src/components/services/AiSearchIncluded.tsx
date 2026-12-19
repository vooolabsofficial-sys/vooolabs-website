import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { BadgeCheck, Bot, Check, FileBarChart2, FileText, HelpCircle, Link2, MessageCircle, Sparkles, Tags } from 'lucide-react';

const ITEMS = [
  { id: 'facts', tag: 'GEO', icon: Sparkles, color: '#7C3AED', soft: '#F1EAFE', title: 'Clear facts AI can quote', line: 'What you do, where you serve, price clues and timings — written in simple, clear lines.', benefit: 'AI can say your name with confidence.', rows: [['What you do', 'Written clearly'], ['Area you serve', 'Maharashtra, stated plainly'], ['Timings & phone', 'Easy for AI to pick up']] },
  { id: 'qa', tag: 'AEO', icon: HelpCircle, color: '#4285F4', soft: '#E8F0FE', title: 'Question–answer pages', line: 'Real customer questions answered in short, direct lines on your website.', benefit: 'Your answer comes first, doubt clears.', rows: [['“How long does it take?”', 'Answered in one line'], ['“What is the price?”', 'Clear clue, no hiding'], ['“Do you serve my area?”', 'Straight yes, with detail']] },
  { id: 'schema', tag: 'GEO', icon: Tags, color: '#7C3AED', soft: '#F1EAFE', title: 'Name tags for AI (schema)', line: 'Hidden labels on your pages tell AI exactly who you are and what each page means.', benefit: 'AI understands you, not guesses.', rows: [['Business name tag', 'This is who we are'], ['Service tags', 'This is what we do'], ['FAQ tags', 'These are the answers']] },
  { id: 'llms', tag: 'AEO', icon: FileText, color: '#4285F4', soft: '#E8F0FE', title: 'An AI reading file (llms.txt)', line: 'A simple file on your website that AI tools can read quickly and correctly.', benefit: 'AI reads you right, every time.', rows: [['llms.txt file', 'Added to your website'], ['AI bots welcome', 'Reading allowed properly'], ['Key pages listed', 'Nothing important missed']] },
  { id: 'same', tag: 'GEO', icon: BadgeCheck, color: '#7C3AED', soft: '#F1EAFE', title: 'Same information everywhere', line: 'Name, phone and services match on website, Google, Maps and social profiles.', benefit: 'One story — AI trusts it.', rows: [['Website', 'Same name & number'], ['Google & Maps', 'Same details'], ['Instagram & LinkedIn', 'Same story everywhere']] },
  { id: 'report', tag: 'AEO', icon: FileBarChart2, color: '#4285F4', soft: '#E8F0FE', title: 'Monthly honest report', line: 'Where AI names you, what answers show, and what we improve next month.', benefit: 'You see real movement, no confusion.', rows: [['AI mentions checked', 'Real answers, shown to you'], ['Enquiries counted', 'Calls & WhatsApp'], ['Next month plan', 'Simple words, clear steps']] },
] as const;

export default function AiSearchIncluded() {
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
    <section aria-labelledby="aisearch-included" className="relative overflow-hidden py-16 sm:py-20 transition-colors duration-700" style={{ background: item.soft }}>
      <p aria-hidden="true" className="pointer-events-none absolute -top-3 right-0 select-none text-[16vw] font-black leading-none tracking-tighter lg:text-[190px]" style={{ color: `${item.color}14` }}>{item.tag}</p>
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-sm font-black uppercase tracking-widest" style={{ color: item.color }}>What you get · Demo preview</p>
        <h2 id="aisearch-included" className="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">Six things that make AI say your name.</h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600"><span className="font-extrabold text-[#7C3AED]">GEO</span> helps AI recommend you. <span className="font-extrabold text-[#4285F4]">AEO</span> makes your answer the direct answer. Tap each one.</p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {ITEMS.map((it, i) => {
              const Icon = it.icon; const on = i === active;
              return (
                <button key={it.id} type="button" onClick={() => setActive(i)} aria-pressed={on}
                  className={`rounded-3xl p-4 text-left ring-1 transition-all duration-300 ${on ? 'bg-white shadow-xl ring-transparent scale-[1.02]' : 'bg-white/60 ring-slate-200/70 hover:bg-white'}`}>
                  <span className="flex items-center gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl text-white" style={{ background: it.color }}><Icon size={20} /></span>
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-black text-white" style={{ background: it.color }}>{it.tag}</span>
                  </span>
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
                    <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest" style={{ color: item.color }}><Bot size={17} /> {item.tag} · {item.title}</p>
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
                    <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-slate-400"><Link2 size={14} /> Demo preview — your business details will show here.</p>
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

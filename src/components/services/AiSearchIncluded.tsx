import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { BadgeCheck, Bot, Check, FileBarChart2, FileText, HelpCircle, Link2, MessageCircle, Sparkles, Tags } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

const ITEMS = [
  { id: 'facts', tag: 'GEO', icon: Sparkles, color: '#7C3AED', soft: '#F1EAFE', title: 'Clear facts AI can quote', line: 'What you do, where you serve, price clues and timings — written in simple, clear lines.', benefit: 'AI can say your name with confidence.', rows: [['What you do', 'Written clearly'], ['Area you serve', 'Maharashtra, stated plainly'], ['Timings & phone', 'Easy for AI to pick up']] },
  { id: 'qa', tag: 'AEO', icon: HelpCircle, color: '#4285F4', soft: '#E8F0FE', title: 'Question–answer pages', line: 'Real customer questions answered in short, direct lines on your website.', benefit: 'Your answer comes first, doubt clears.', rows: [['“How long does it take?”', 'Answered in one line'], ['“What is the price?”', 'Clear clue, no hiding'], ['“Do you serve my area?”', 'Straight yes, with detail']] },
  { id: 'schema', tag: 'GEO', icon: Tags, color: '#7C3AED', soft: '#F1EAFE', title: 'Name tags for AI (schema)', line: 'Hidden labels on your pages tell AI exactly who you are and what each page means.', benefit: 'AI understands you, not guesses.', rows: [['Business name tag', 'This is who we are'], ['Service tags', 'This is what we do'], ['FAQ tags', 'These are the answers']] },
  { id: 'llms', tag: 'AEO', icon: FileText, color: '#4285F4', soft: '#E8F0FE', title: 'An AI reading file (llms.txt)', line: 'A simple file on your website that AI tools can read quickly and correctly.', benefit: 'AI reads you right, every time.', rows: [['llms.txt file', 'Added to your website'], ['AI bots welcome', 'Reading allowed properly'], ['Key pages listed', 'Nothing important missed']] },
  { id: 'same', tag: 'GEO', icon: BadgeCheck, color: '#7C3AED', soft: '#F1EAFE', title: 'Same information everywhere', line: 'Name, phone and services match on website, Google, Maps and social profiles.', benefit: 'One story — AI trusts it.', rows: [['Website', 'Same name & number'], ['Google & Maps', 'Same details'], ['Instagram & LinkedIn', 'Same story everywhere']] },
  { id: 'report', tag: 'AEO', icon: FileBarChart2, color: '#4285F4', soft: '#E8F0FE', title: 'Monthly honest report', line: 'Where AI names you, what answers show, and what we improve next month.', benefit: 'You see real movement, no confusion.', rows: [['AI mentions checked', 'Real answers, shown to you'], ['Enquiries counted', 'Calls & WhatsApp'], ['Next month plan', 'Simple words, clear steps']] },
] as const;


function RailSegment({
  progress, index, total, color, active,
}: {
  progress: MotionValue<number>; index: number; total: number; color: string; active: boolean;
}) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? color : '#C7C2F5' }}
      />
    </span>
  );
}

/**
 * AI Search Included — sahaa goshti scroll var ek-ek, GEO purple / AEO blue.
 * Tab/auto/dots nahi; pratyek scene la hold plateau.
 */
export default function AiSearchIncluded() {
  const reduce = useReducedMotion() ?? false;
  const total = ITEMS.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahili gosht purna dislyavarach pudhchi yete.
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const item = ITEMS[active];
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);

  return (
    <section
      id="aisearch-included"
      aria-labelledby="aisearch-included-title"
      className="relative text-left transition-colors duration-700"
      style={{ backgroundColor: item.soft }}
    >
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        {ITEMS.map((it) => (
          <div key={it.id}>
            <h3>
              {it.tag} — {it.title}
            </h3>
            <p>
              {it.line} {it.benefit} {it.rows.map(([a, b]) => `${a}: ${b}`).join('. ')}.
            </p>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-14 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: EASING }}
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-500" style={{ color: item.color }}>
            What you get · Demo preview
          </span>
          <h2 id="aisearch-included-title" className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Six things that make AI say your name.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            <span className="font-extrabold text-[#7C3AED]">GEO</span> helps AI recommend you.{' '}
            <span className="font-extrabold text-[#4285F4]">AEO</span> makes your answer the direct
            answer. Keep scrolling — each one opens.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ITEMS.map((it) => {
              const Icon = it.icon;
              return (
                <div key={it.id} className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80" style={{ boxShadow: `inset 5px 0 0 ${it.color}` }}>
                  <span className="mb-4 flex items-center gap-2.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: it.color }} aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-black text-white" style={{ backgroundColor: it.color }}>
                      {it.tag}
                    </span>
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug text-slate-950">{it.title}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700">{it.line}</p>
                  <p className="mt-2 text-[15px] font-extrabold" style={{ color: it.color }}>{it.benefit}</p>
                  <ul className="mt-3.5 space-y-2">
                    {it.rows.map(([a, b]) => (
                      <li key={a} className="flex items-center gap-2 text-[14px] font-bold text-slate-800">
                        <Check size={15} strokeWidth={3.2} style={{ color: it.color }} /> {a} — <span className="font-semibold text-slate-500">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-[13px] font-semibold text-slate-500">Demo preview — your business details will show here.</p>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[400dvh] lg:h-[415dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              style={{ x: ghostX, color: `${item.color}14` }}
              className="pointer-events-none absolute -top-2 right-0 select-none whitespace-nowrap text-[30vw] font-black leading-none tracking-tighter transition-colors duration-700 lg:text-[190px]"
            >
              {item.tag}
            </motion.span>
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[86px] sm:px-6 sm:pb-24 lg:pt-[92px]">
              <div className="mb-3 flex gap-2 sm:mb-5" aria-hidden="true">
                {ITEMS.map((it, i) => (
                  <RailSegment key={it.id} progress={progress} index={i} total={total} color={it.color} active={i === active} />
                ))}
              </div>

              <div className="grid items-center gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                {/* sahaa goshti — fakt dakhavtat, click nahi */}
                <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-2.5" aria-hidden="true">
                  {ITEMS.map((it, i) => {
                    const Icon = it.icon;
                    const on = i === active;
                    const done = i < active;
                    return (
                      <li
                        key={it.id}
                        className="flex items-center gap-2.5 rounded-2xl px-2.5 py-1.5 transition-all duration-500 lg:px-4 lg:py-3"
                        style={{
                          backgroundColor: on ? '#FFFFFF' : done ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.4)',
                          boxShadow: on
                            ? `0 22px 40px -22px ${it.color}, inset 0 0 0 2px ${it.color}`
                            : 'inset 0 0 0 1px rgba(15,23,42,0.08)',
                          transform: on ? 'translateX(4px)' : 'none',
                        }}
                      >
                        <span
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg lg:h-10 lg:w-10 lg:rounded-xl text-white transition-colors duration-500 lg:h-10 lg:w-10"
                          style={{ backgroundColor: on || done ? it.color : '#CBD5E1' }}
                        >
                          {done ? <Check size={17} strokeWidth={3} /> : <Icon size={17} />}
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5">
                            <span
                              className="rounded-full px-2 py-px text-[10px] font-black text-white transition-colors duration-500"
                              style={{ backgroundColor: on || done ? it.color : '#CBD5E1' }}
                            >
                              {it.tag}
                            </span>
                          </span>
                          <span
                            className={`mt-0.5 block text-[12px] font-extrabold leading-tight transition-colors duration-500 lg:text-base lg:leading-snug ${
                              on ? 'text-slate-950' : done ? 'text-slate-700' : 'text-slate-400'
                            }`}
                          >
                            {it.title}
                          </span>
                        </span>
                        <span className="ml-auto shrink-0 text-xs font-black transition-colors duration-500" style={{ color: on ? it.color : '#CBD5E1' }}>
                          0{i + 1}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {/* scene card: navi gosht khalun var yete */}
                <div className="relative" style={{ perspective: 1100 }}>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px] transition-colors duration-700"
                    style={{ backgroundColor: `${item.color}40` }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-1 rounded-[28px] bg-white/70 ring-1 ring-slate-200" />
                  <div className="relative overflow-hidden rounded-[28px] bg-white p-3.5 shadow-[0_35px_65px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:p-6 lg:min-h-[420px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 56, rotateX: 5 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: -44, rotateX: -4 }}
                        transition={{ duration: 0.38, ease: EASING }}
                      >
                        <p className="flex items-center gap-2 text-[13px] font-black uppercase tracking-widest transition-colors duration-500" style={{ color: item.color }}>
                          <Bot size={16} /> {item.tag} · {active + 1} of {total}
                        </p>
                        <h3 className="mt-2 text-lg font-black tracking-tight text-slate-950 sm:text-2xl">{item.title}</h3>
                        <p className="mt-1.5 text-[14px] leading-snug text-slate-600 sm:text-base sm:leading-relaxed">{item.line}</p>
                        <div className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5" aria-hidden="true">
                          {item.rows.map(([a, b], i) => (
                            <motion.div
                              key={a}
                              initial={{ opacity: 0, x: -18 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.14 + i * 0.13, duration: 0.35, ease: EASING }}
                              className="flex items-center gap-3 rounded-2xl bg-slate-50 p-2.5 ring-1 ring-slate-100 sm:p-3.5"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-500" style={{ backgroundColor: item.color }}>
                                <Check size={16} strokeWidth={3.2} />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-[14px] font-extrabold text-slate-950 sm:text-[15px]">{a}</span>
                                <span className="block truncate text-[13px] text-slate-500">{b}</span>
                              </span>
                            </motion.div>
                          ))}
                        </div>
                        <motion.p
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5, duration: 0.35, ease: EASING }}
                          className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#0A0F1E] px-4 py-2.5 text-center text-[14px] font-extrabold text-white sm:mt-4 sm:text-[15px]"
                        >
                          <MessageCircle size={17} /> Benefit: {item.benefit}
                        </motion.p>
                      </motion.div>
                    </AnimatePresence>
                    <p className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Link2 size={12} /> Keep scrolling
                      </span>
                      <span>Demo preview</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

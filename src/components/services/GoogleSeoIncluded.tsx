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
import {
  BadgeCheck, Check, FileBarChart2, FileStack, Gauge, MapPin, Navigation,
  Phone, Search, SearchCheck, ShieldCheck, Smartphone, TrendingUp,
} from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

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
      <motion.div {...pop(0.05)} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-100 sm:p-4">
        <Smartphone size={26} style={{ color }} />
        <div className="flex-1"><p className="font-extrabold text-slate-950">Your page opens</p><p className="text-sm text-slate-500">Before the customer gets bored</p></div>
        <span className="rounded-full px-3 py-1 text-sm font-black text-white" style={{ background: color }}>Fast</span>
      </motion.div>
      {[92, 78, 64].map((w, i) => (
        <motion.div key={w} {...pop(0.15 + i * 0.12)}>
          <div className="mb-1 flex justify-between text-sm font-bold text-slate-600"><span>{['Page speed', 'Mobile ready', 'Photos light'][i]}</span><Check size={16} style={{ color }} strokeWidth={3.2} /></div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: w / 100 }} transition={{ delay: 0.3 + i * 0.15, duration: 0.7 }} className="h-full origin-left rounded-full" style={{ background: color }} /></div>
        </motion.div>
      ))}
      <motion.p {...pop(0.55)} className="rounded-2xl bg-[#0A0F1E] px-4 py-3 text-center font-extrabold text-white">Customer stays → calls you</motion.p>
    </div>
  );
  if (id === 'pages') return (
    <div className="relative h-[238px] sm:h-[300px]">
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
        <motion.div key={a} {...pop(0.08 + i * 0.13)} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-100 sm:p-4">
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
      <motion.div {...pop(0.05)} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-100 sm:p-4">
        <Search size={24} style={{ color }} /><div><p className="font-extrabold text-slate-950">Google Search Console</p><p className="text-sm text-slate-500">Account in your name</p></div>
        <span className="ml-auto rounded-full px-3 py-1 text-sm font-black text-white" style={{ background: color }}>Connected</span>
      </motion.div>
      <div className="flex h-16 items-end sm:h-32 gap-2.5 rounded-2xl bg-white p-3 ring-1 ring-slate-100 sm:p-4" aria-hidden="true">
        {[22, 34, 30, 48, 62, 78, 96].map((h, i) => (
          <motion.div key={i} initial={{ scaleY: 0 }} animate={{ scaleY: h / 100 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.55 }} className="h-full flex-1 origin-bottom rounded-t-lg" style={{ background: i === 6 ? color : `${color}55` }} />
        ))}
      </div>
      <motion.div {...pop(0.7)} className="flex items-center gap-2 rounded-2xl bg-[#0A0F1E] px-4 py-3 font-extrabold text-white"><TrendingUp size={18} /> Pages in Google’s list — growing</motion.div>
    </div>
  );
  if (id === 'maps') return (
    <div className="space-y-4">
      <div className="relative h-32 overflow-hidden sm:h-44 rounded-2xl bg-[#FFF1E4] ring-1 ring-orange-100" aria-hidden="true">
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
      <motion.div {...pop(0.05)} className="rounded-2xl bg-white p-3 ring-1 ring-slate-100 sm:p-4">
        <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color }}>This month</p>
        <p className="mt-1 text-xl font-black text-slate-950">You moved up on Google</p>
        <div className="mt-3 space-y-2.5">
          {[['Google position', 82], ['Calls from search', 66], ['Maps views', 74]].map(([a, w], i) => (
            <div key={a as string}><div className="mb-1 flex justify-between text-sm font-bold text-slate-600"><span>{a}</span><TrendingUp size={15} style={{ color }} /></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: (w as number) / 100 }} transition={{ delay: 0.25 + i * 0.15, duration: 0.65 }} className="h-full origin-left rounded-full" style={{ background: color }} /></div></div>
          ))}
        </div>
      </motion.div>
      <motion.p {...pop(0.6)} className="rounded-2xl bg-[#0A0F1E] px-4 py-3 text-center font-extrabold text-white">Next month: 2 new service pages</motion.p>
    </div>
  );
}


function RailSegment({
  progress,
  index,
  total,
  color,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  color: string;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? color : '#FDBA74' }}
      />
    </span>
  );
}

/**
 * Google SEO Included — sahaa goshti scroll var ek-ek push-up scene madhe.
 * Tab/auto/dots nahi; pratyek scene la hold plateau.
 */
export default function GoogleSeoIncluded() {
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
    <section id="gseo-included" aria-labelledby="gseo-included-title" className="relative bg-white text-left">
      {/* sagli mahiti screen-reader / crawler sathi */}
      <div className="sr-only">
        {ITEMS.map((it) => (
          <div key={it.id}>
            <h3>{it.title}</h3>
            <p>
              {it.line} {it.benefit} {it.ticks.join('. ')}.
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
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-orange-700">
            What you get · Everything included
          </span>
          <h2
            id="gseo-included-title"
            className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Six things that push you up on Google.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Keep scrolling — each one comes up with what we do, and the benefit you get from it.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ITEMS.map((it) => {
              const Icon = it.icon;
              return (
                <div
                  key={it.id}
                  className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80"
                  style={{ boxShadow: `inset 5px 0 0 ${it.color}` }}
                >
                  <span
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: it.color }}
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug text-slate-950">{it.title}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700">{it.line}</p>
                  <p className="mt-2 text-[15px] font-extrabold" style={{ color: it.color }}>
                    {it.benefit}
                  </p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {it.ticks.map((t) => (
                      <li
                        key={t}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold text-slate-800"
                        style={{ backgroundColor: it.soft }}
                      >
                        <Check size={13} strokeWidth={3.2} style={{ color: it.color }} /> {t}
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
        <div ref={trackRef} className="relative h-[470dvh] lg:h-[490dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              style={{ x: ghostX }}
              className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap text-[26vw] font-black leading-none tracking-tighter text-orange-500/[0.06] lg:text-[170px]"
            >
              INCLUDED
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(680px circle at 82% 28%, ${item.color}14, transparent 62%)` }}
            />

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
                          backgroundColor: on ? '#0A0F1E' : done ? it.soft : '#F8FAFC',
                          boxShadow: on
                            ? `0 22px 40px -22px ${it.color}`
                            : 'inset 0 0 0 1px #E2E8F0',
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
                          <span
                            className={`block text-[12px] font-extrabold leading-tight transition-colors duration-500 lg:text-base lg:leading-snug ${
                              on ? 'text-white' : done ? 'text-slate-800' : 'text-slate-400'
                            }`}
                          >
                            {it.title}
                          </span>
                          {on && (
                            <span className="mt-0.5 hidden text-[13px] font-bold leading-tight lg:block" style={{ color: '#FDBA74' }}>
                              {it.benefit}
                            </span>
                          )}
                        </span>
                        <span
                          className="ml-auto shrink-0 text-xs font-black transition-colors duration-500"
                          style={{ color: on ? '#FB923C' : '#CBD5E1' }}
                        >
                          0{i + 1}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {/* push-up scene: navi gosht khalun var dhakalte */}
                <div className="relative" style={{ perspective: 1100 }}>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[28px] transition-colors duration-700"
                    style={{ backgroundColor: `${item.color}33` }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-1 rounded-[28px] bg-white ring-1 ring-slate-200"
                  />
                  <div className="relative overflow-hidden rounded-[28px] bg-white p-3.5 shadow-[0_35px_65px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:p-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 56, rotateX: 5 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: -44, rotateX: -4 }}
                        transition={{ duration: 0.38, ease: EASING }}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-black tracking-tight text-slate-950 sm:text-2xl">{item.title}</h3>
                          <span
                            className="rounded-full px-3 py-1 text-[13px] font-extrabold"
                            style={{ backgroundColor: item.soft, color: item.color }}
                          >
                            {item.benefit}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[14px] leading-snug text-slate-600 sm:text-base sm:leading-relaxed">
                          {item.line}
                        </p>
                        <div
                          className="mt-2.5 rounded-3xl p-3 sm:mt-4 sm:p-5 sm:min-h-[292px] sm:p-5"
                          style={{ backgroundColor: item.soft }}
                          aria-hidden="true"
                        >
                          <Scene id={item.id} color={item.color} />
                        </div>
                        <ul className="mt-3.5 hidden flex-wrap gap-2 sm:flex">
                          {item.ticks.map((t) => (
                            <li
                              key={t}
                              className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-[13px] font-bold text-slate-700 ring-1 ring-slate-100"
                            >
                              <Check size={14} strokeWidth={3.2} style={{ color: item.color }} /> {t}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                    <p className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      <span>
                        {active + 1} of {total} · Keep scrolling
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

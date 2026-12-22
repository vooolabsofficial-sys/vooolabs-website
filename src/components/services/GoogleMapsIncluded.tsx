import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { BadgeCheck, Camera, Check, FileBarChart2, LayoutGrid, MapPin, MessageCircle, Navigation, Newspaper, Star } from 'lucide-react';

/**
 * Google Maps included — scroll scenes.
 * No tabs, no dots, no auto-rotate: page scroll brings each of the seven
 * things forward, holds it fully readable, then moves to the next.
 * Transform/opacity only; state changes only when the scene changes.
 */

const ITEMS = [
  { id: 'profile', icon: BadgeCheck, color: '#5B5BD6', soft: '#ECECFA', word: 'PROFILE', title: 'Complete profile setup', line: 'Name, phone, timings, website and description — filled properly, verified with Google.', benefit: 'Customers trust a complete profile.', rows: [['Business name & phone', 'Correct everywhere'], ['Timings', 'Right for every day'], ['Verified with Google', 'Profile fully yours']] },
  { id: 'category', icon: LayoutGrid, color: '#4285F4', soft: '#E8F0FE', word: 'SERVICES', title: 'Right category & services', line: 'The correct main category and every service listed, so you show for the right searches.', benefit: 'You appear when they search your work.', rows: [['Main category', 'Exactly your business'], ['All services listed', 'Nothing important missed'], ['Search words matched', '“Near me” finds you']] },
  { id: 'photos', icon: Camera, color: '#F97316', soft: '#FFF1E6', word: 'PHOTOS', title: 'Real photos that sell', line: 'Shop, work and team photos added properly — customers see before they call.', benefit: 'Less doubt before the call.', rows: [['Shop & work photos', 'Real, not stock'], ['Cover photo', 'Best first look'], ['Regular new photos', 'Profile stays alive']] },
  { id: 'reviews', icon: Star, color: '#7C3AED', soft: '#F1EAFE', word: 'REVIEWS', title: 'Genuine review system', line: 'A simple one-tap WhatsApp link after service, so happy customers easily leave real reviews.', benefit: 'Trust grows, customers choose you.', rows: [['One-tap review link', 'Sent on WhatsApp'], ['Only genuine reviews', 'No fake ratings, ever'], ['Every review answered', 'Polite, quick replies']] },
  { id: 'posts', icon: Newspaper, color: '#5B5BD6', soft: '#ECECFA', word: 'POSTS', title: 'Regular Google posts', line: 'Offers, new work and updates posted on your profile, so it never looks closed or old.', benefit: 'Customers see an active business.', rows: [['Offer posts', 'Seen right on Maps'], ['New work updates', 'Fresh proof of work'], ['Festival greetings', 'Business feels alive']] },
  { id: 'area', icon: Navigation, color: '#F97316', soft: '#FFF1E6', word: 'AREA', title: 'Service area set right', line: 'Shop or no shop — areas you serve are set correctly. No shop? Your home address stays hidden.', benefit: 'Right customers, full privacy.', rows: [['Areas you serve', 'Set town by town'], ['Address hidden option', 'For service businesses'], ['Directions or booking', 'As your work needs']] },
  { id: 'report', icon: FileBarChart2, color: '#4285F4', soft: '#E8F0FE', word: 'REPORT', title: 'Monthly honest report', line: 'Calls, direction requests and profile views — shown in simple words every month.', benefit: 'You see what Maps brought.', rows: [['Calls from Maps', 'Counted clearly'], ['Direction requests', 'People coming to you'], ['Next month plan', 'Simple, clear steps']] },
] as const;

const N = ITEMS.length;

function SceneLayer({ progress, index, children }: { progress: MotionValue<number>; index: number; children: ReactNode }) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.16 / N;
  const inAt = index === 0 ? [0, 0.02] : [start, start + fade];
  const outAt = index === N - 1 ? [0.98, 1] : [end - fade, end];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -44] : [44, 0, 0, -44]);
  const rotateY = useTransform(progress, [...inAt, ...outAt], index === 0 ? [0, 0, 0, -6] : [6, 0, 0, -6]);
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  return (
    <motion.div className="absolute inset-0" style={{ opacity, y, rotateY, visibility, transformPerspective: 1100, zIndex: index }}>
      {children}
    </motion.div>
  );
}

function RailSegment({ progress, index, active }: { progress: MotionValue<number>; index: number; active: boolean }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? ITEMS[index].color : '#CBD5E1' }}
      />
    </span>
  );
}

function ItemPanel({ index }: { index: number }) {
  const item = ITEMS[index];
  const Icon = item.icon;
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_36px_65px_-30px_rgba(10,15,30,0.5)] ring-1 ring-slate-200/70 sm:p-6">
      <p aria-hidden="true" className="pointer-events-none absolute -right-2 top-1 select-none text-[64px] font-black leading-none tracking-tighter sm:text-[92px]" style={{ color: `${item.color}14` }}>
        {item.word}
      </p>
      <div className="relative flex items-center gap-3.5">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] text-white shadow-lg sm:h-14 sm:w-14"
          style={{ background: `radial-gradient(circle at 32% 28%, ${item.color}CC, ${item.color} 65%)`, boxShadow: `0 18px 34px -14px ${item.color}` }}
        >
          <Icon size={30} />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: item.color }}>
            {index + 1} of {N} · Demo preview
          </p>
          <h3 className="text-lg font-black leading-tight text-slate-950 sm:text-[26px]">{item.title}</h3>
        </div>
      </div>
      <p className="relative mt-2.5 text-[14px] font-semibold leading-snug text-slate-600 sm:mt-2.5 sm:text-[17px] sm:leading-snug">{item.line}</p>
      <div className="relative mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
        {item.rows.map(([a, b]) => (
          <div key={a} className="flex items-center gap-3 rounded-2xl p-2.5 ring-1 ring-slate-100 sm:p-3" style={{ background: item.soft }}>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ background: item.color }}>
              <Check size={16} strokeWidth={3.2} />
            </span>
            <p className="min-w-0">
              <span className="block truncate font-extrabold text-slate-950">{a}</span>
              <span className="block text-[13px] font-semibold text-slate-500">{b}</span>
            </p>
          </div>
        ))}
      </div>
      <p className="relative mt-auto flex items-center justify-center gap-2 rounded-2xl bg-[#0A0F1E] px-4 py-2.5 text-center text-[14px] leading-tight font-extrabold text-white sm:py-3 sm:text-base">
        <MessageCircle size={17} className="shrink-0" /> Benefit: {item.benefit}
      </p>
    </div>
  );
}

export default function GoogleMapsIncluded() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.03, 0.97, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const item = ITEMS[active];

  const header = (
    <div>
      <p className="text-sm font-black uppercase tracking-widest transition-colors duration-500" style={{ color: item.color }}>
        What you get · Demo preview
      </p>
      <h2 id="maps-included" className="mt-1.5 max-w-2xl text-[1.35rem] font-black leading-[1.08] tracking-tight text-slate-950 sm:text-4xl lg:text-[40px]">
        Seven things that bring nearby customers.
      </h2>
      <p className="mt-1.5 hidden max-w-2xl text-base text-slate-600 sm:block">
        Keep scrolling — each one comes forward with its benefit.
      </p>
    </div>
  );

  const srText = (
    <div className="sr-only">
      <ul>
        {ITEMS.map((it) => (
          <li key={it.id}>
            {it.title}. {it.line} Benefit: {it.benefit} {it.rows.map(([a, b]) => `${a} — ${b}`).join('. ')}.
          </li>
        ))}
      </ul>
    </div>
  );

  if (reduce) {
    return (
      <section aria-labelledby="maps-included" className="relative overflow-hidden bg-[#F4F4FD] py-16 sm:py-20">
        {srText}
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          {header}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {ITEMS.map((_, i) => (
              <div key={ITEMS[i].id} className="h-[430px]">
                <ItemPanel index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="maps-included" className="relative transition-colors duration-700" style={{ background: item.soft }}>
      {srText}
      <div ref={trackRef} className="relative h-[440dvh] lg:h-[460dvh]">
        <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[72px] pt-[68px] sm:px-6 lg:pb-16 lg:pt-[88px]">
            {header}
            <div className="mt-4 grid items-center gap-4 sm:mt-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
              {/* indicator list — scroll moves it, no clicking needed */}
              <ol className="order-2 grid grid-cols-2 gap-1.5 lg:order-1 lg:grid-cols-1 lg:gap-2" aria-hidden="true">
                {ITEMS.map((it, i) => {
                  const Icon = it.icon;
                  const on = i === active;
                  const done = i < active;
                  return (
                    <li
                      key={it.id}
                      className={`flex items-center gap-2 rounded-2xl px-2.5 py-1.5 transition-all duration-500 lg:gap-2.5 lg:px-4 lg:py-2.5 ${
                        on ? 'bg-white shadow-xl' : 'bg-white/50'
                      } ${i === N - 1 ? 'col-span-2 lg:col-span-1' : ''}`}
                      style={{
                        transform: on ? 'translateX(4px) scale(1.015)' : 'none',
                        opacity: on || done ? 1 : 0.62,
                        boxShadow: on ? `0 18px 36px -20px ${it.color}` : undefined,
                      }}
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white transition-colors duration-500 lg:h-9 lg:w-9 lg:rounded-xl"
                        style={{ background: on || done ? it.color : '#CBD5E1' }}
                      >
                        {done ? <Check size={16} strokeWidth={3.2} /> : <Icon size={16} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-black leading-tight text-slate-950 lg:text-[15px]">{it.title}</span>
                        <span className="hidden truncate text-[12px] font-bold lg:block" style={{ color: it.color }}>{it.benefit}</span>
                      </span>
                      {on && <MapPin size={16} className="ml-auto shrink-0" style={{ color: it.color }} />}
                    </li>
                  );
                })}
              </ol>

              <div className="relative order-1 mx-auto h-[390px] w-full max-w-[560px] sm:h-[432px] lg:order-2 lg:h-[440px]">
                <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] transition-colors duration-700" style={{ background: item.color }} />
                {ITEMS.map((_, i) => (
                  <SceneLayer key={ITEMS[i].id} progress={progress} index={i}>
                    <ItemPanel index={i} />
                  </SceneLayer>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2" aria-hidden="true">
              {ITEMS.map((it, i) => (
                <RailSegment key={it.id} progress={progress} index={i} active={i === active} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

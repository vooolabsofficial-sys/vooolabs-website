import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Download,
  KeyRound,
  LifeBuoy,
  SlidersHorizontal,
  Timer,
  UserCheck,
} from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const INDIGO = '#5B5BD6';
const EASING = [0.22, 1, 0.36, 1] as const;

const ICONS = [Download, KeyRound, CreditCard, Timer, UserCheck, LifeBuoy, SlidersHorizontal];

const TICKS: string[][] = [
  ['Opens from one link', 'Save to home screen', 'No Play Store wait'],
  ['Mobile number + OTP', 'No password to forget', 'Only their own data'],
  ['UPI and card payment', 'Receipt saved inside', 'Payment status clear'],
  ['Clear price first', 'Time decided per project', 'No surprise charges'],
  ['100% code yours', 'Customer data yours', 'No per-user rent'],
  ['30-day warranty', 'Direct support', 'Updates without app store'],
  ['Your rules first', 'Your booking steps', 'Zero templates'],
];

const SECTORS = [
  'Clinics & doctors',
  'Classes & institutes',
  'Service & repair',
  'Dealers & distributors',
  'Labs & diagnostics',
  'Membership businesses',
];

export default function WebAppsFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/services/web-apps'];
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 24;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft - pad,
      behavior: reduce ? 'auto' : 'smooth',
    });
    setActive(index);
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let nearest = 0;
    let best = Infinity;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 24;
    cards.forEach((card, i) => {
      const distance = Math.abs(card.offsetLeft - track.offsetLeft - pad - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    setActive(nearest);
  };

  return (
    <section
      aria-labelledby="webapps-faq"
      className="relative overflow-hidden border-t border-indigo-100 bg-gradient-to-b from-white to-indigo-50/70 py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 select-none text-[6rem] font-black leading-none tracking-tight text-indigo-600/[0.06] sm:text-[9rem]"
      >
        ASK
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-indigo-700">
              Questions, answered straight
            </span>
            <h2
              id="webapps-faq"
              className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
            >
              Swipe the questions. Read the answers.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
              The same questions business owners ask us before building a customer portal.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-extrabold tabular-nums text-slate-500">
              {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Previous question"
              onClick={() => scrollToCard(Math.max(0, active - 1))}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-200 bg-white font-bold text-indigo-700 shadow-sm transition hover:border-indigo-400 disabled:opacity-40"
              disabled={active === 0}
            >
              <ArrowLeft size={19} />
            </button>
            <button
              type="button"
              aria-label="Next question"
              onClick={() => scrollToCard(Math.min(items.length - 1, active + 1))}
              className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[0_14px_28px_-12px_rgba(91,91,214,0.8)] transition hover:brightness-110 disabled:opacity-40"
              style={{ backgroundColor: INDIGO }}
              disabled={active === items.length - 1}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable question poster cards */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-6 px-6 pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:scroll-pl-[calc((100vw-72rem)/2+1.5rem)] lg:pl-[calc((100vw-72rem)/2+1.5rem)]"
        aria-label="Web app questions carousel"
      >
        {items.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          const isActive = active === i;
          return (
            <motion.article
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 28, rotate: i % 2 ? 1.2 : -1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.6 : -0.6 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: Math.min(i, 3) * 0.08, duration: 0.55, ease: EASING }}
              className={`flex w-[86vw] max-w-[380px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border bg-white transition-shadow duration-300 ${
                isActive
                  ? 'border-indigo-200 shadow-[0_36px_70px_-30px_rgba(55,48,163,0.5)]'
                  : 'border-indigo-100 shadow-[0_18px_40px_-24px_rgba(55,48,163,0.35)]'
              }`}
            >
              <div
                className="flex items-center justify-between px-6 py-4 text-white"
                style={{ backgroundColor: INDIGO }}
              >
                <span className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-wider">
                  <Icon size={19} />
                  Question {i + 1}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-100">
                  VOOO LABS
                </span>
              </div>
              <div className="flex flex-1 flex-col px-6 py-6">
                <h3 className="text-xl font-extrabold leading-snug tracking-tight text-slate-950">
                  {item.question}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{item.answer}</p>
                <ul className="mt-5 space-y-2 border-t border-dashed border-indigo-100 pt-4">
                  {(TICKS[i] ?? []).map((tick) => (
                    <li key={tick} className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: INDIGO }}
                      >
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                      {tick}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Progress dots */}
        <div className="mt-2 flex items-center gap-2" aria-hidden="true">
          {items.map((item, i) => (
            <span
              key={item.id}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: active === i ? 28 : 8,
                backgroundColor: active === i ? INDIGO : '#C7D2FE',
              }}
            />
          ))}
        </div>

        {/* Sectors */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Made for businesses like yours:
          </span>
          {SECTORS.map((sector) => (
            <span
              key={sector}
              className="rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-sm font-bold text-indigo-800 shadow-sm"
            >
              {sector}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BadgeCheck,
  CalendarClock,
  Check,
  ChevronDown,
  FileBarChart2,
  Globe,
  KeyRound,
  Megaphone,
  Search,
  Wallet,
} from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const EASING = [0.22, 1, 0.36, 1] as const;

/* Each question is a search result. Tap it — the straight answer opens. */
const META = [
  {
    icon: BadgeCheck,
    color: '#F97316',
    soft: '#FFF1E4',
    snippet: 'Honest answer: nobody can. Here is what we do instead…',
    ticks: ['Proper setup, no shortcuts', 'Real movement in monthly report', 'No “#1 tomorrow” promise'],
  },
  {
    icon: CalendarClock,
    color: '#7C3AED',
    soft: '#F1EAFE',
    snippet: 'Ads from day one. SEO and AI take weeks. Full picture inside…',
    ticks: ['Ads: ads showing from day one', 'Maps: starts in days', 'SEO & AI: grows in weeks'],
  },
  {
    icon: Wallet,
    color: '#4285F4',
    soft: '#E8F0FE',
    snippet: 'Clear price before work starts. No surprise charges later…',
    ticks: ['Price clear before start', 'Pick only the way you need', 'No long lock-in contract'],
  },
  {
    icon: FileBarChart2,
    color: '#5B5BD6',
    soft: '#ECECFC',
    snippet: 'One simple monthly report. No confusing graphs…',
    ticks: ['Where you show on Google & AI', 'Calls and enquiries counted', 'Next month plan, in simple words'],
  },
  {
    icon: KeyRound,
    color: '#F97316',
    soft: '#FFF1E4',
    snippet: 'Every account in your name. We only get access…',
    ticks: ['Search Console & Analytics yours', 'Maps profile & Ads account yours', 'Leave anytime, all stays with you'],
  },
  {
    icon: Globe,
    color: '#7C3AED',
    soft: '#F1EAFE',
    snippet: 'Yes. Start with Maps or Ads, website when ready…',
    ticks: ['Maps profile can start first', 'Ads page works without website', 'Website time decided per project'],
  },
  {
    icon: Megaphone,
    color: '#0A0F1E',
    soft: '#FFE9D6',
    snippet: 'You set the daily budget. Start small, pause anytime…',
    ticks: ['Daily budget in your control', 'Money goes to Google directly', 'Pause or stop anytime'],
  },
];

export default function SeoFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai'];
  const [active, setActive] = useState(0);
  const activeMeta = META[active];

  return (
    <section
      aria-labelledby="seo-faq"
      className="relative overflow-hidden border-t border-orange-100 bg-gradient-to-b from-white to-orange-50/60 py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 select-none text-[6rem] font-black leading-none tracking-tight text-orange-600/[0.06] sm:text-[9rem]"
      >
        ASK
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        {/* Left: heading + live search bar */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-orange-700">
            Straight answers
          </span>
          <h2
            id="seo-faq"
            className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Ask it like a search.
            <br />
            Get a straight answer.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            These are the questions every business owner asks us first. Tap a result — the honest
            answer opens below it. No sales talk.
          </p>

          <div
            className="mt-8 flex items-center gap-3 rounded-full bg-white px-5 py-4 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)] ring-1 ring-slate-200 transition-shadow"
            aria-hidden="true"
          >
            <Search size={20} style={{ color: activeMeta.color }} className="shrink-0" />
            <AnimatePresence mode="wait">
              <motion.span
                key={active}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASING }}
                className="truncate text-base font-semibold text-slate-800"
              >
                {items[active].question}
              </motion.span>
            </AnimatePresence>
            <span
              className="ml-auto h-5 w-[2px] shrink-0 animate-pulse"
              style={{ backgroundColor: activeMeta.color }}
            />
          </div>
          <p className="mt-3 text-sm font-medium text-slate-500" aria-hidden="true">
            About {items.length} honest answers · 0.1 seconds
          </p>
        </div>

        {/* Right: search results */}
        <div className="flex flex-col gap-3.5" style={{ perspective: 1200 }}>
          {items.map((item, i) => {
            const meta = META[i];
            const Icon = meta.icon;
            const open = i === active;
            return (
              <motion.article
                key={item.id}
                animate={
                  reduce
                    ? undefined
                    : { rotateX: open ? 0 : 2, y: open ? -2 : 0, scale: open ? 1.01 : 1 }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className="overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200/90"
                style={{
                  boxShadow: open
                    ? `0 28px 50px -22px ${meta.color}66, inset 5px 0 0 ${meta.color}`
                    : '0 10px 26px -18px rgba(15,23,42,0.35), inset 5px 0 0 transparent',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  className="block w-full px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      <Icon size={16} strokeWidth={2.4} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-tight text-slate-900">
                        VOOO LABS
                      </span>
                      <span className="block truncate text-xs font-medium text-slate-500">
                        vooolabs.in/seo-ai
                      </span>
                    </span>
                    <ChevronDown
                      size={20}
                      className={`ml-auto shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                    />
                  </span>
                  <span
                    className="mt-2.5 block text-lg font-extrabold leading-snug sm:text-xl"
                    style={{ color: open ? meta.color : '#1e3a8a' }}
                  >
                    {item.question}
                  </span>
                  {!open && (
                    <span className="mt-1 block truncate text-sm text-slate-500">
                      {meta.snippet}
                    </span>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="answer"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EASING }}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <p className="max-w-xl text-base leading-relaxed text-slate-700">
                          {item.answer}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {meta.ticks.map((tick, t) => (
                            <motion.li
                              key={tick}
                              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.94 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ delay: 0.08 + t * 0.09, type: 'spring', stiffness: 320, damping: 22 }}
                              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-slate-800"
                              style={{ backgroundColor: meta.soft }}
                            >
                              <Check size={14} strokeWidth={3.2} style={{ color: meta.color }} />
                              {tick}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

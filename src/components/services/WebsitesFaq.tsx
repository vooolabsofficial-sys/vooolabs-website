import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CalendarClock,
  HandCoins,
  Images,
  KeyRound,
  LifeBuoy,
  MonitorSmartphone,
  RotateCcw,
  Search,
} from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

const ICONS = [HandCoins, CalendarClock, Images, KeyRound, Search, LifeBuoy, MonitorSmartphone];

export default function WebsitesFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/services/websites'];
  const [flipped, setFlipped] = useState<Set<string>>(new Set([items[0]?.id]));

  const toggle = (id: string) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section
      aria-labelledby="websites-faq"
      className="relative overflow-hidden bg-white py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-0 select-none text-[7rem] font-black leading-none tracking-tight text-blue-600/[0.06] sm:text-[10rem]"
      >
        ASK?
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
          Common questions
        </span>
        <h2
          id="websites-faq"
          className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
        >
          Questions? Flip a card.
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
          Tap any card to see the straight answer. No heavy words, no hidden charges.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isFlipped = flipped.has(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isFlipped}
                aria-label={`${item.question} ${isFlipped ? 'Hide answer' : 'Show answer'}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: EASING }}
                className="group h-56 text-left [perspective:1200px] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 rounded-3xl"
              >
                <motion.span
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASING }}
                  className="relative block h-full w-full [transform-style:preserve-3d]"
                >
                  {/* Front — question */}
                  <span className="absolute inset-0 flex flex-col rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-[0_18px_40px_-24px_rgba(66,133,244,0.55)] [backface-visibility:hidden]">
                    <span
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
                      style={{ backgroundColor: BLUE }}
                    >
                      <Icon size={22} />
                    </span>
                    <span className="text-xl font-extrabold leading-snug text-slate-950">
                      {item.question}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600">
                      <RotateCcw size={15} className="transition-transform group-hover:-rotate-180" />
                      Tap for the answer
                    </span>
                  </span>

                  {/* Back — answer */}
                  <span
                    className="absolute inset-0 flex flex-col rounded-3xl p-6 text-white shadow-[0_18px_40px_-24px_rgba(66,133,244,0.8)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    style={{ backgroundColor: BLUE }}
                  >
                    <span className="mb-3 text-xs font-bold uppercase tracking-widest text-white/80">
                      Straight answer
                    </span>
                    <span className="text-base font-medium leading-relaxed">{item.answer}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-white/90">
                      <RotateCcw size={15} />
                      Tap to flip back
                    </span>
                  </span>
                </motion.span>
              </motion.button>
            );
          })}

          {/* Last tile — sectors, simple words */}
          <div className="flex min-h-56 flex-col rounded-3xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-6">
            <span className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-600">
              Made for businesses like yours
            </span>
            <div className="flex flex-wrap gap-2">
              {['Shops & showrooms', 'Clinics & hospitals', 'Traders & factories', 'Classes & institutes', 'Real estate', 'Service businesses'].map(
                (sector) => (
                  <span
                    key={sector}
                    className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm"
                  >
                    {sector}
                  </span>
                ),
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Product lists, appointments, admissions, site visits — built around how your
              customers actually buy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

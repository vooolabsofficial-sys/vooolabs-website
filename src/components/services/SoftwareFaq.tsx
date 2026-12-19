import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, MessageCircleQuestion, Search } from 'lucide-react';

const PURPLE = '#7C3AED';
const EASING = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    q: 'Will our Excel data come into the system?',
    a: 'Yes. Your customer list, stock and old records from Excel are cleaned and moved into the system, so your team starts from day one with the same data.',
    ticks: ['Customer list moved', 'Stock moved', 'Old records kept'],
  },
  {
    q: 'Can our staff learn it easily?',
    a: 'Yes. The screens are made simple, in the words your team already uses. We train your staff and stay available while they get used to it.',
    ticks: ['Simple screens', 'Staff training included', 'Help while learning'],
  },
  {
    q: 'Will it work on mobile?',
    a: 'Yes. Your team can check orders, stock and follow-ups from any phone. No app download is needed — it opens from a link.',
    ticks: ['Works on any phone', 'No download needed', 'Office and godown both'],
  },
  {
    q: 'How will I know the price and time?',
    a: 'First we understand how you work today on one call. Then you get a clear price and time before any work starts. The time for your system is decided after we see your project.',
    ticks: ['Clear price first', 'Time decided per project', 'No surprise charges'],
  },
  {
    q: 'Who owns the code and data?',
    a: 'You do. 100% of the source code and your full business data stay in your name. No monthly rent per staff member, no lock-in.',
    ticks: ['100% code yours', 'Data in your name', 'No per-staff rent'],
  },
  {
    q: 'Will I get support after launch?',
    a: 'Yes. Every system includes a 30-day bug-fix warranty after launch, and our team stays with you for support.',
    ticks: ['30-day warranty', 'Direct support', 'Small changes guided'],
  },
  {
    q: 'Will it be made our way?',
    a: 'Yes. Your rules, approvals and daily steps come first. The software is shaped around how your business actually works — not a ready template you must adjust to.',
    ticks: ['Your rules first', 'Your approvals', 'Zero templates'],
  },
];

const SECTORS = [
  'Manufacturers',
  'Traders & distributors',
  'Multi-branch retail',
  'Service & field teams',
  'Construction',
  'Institutes & clinics',
];

export default function SoftwareFaq() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const faq = FAQS[active];

  return (
    <section
      aria-labelledby="software-faq"
      className="relative overflow-hidden border-t border-purple-100 bg-gradient-to-b from-white to-purple-50/70 py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 select-none text-[6rem] font-black leading-none tracking-tight text-purple-600/[0.06] sm:text-[9rem]"
      >
        ASK
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-purple-700">
          Questions, answered straight
        </span>
        <h2
          id="software-faq"
          className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
        >
          Ask the system. Get a straight answer.
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
          Tap a question — the answer opens on the screen, like searching inside your own software.
        </p>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Question list */}
          <div className="flex flex-col gap-2.5" role="tablist" aria-label="Software questions">
            {FAQS.map((item, i) => (
              <button
                key={item.q}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[15px] font-bold transition sm:text-base ${
                  active === i
                    ? 'border-purple-300 bg-white text-slate-950 shadow-[0_14px_34px_-16px_rgba(124,58,237,0.45)]'
                    : 'border-purple-100 bg-white/70 text-slate-600 hover:border-purple-200 hover:text-slate-900'
                }`}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: active === i ? PURPLE : '#C4B5FD' }}
                >
                  <MessageCircleQuestion size={16} />
                </span>
                {item.q}
              </button>
            ))}
          </div>

          {/* Answer screen */}
          <div
            className="relative"
            style={{ perspective: 1200 }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[1.75rem] bg-purple-200/70"
            />
            <motion.div
              initial={reduce ? false : { rotateY: -6, rotateX: 3 }}
              whileInView={{ rotateY: -3, rotateX: 1.5 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: EASING }}
              className="relative overflow-hidden rounded-[1.75rem] border border-purple-100 bg-white shadow-[0_36px_70px_-30px_rgba(76,29,149,0.45)]"
            >
              <div className="flex items-center gap-2 border-b border-purple-100 bg-purple-50/80 px-5 py-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-purple-200" />
                <span className="ml-2 flex items-center gap-2 truncate rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">
                  <Search size={13} className="shrink-0 text-purple-600" />
                  <span className="truncate">{faq.q}</span>
                </span>
              </div>
              <div className="min-h-[280px] px-6 py-6 sm:px-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASING }}
                  >
                    <span
                      className="inline-block rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white"
                      style={{ backgroundColor: PURPLE }}
                    >
                      Straight answer
                    </span>
                    <p className="mt-4 text-lg font-semibold leading-relaxed text-slate-800 sm:text-xl">
                      {faq.a}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {faq.ticks.map((tick, i) => (
                        <motion.li
                          key={tick}
                          initial={reduce ? false : { opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 + i * 0.1, duration: 0.3, ease: EASING }}
                          className="flex items-center gap-2.5 font-bold text-slate-800"
                        >
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: PURPLE }}
                          >
                            <Check size={14} strokeWidth={3} />
                          </span>
                          {tick}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sectors */}
        <div className="mt-12 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Made for businesses like yours:
          </span>
          {SECTORS.map((sector) => (
            <span
              key={sector}
              className="rounded-full border border-purple-200 bg-white px-3.5 py-1.5 text-sm font-bold text-purple-800 shadow-sm"
            >
              {sector}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

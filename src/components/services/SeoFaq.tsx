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
  BadgeCheck,
  CalendarClock,
  Check,
  FileBarChart2,
  Globe,
  KeyRound,
  Megaphone,
  Search,
  Wallet,
} from 'lucide-react';
import serviceFaqs from '../../content/serviceFaqs.json';

/**
 * SEO Hub FAQ — scroll pravas.
 * No tap-to-open: keep scrolling and each answer opens one by one,
 * like search results. Question/answer words come from
 * serviceFaqs.json, the same source as the FAQ schema — identical.
 */

const EASING = [0.22, 1, 0.36, 1] as const;

/* Each question is a search result; scroll opens the straight answer. */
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

type FaqItem = { id: string; question: string; answer: string };

function QuestionRow({
  item,
  index,
  state,
}: {
  item: FaqItem;
  index: number;
  state: 'active' | 'done' | 'todo';
}) {
  const meta = META[index % META.length];
  const Icon = meta.icon;
  return (
    <li
      aria-hidden="true"
      className="flex items-center gap-2.5 rounded-2xl px-3 py-1 transition-all duration-500 sm:gap-3 sm:px-4 sm:py-2.5"
      style={{
        backgroundColor: state === 'active' ? '#FFFFFF' : state === 'done' ? meta.soft : '#F8FAFC',
        boxShadow:
          state === 'active'
            ? `0 20px 40px -22px ${meta.color}, inset 0 0 0 2px ${meta.color}`
            : 'inset 0 0 0 1px #E2E8F0',
        transform: state === 'active' ? 'translateX(4px)' : 'none',
      }}
    >
      <span
        className="grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors duration-500 sm:h-9 sm:w-9 sm:rounded-xl"
        style={
          state === 'todo'
            ? { backgroundColor: '#FFFFFF', color: '#94A3B8', boxShadow: 'inset 0 0 0 1px #E2E8F0' }
            : { backgroundColor: meta.color, color: '#FFFFFF' }
        }
      >
        {state === 'done' ? <Check className="h-[18px] w-[18px]" strokeWidth={3} /> : <Icon className="h-[18px] w-[18px]" />}
      </span>
      <span
        className={`text-[13px] font-extrabold leading-snug transition-colors duration-500 sm:text-base ${
          state === 'active' ? 'text-slate-950' : state === 'done' ? 'text-slate-700' : 'text-slate-400'
        }`}
      >
        {item.question}
      </span>
      <span
        className="ml-auto shrink-0 text-xs font-extrabold transition-colors duration-500"
        style={{ color: state === 'active' ? meta.color : '#CBD5E1' }}
      >
        {index + 1}
      </span>
    </li>
  );
}

function AnswerCard({ item, index, total }: { item: FaqItem; index: number; total: number }) {
  const meta = META[index % META.length];
  return (
    <div className="relative" style={{ perspective: 1100 }}>
      {/* depth layers behind the answer card */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rotate-[2.5deg] rounded-[28px] transition-colors duration-700"
        style={{ backgroundColor: meta.soft }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-[2deg] rounded-[28px] bg-white ring-1 ring-slate-200"
      />
      <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-white p-4 sm:p-8 shadow-[0_35px_65px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:min-h-[330px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-colors duration-700"
          style={{ background: `radial-gradient(420px circle at 90% -10%, ${meta.color}1F, transparent 65%)` }}
        />
        {/* live search bar — prashna search sarkha disto */}
        <div
          className="relative flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 shadow-[0_14px_30px_-16px_rgba(15,23,42,0.4)] ring-1 ring-slate-200 sm:px-5 sm:py-3"
          aria-hidden="true"
        >
          <Search size={18} style={{ color: meta.color }} className="shrink-0 transition-colors duration-500" />
          <AnimatePresence mode="wait">
            <motion.span
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASING }}
              className="truncate text-sm font-semibold text-slate-800 sm:text-base"
            >
              {item.question}
            </motion.span>
          </AnimatePresence>
          <span
            className="ml-auto h-5 w-[2px] shrink-0 transition-colors duration-500"
            style={{ backgroundColor: meta.color }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -14, rotateX: -3 }}
            transition={{ duration: 0.35, ease: EASING }}
            className="relative flex flex-1 flex-col"
          >
            <p className="mt-4 flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-500"
                style={{ backgroundColor: meta.color }}
                aria-hidden="true"
              >
                <meta.icon size={16} strokeWidth={2.4} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-tight text-slate-900">VOOO LABS</span>
                <span className="block truncate text-xs font-medium text-slate-500">vooolabs.in/seo-ai</span>
              </span>
            </p>
            <h3
              className="mt-2.5 text-lg font-extrabold leading-snug transition-colors duration-500 sm:text-[22px]"
              style={{ color: meta.color }}
            >
              {item.question}
            </h3>
            <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700 sm:text-base">
              {item.answer}
            </p>
            <ul className="mt-3.5 hidden flex-wrap gap-2 sm:flex">
              {meta.ticks.map((tick) => (
                <li
                  key={tick}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-slate-800"
                  style={{ backgroundColor: meta.soft }}
                >
                  <Check size={14} strokeWidth={3.2} style={{ color: meta.color }} />
                  {tick}
                </li>
              ))}
            </ul>
            <p className="mt-auto hidden pt-4 text-xs font-extrabold uppercase tracking-widest text-slate-400 sm:block">
              Straight answer · {index + 1} of {total} · {meta.snippet}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function RailSegment({
  progress,
  index,
  total,
  active,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  active: boolean;
}) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  const color = META[index % META.length].color;
  return (
    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
      <motion.span
        className="block h-full origin-left rounded-full transition-colors duration-500"
        style={{ scaleX: fill, backgroundColor: active ? color : '#FDBA74' }}
      />
    </span>
  );
}

export default function SeoFaq() {
  const reduce = useReducedMotion() ?? false;
  const items = serviceFaqs['/seo-ai'] as FaqItem[];
  const total = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: pahila uttar purna vachlyavarach pudhcha ughadto.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);
  const activeMeta = META[active % META.length];

  return (
    <section
      aria-labelledby="seo-faq"
      className="relative border-t border-orange-100 bg-gradient-to-b from-white to-orange-50/60 text-left"
    >
      {/* sagle prashna-uttar screen-reader / crawler sathi, shabda tasach */}
      <div className="sr-only">
        {items.map((item) => (
          <div key={item.id}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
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
            Straight answers
          </span>
          <h2
            id="seo-faq"
            className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Ask it like a search.
            <br />
            Get a straight answer.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            These are the questions every business owner asks us first. Keep scrolling — the honest
            answer opens one by one. No sales talk.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((item, idx) => {
              const meta = META[idx % META.length];
              const Icon = meta.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white p-6 ring-1 ring-slate-200/80"
                  style={{ boxShadow: `inset 5px 0 0 ${meta.color}` }}
                >
                  <span
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: meta.color }}
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug text-slate-950">{item.question}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-slate-700">{item.answer}</p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {meta.ticks.map((tick) => (
                      <li
                        key={tick}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold text-slate-800"
                        style={{ backgroundColor: meta.soft }}
                      >
                        <Check size={13} strokeWidth={3.2} style={{ color: meta.color }} />
                        {tick}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[340dvh] lg:h-[355dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-0 select-none whitespace-nowrap text-[28vw] font-black leading-none tracking-tight transition-colors duration-700 lg:text-[160px]"
              style={{ x: ghostX, color: `${activeMeta.color}12` }}
            >
              ASK
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{ background: `radial-gradient(680px circle at 80% 30%, ${activeMeta.color}12, transparent 62%)` }}
            />

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[88px] pt-[78px] sm:px-6 sm:pb-24 lg:pt-[96px]">
              <div className="mb-4 flex gap-2 sm:mb-5 sm:gap-3" aria-hidden="true">
                {items.map((item, i) => (
                  <RailSegment key={item.id} progress={progress} index={i} total={total} active={i === active} />
                ))}
              </div>
              <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <ul className="space-y-1.5 sm:space-y-2">
                  {items.map((item, i) => (
                    <QuestionRow
                      key={item.id}
                      item={item}
                      index={i}
                      state={i === active ? 'active' : i < active ? 'done' : 'todo'}
                    />
                  ))}
                </ul>
                <AnswerCard item={items[active]} index={active} total={total} />
              </div>
              <p className="mt-3 hidden text-center text-[13px] font-semibold text-slate-500 sm:block" aria-hidden="true">
                About {total} honest answers — keep scrolling
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  HandHeart,
  KeyRound,
  MessageCircle,
  Minus,
  Search,
  Video,
  Wallet,
} from 'lucide-react';

const EASING = [0.16, 1, 0.3, 1] as const;

/**
 * FAQ — "Prashna scroll var ughadtat" (1000x plan, shevatcha bhag).
 * Chip-button / accordion click kahich nahi: scroll kela ki prashna-
 * uttar ekamagun ek ughadtat, mage scroll kela ki mage yetat.
 * Prashna-uttar shabda tasach — FAQ schema (index.html) shi julatat.
 * Comparison: fika template card mage, navy VOOO LABS card pudhe (depth).
 */

const COMPARISON_ROWS = [
  {
    factor: 'Page Speed',
    voooLabs: 'Fast React & pre-rendered static HTML built for instant mobile loading.',
    generic: 'Heavy WordPress themes and plugins that slow down mobile browsers.',
  },
  {
    factor: 'Code & Domain Ownership',
    voooLabs: '100% source code, GitHub repo, and domain transferred to your name.',
    generic: 'Often locked inside agency hosting accounts or proprietary builders.',
  },
  {
    factor: 'SEO & AI Visibility (GEO/AEO)',
    voooLabs: 'Structured JSON-LD schema, llms.txt, and clean headings baked in.',
    generic: 'Basic meta tags added late with weak AI and local search structure.',
  },
  {
    factor: 'Scalability',
    voooLabs: 'Grows cleanly from a marketing site into custom web apps and portals.',
    generic: 'Requires expensive rebuilds once plugin limits or traffic caps are hit.',
  },
  {
    factor: 'Ongoing Lock-in',
    voooLabs: 'Zero recurring platform rent—direct cloud billing in your own account.',
    generic: 'Monthly agency retainers or per-seat SaaS fees just to stay online.',
  },
];

const HOME_FAQS = [
  {
    id: 'faq-price', icon: Wallet, accent: '#4285F4', soft: '#EEF4FF',
    question: 'How will I know the price?',
    answer: 'First we talk and understand your work. Then we give a clear price and time before you decide. Price depends on pages and features — a simple website costs less than custom software. No surprise charges later.',
    short: ['Simple first call', 'Clear price first', 'No surprise charges'],
  },
  {
    id: 'faq-timeline', icon: Clock3, accent: '#5B5BD6', soft: '#F0F0FF',
    question: 'How long will it take?',
    answer: 'There is no fixed time for every project. We first see your project, then tell you the clear time before work starts — in writing, with the price.',
    short: ['Time after we see it', 'Clear before start', 'No fixed-day promise'],
  },
  {
    id: 'faq-what-to-give', icon: MessageCircle, accent: '#7C3AED', soft: '#F5F0FF',
    question: 'What do I need to give you?',
    answer: 'Very little. Your logo, shop or product photos, price list and a few words about your business — even on WhatsApp is fine. If something is not ready, we tell you exactly what is needed, one step at a time.',
    short: ['Logo & photos', 'Price list', 'We guide the rest'],
  },
  {
    id: 'faq-ownership', icon: KeyRound, accent: '#F97316', soft: '#FFF4EA',
    question: 'Who owns the code and domain?',
    answer: 'You do — 100%. Domain, source code, hosting and customer data stay in your name. There is no lock-in, so you can leave any time and the keys go with you.',
    short: ['Domain · yours', 'Code · yours', 'Data · yours'],
  },
  {
    id: 'faq-google', icon: Search, accent: '#4285F4', soft: '#EEF4FF',
    question: 'When will I show on Google?',
    answer: 'Honestly, nobody can promise a date or a #1 rank. We set up everything properly — fast pages, sitemap, schema and Search Console — then improve month by month and show you a simple report of what changed.',
    short: ['No fake promises', 'Proper setup first', 'Monthly report'],
  },
  {
    id: 'faq-support', icon: HandHeart, accent: '#5B5BD6', soft: '#F0F0FF',
    question: 'Will I get support after launch?',
    answer: 'Yes. Every launch includes a 30-day bug-fix warranty, so small launch problems are fixed free. After that, we agree a simple support plan together — and our team stays with you for support.',
    short: ['30-day warranty', 'Direct support', 'No call-centre'],
  },
  {
    id: 'faq-online-meet', icon: Video, accent: '#7C3AED', soft: '#F5F0FF',
    question: 'You are online. How will we meet?',
    answer: 'On call, video call and WhatsApp — that is how we work with businesses across Maharashtra. You see every screen on a preview link before launch, so distance never hides the progress.',
    short: ['Call & WhatsApp', 'Preview link', 'Across Maharashtra'],
  },
] as const;

type Faq = (typeof HOME_FAQS)[number];
const N = HOME_FAQS.length;

/* ───────────────────────── scroll helpers ───────────────────────── */

function useLocal(progress: MotionValue<number>, index: number) {
  const raw = useTransform(progress, [index / N, (index + 1) / N], [0, 1]);
  // Hold plateau: uttar purna vachlyavarach pudhcha prashna.
  return useTransform(raw, [0, 0.2, 0.8, 1], [0, 0.08, 0.92, 1]);
}

function Rise({
  p, from, to, className, children,
}: {
  p: MotionValue<number>; from: number; to: number;
  className?: string; children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [16, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

function Chip({ p, from, label, accent, soft }: {
  p: MotionValue<number>; from: number; label: string; accent: string; soft: string;
}) {
  const opacity = useTransform(p, [from, from + 0.16], [0, 1]);
  const scale = useTransform(p, [from, from + 0.16], [0.85, 1]);
  return (
    <motion.span
      style={{ opacity, scale, backgroundColor: soft, color: accent }}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold"
    >
      <Check size={12} strokeWidth={3} /> {label}
    </motion.span>
  );
}

/* ───────────────────────── comparison (depth) ───────────────────────── */

function Comparison({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  // Scroll var fika template card mage sarakto, navy card pudhe yeto.
  const genericX = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const genericScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const genericOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const navyX = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const navyScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const navyY = useTransform(scrollYProgress, [0, 1], [22, 0]);

  return (
    <div ref={ref} className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
      {/* GENERIC TEMPLATES — fika, mage sarakto */}
      <motion.div
        style={reduce ? undefined : { x: genericX, scale: genericScale, opacity: genericOpacity }}
        className="order-2 rounded-3xl border border-dashed border-slate-300 bg-[#F8F9FC] p-5 text-left sm:p-7 md:order-1"
      >
        <h3 className="text-base font-extrabold text-slate-500 sm:text-lg">Generic Templates / Agency Lock-in</h3>
        <p className="mt-1 text-xs font-medium text-slate-400">What usually happens with a template build</p>
        <ul className="mt-5 divide-y divide-slate-200/80">
          {COMPARISON_ROWS.map((row, i) => (
            <motion.li
              key={row.factor}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: EASING }}
              className="flex items-start gap-2.5 py-3"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-slate-400" aria-hidden="true">
                <Minus size={12} strokeWidth={2.5} />
              </span>
              <span className="text-sm leading-relaxed text-slate-500">
                <strong className="font-semibold text-slate-600">{row.factor}: </strong>{row.generic}
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* VOOO LABS — navy, pudhe yeto */}
      <motion.div
        style={reduce ? undefined : { x: navyX, y: navyY, scale: navyScale }}
        className="relative z-10 order-1 overflow-hidden rounded-3xl bg-[#0A0F1E] p-5 text-left shadow-[0_28px_60px_-28px_rgba(10,15,30,0.65)] sm:p-7 md:order-2"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full" style={{ background: 'radial-gradient(circle, #7C3AED4c, transparent 70%)' }} aria-hidden="true" />
        <h3 className="relative text-base font-extrabold text-white sm:text-lg">VOOO LABS Custom Build</h3>
        <p className="relative mt-1 text-xs font-medium text-slate-400">Zero templates · Zero lock-in · 100% yours</p>
        <ul className="relative mt-5 divide-y divide-white/10">
          {COMPARISON_ROWS.map((row, i) => (
            <motion.li
              key={row.factor}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: EASING }}
              className="flex items-start gap-2.5 py-3"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400" aria-hidden="true">
                <Check size={12} strokeWidth={2.5} />
              </span>
              <span className="text-sm leading-relaxed text-slate-200">
                <strong className="font-semibold text-white">{row.factor}: </strong>{row.voooLabs}
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

/* ───────────────────────── answer card ───────────────────────── */

function AnswerCard({ faq, p, index }: { faq: Faq; p: MotionValue<number>; index: number }) {
  const Icon = faq.icon;
  return (
    <article
      className="relative flex h-full flex-col justify-center overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-[0_24px_55px_-32px_rgba(10,15,30,0.38)] sm:p-8"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full"
        style={{ background: `radial-gradient(circle, ${faq.accent}26, transparent 70%)` }}
        aria-hidden="true"
      />
      <p
        className="relative font-mono text-[10px] font-black uppercase tracking-[0.16em] sm:text-[11px]"
        style={{ color: faq.accent }}
      >
        Question {index + 1} of {N}
      </p>
      {/* prashna chat bubble sarkha — "you ask" */}
      <Rise p={p} from={0.02} to={0.2} className="relative mt-3">
        <p
          className="w-fit max-w-[92%] rounded-2xl rounded-bl-md px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-16px_rgba(10,15,30,0.55)] sm:text-base"
          style={{ backgroundColor: faq.accent }}
        >
          {faq.question}
        </p>
      </Rise>
      <Rise p={p} from={0.24} to={0.48} className="relative mt-4">
        <div className="flex items-start gap-3.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12"
            style={{ backgroundColor: faq.soft, color: faq.accent }}
          >
            <Icon size={22} />
          </span>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{faq.answer}</p>
        </div>
      </Rise>
      <div className="relative mt-5 border-t border-dashed border-slate-200 pt-4">
        <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">In short</p>
        <div className="flex flex-wrap gap-2">
          {faq.short.map((chip, i) => (
            <Chip key={chip} p={p} from={0.55 + i * 0.13} label={chip} accent={faq.accent} soft={faq.soft} />
          ))}
        </div>
      </div>
    </article>
  );
}

function StackShell({
  progress, index, children,
}: {
  progress: MotionValue<number>; index: number; children: React.ReactNode;
}) {
  const start = index / N;
  const end = (index + 1) / N;
  const fade = 0.012;
  const inAt = index === 0 ? [0, 0.012] : [start - fade, start + fade * 0.7];
  const outAt = index === N - 1 ? [0.988, 1] : [end - fade * 0.7, end + fade];
  const opacity = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0] : index === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [0, 0, 0, -54] : index === N - 1 ? [54, 0, 0, 0] : [54, 0, 0, -54],
  );
  const scale = useTransform(
    progress,
    [...inAt, ...outAt],
    index === 0 ? [1, 1, 1, 0.95] : index === N - 1 ? [0.95, 1, 1, 1] : [0.95, 1, 1, 0.95],
  );
  const visibility = useTransform(opacity, (v) => (v <= 0.01 ? 'hidden' : 'visible'));
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ opacity, y, scale, visibility, zIndex: index }}
    >
      {children}
    </motion.div>
  );
}

function QuestionList({ active }: { active: number }) {
  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400" aria-hidden="true">
        <MessageCircle size={14} /> You ask — just keep scrolling
      </p>
      <ol className="flex flex-col items-start gap-2" aria-hidden="true">
        {HOME_FAQS.map((faq, i) => {
          const isActive = i === active;
          const done = i < active;
          return (
            <li
              key={faq.id}
              className="rounded-2xl rounded-bl-md border px-4 py-2.5 text-left text-sm font-bold transition-all duration-300 sm:text-[15px]"
              style={
                isActive
                  ? {
                      backgroundColor: faq.accent,
                      borderColor: faq.accent,
                      color: '#fff',
                      transform: 'translateX(8px) scale(1.02)',
                      boxShadow: '0 16px 35px -18px rgba(10,15,30,0.55)',
                    }
                  : {
                      borderColor: '#E2E8F0',
                      backgroundColor: '#F8F9FC',
                      color: done ? '#94A3B8' : '#334155',
                      opacity: done ? 0.65 : 1,
                    }
              }
            >
              {faq.question}
            </li>
          );
        })}
      </ol>
      <Link
        to="/contact"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition-colors hover:text-[#5B5BD6]"
      >
        <span>Your question is different? Ask us</span>
        <ArrowRight size={15} />
      </Link>
    </div>
  );
}

function ProgressRail({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div aria-hidden="true">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-black uppercase tracking-wide text-slate-400 sm:text-xs">
          Question {active + 1} of {N}
        </span>
        <span
          className="text-[11px] font-black uppercase tracking-wide transition-colors duration-300 sm:text-xs"
          style={{ color: HOME_FAQS[active].accent }}
        >
          {HOME_FAQS[active].question}
        </span>
      </div>
      <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#4285F4,#5B5BD6,#7C3AED,#F97316)]"
          style={{ scaleX: fill }}
        />
      </div>
    </div>
  );
}

function StaticFaq({ index }: { index: number }) {
  const p = useMotionValue(1);
  return (
    <div className="relative min-h-[300px]">
      <AnswerCard faq={HOME_FAQS[index]} p={p} index={index} />
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function Slide5_FaqSection() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry / exit hold: pahile uttar purna dislyavarach pudhe,
  // shevatche uttar vachun zalyavarach section sutto.
  const progress = useTransform(scrollYProgress, [0, 0.035, 0.965, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const locals = [
    useLocal(progress, 0),
    useLocal(progress, 1),
    useLocal(progress, 2),
    useLocal(progress, 3),
    useLocal(progress, 4),
    useLocal(progress, 5),
    useLocal(progress, 6),
  ];
  const faq = HOME_FAQS[active];

  return (
    <section
      aria-labelledby="homepage-faq"
      className="relative border-t border-slate-200/80 bg-white"
    >
      {/* MATCHED STUDIO TOP HAIRLINE GRADIENT */}
      <motion.div
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.85, ease: EASING }}
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500"
        aria-hidden="true"
      />

      {/* full Q&A for crawlers / screen readers — schema shi julte */}
      <div className="sr-only">
        {HOME_FAQS.map((f) => (
          <div key={f.id}>
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        {/* PART 1: comparison */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="mb-16 sm:mb-20"
        >
          <div className="mb-10 text-left sm:mb-12 sm:text-center">
            <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
              Side-by-side comparison
            </span>
            <h2
              id="custom-vs-template"
              className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            >
              VOOO LABS Custom Build <br className="hidden sm:inline" />
              <span className="text-blue-600">vs. Generic Templates.</span>
            </h2>
          </div>
          <Comparison reduce={reduce} />
        </motion.div>

        {/* PART 2 heading */}
        <div className="mb-4 text-left sm:text-center">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            Real questions, straight answers
          </span>
          <h2 id="homepage-faq" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Ask like a customer. <span className="text-[#7C3AED]">Get a straight answer.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:mx-auto sm:text-base">
            Just keep scrolling — every question in your head opens with its answer. No technical words, no fake promises.
          </p>
        </div>
      </div>

      {reduce ? (
        <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
          {HOME_FAQS.map((f, i) => <StaticFaq key={f.id} index={i} />)}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition-colors hover:text-[#5B5BD6]"
          >
            <span>Your question is different? Ask us</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[420dvh] lg:h-[440dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 transition-[background] duration-500"
              style={{ background: `radial-gradient(720px circle at 84% 14%, ${faq.accent}10, transparent 62%)` }}
              aria-hidden="true"
            />
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-[92px] pt-[88px] sm:px-6 lg:pt-[100px]">
              <ProgressRail progress={progress} active={active} />

              <div className="grid min-h-0 flex-1 items-stretch gap-5 pt-5 lg:grid-cols-12 lg:gap-10">
                <div className="hidden min-h-0 flex-col justify-center lg:col-span-5 lg:flex">
                  <QuestionList active={active} />
                </div>

                <div className="relative min-h-[320px] sm:min-h-[360px] lg:col-span-7 lg:min-h-0">
                  <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400 lg:hidden" aria-hidden="true">
                    <BadgeCheck size={14} /> VOOO LABS answers
                  </p>
                  <div className="absolute inset-0 top-7 lg:top-0">
                    {HOME_FAQS.map((f, i) => (
                      <StackShell key={f.id} progress={progress} index={i}>
                        <AnswerCard faq={f} p={locals[i]} index={i} />
                      </StackShell>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition-colors hover:text-[#5B5BD6] lg:hidden"
              >
                <span>Your question is different? Ask us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

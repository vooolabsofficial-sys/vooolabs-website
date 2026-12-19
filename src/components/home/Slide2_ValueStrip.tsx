import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Globe,
  KeyRound,
  Lock,
  MessageCircle,
  MousePointerClick,
  Server,
  SlidersHorizontal,
  Code2,
  UserCheck,
} from 'lucide-react';
import { FOUNDER } from '../../content/company';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * ValueStrip v2 — "The Ownership File".
 *
 * Vishwas shabdat sangnya peksha dakhavla aahe: davikade 4 sope mudde,
 * ujvikade ek handover file ji user tap karun ughadto. Pratyek muddyavar
 * file madhe ti gosht khari kashi diste te chalte — setup che tappe purna
 * hotat, rojcha kaam kramane pudhe sarakto, malki var "IN YOUR NAME"
 * stamp basto, ani shevti founder swata disto.
 */

interface ValueItem {
  id: string;
  index: string;
  icon: React.ElementType;
  title: string;
  description: string;
  accent: string;
  soft: string;
}

const VALUES: ValueItem[] = [
  {
    id: 'setup',
    index: '01',
    icon: Server,
    title: 'We set up everything for you',
    description:
      'Your website address (domain), security lock (SSL) and hosting — all ready before launch. You do not touch any settings.',
    accent: '#4285F4',
    soft: '#EEF4FE',
  },
  {
    id: 'fit',
    index: '02',
    icon: SlidersHorizontal,
    title: 'Built around your daily work',
    description:
      'We first watch how your team works today, then build screens that match it. No ready-made template forced on you.',
    accent: '#5B5BD6',
    soft: '#F0F0FC',
  },
  {
    id: 'own',
    index: '03',
    icon: Code2,
    title: 'Everything is in your name',
    description:
      'Domain, code, hosting and customer data — 100% yours. If you leave tomorrow, everything goes with you. Zero lock-in.',
    accent: '#7C3AED',
    soft: '#F4EFFD',
  },
  {
    id: 'founder',
    index: '04',
    icon: UserCheck,
    title: 'You talk to the person building it',
    description:
      'No sales team, no middleman. The founder who builds your system is the person who answers you.',
    accent: '#F97316',
    soft: '#FEF3E8',
  },
];

function CheckRow({
  label,
  sub,
  accent,
  delay,
  reduce,
}: {
  label: string;
  sub: string;
  accent: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay, ease: EASING }}
      className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3"
    >
      <motion.span
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.35, delay: delay + 0.18, ease: EASING }}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: accent }}
      >
        <Check size={13} strokeWidth={3} />
      </motion.span>
      <span className="min-w-0">
        <span className="block text-sm font-bold leading-tight text-slate-900">{label}</span>
        <span className="block text-xs leading-tight text-slate-500">{sub}</span>
      </span>
    </motion.li>
  );
}

function Scene({ item, reduce }: { item: ValueItem; reduce: boolean }) {
  const { accent } = item;

  if (item.id === 'setup') {
    return (
      <div>
        <p className="mb-4 text-xl font-black tracking-tight text-slate-900">Ready before launch</p>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
          <Lock size={14} style={{ color: accent }} />
          <span className="truncate text-sm font-bold text-slate-800">yourbusiness.in</span>
          <span
            className="ml-auto shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white"
            style={{ backgroundColor: accent }}
          >
            Live
          </span>
        </div>
        <ul className="mt-4 space-y-2.5">
          <CheckRow label="Website address booked" sub="In your business name" accent={accent} delay={0.1} reduce={reduce} />
          <CheckRow label="Security lock on" sub="Customers see the padlock" accent={accent} delay={0.35} reduce={reduce} />
          <CheckRow label="Hosting ready" sub="Fast on every phone" accent={accent} delay={0.6} reduce={reduce} />
        </ul>
        <p className="mt-4 text-center text-xs font-semibold text-slate-500">
          You just approve. We handle every setting.
        </p>
      </div>
    );
  }

  if (item.id === 'fit') {
    const steps = ['Enquiry comes', 'Follow-up reminder', 'Order done', 'Bill sent'];
    return (
      <div>
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">
          Your day, in order
        </p>
        <ol className="mt-3 space-y-0">
          {steps.map((step, i) => (
            <li key={step} className="relative flex gap-3 pb-4 last:pb-0">
              {i < steps.length - 1 && (
                <motion.span
                  initial={reduce ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.3, ease: EASING }}
                  className="absolute left-[11px] top-6 h-[calc(100%-18px)] w-0.5 origin-top rounded-full"
                  style={{ backgroundColor: `${accent}55` }}
                  aria-hidden="true"
                />
              )}
              <motion.span
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, delay: 0.1 + i * 0.3, ease: EASING }}
                className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
                style={{ backgroundColor: accent }}
              >
                {i + 1}
              </motion.span>
              <motion.span
                initial={reduce ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.3, ease: EASING }}
                className="rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-bold text-slate-800"
              >
                {step}
              </motion.span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-center text-xs font-semibold text-slate-500">
          Screens shaped around this flow — not the other way round.
        </p>
      </div>
    );
  }

  if (item.id === 'own') {
    const owned = [
      { label: 'Domain', sub: 'yourbusiness.in' },
      { label: 'Source code', sub: 'Full handover to you' },
      { label: 'Hosting', sub: 'Your own account' },
      { label: 'Customer data', sub: 'Always yours' },
    ];
    return (
      <div className="relative">
        <p className="mb-4 text-xl font-black tracking-tight text-slate-900">100% yours, from day one</p>
        <ul className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
          {owned.map((row, i) => (
            <CheckRow
              key={row.label}
              label={row.label}
              sub={row.sub}
              accent={accent}
              delay={0.1 + i * 0.16}
              reduce={reduce}
            />
          ))}
        </ul>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 1.9, rotate: -22 }}
          animate={{ opacity: 1, scale: 1, rotate: -10 }}
          transition={{ duration: 0.38, delay: reduce ? 0 : 0.85, ease: EASING }}
          className="pointer-events-none absolute bottom-7 right-1 rounded-lg border-[3px] px-3 py-1.5 text-sm font-black uppercase tracking-widest"
          style={{ borderColor: accent, color: accent, backgroundColor: 'rgba(255,255,255,0.82)' }}
          aria-hidden="true"
        >
          In your name
        </motion.div>
        <p className="mt-7 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-500">
          <KeyRound size={13} style={{ color: accent }} />
          Leave any time. The keys go with you.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4">
        <img
          src="/images/vrushabh-shinde.webp"
          alt={FOUNDER.name}
          width={76}
          height={76}
          loading="lazy"
          className="h-[76px] w-[76px] shrink-0 rounded-3xl object-cover ring-4"
          style={{ ['--tw-ring-color' as string]: `${accent}33` }}
        />
        <div className="min-w-0">
          <p className="text-base font-black leading-tight text-slate-900">{FOUNDER.name}</p>
          <p className="mt-0.5 text-xs font-bold" style={{ color: accent }}>
            Founder &amp; engineer, VOOO LABS
          </p>
          <p className="mt-1 text-xs leading-snug text-slate-500">
            Online studio, working across Maharashtra.
          </p>
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASING }}
          className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          I need a website for my shop.
        </motion.p>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55, ease: EASING }}
          className="w-fit max-w-[88%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
        >
          Tell me how your shop works today. I will share an honest plan and time.
        </motion.p>
      </div>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-500">
        <MessageCircle size={13} style={{ color: accent }} />
        Your message reaches the founder directly.
      </p>
    </div>
  );
}

export default function Slide2_ValueStrip() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const item = VALUES[active];

  // Halke auto-cycle: user ne tap kele ki thambte. Reduced-motion var kadhich nahi.
  useEffect(() => {
    if (reduce || touched) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % VALUES.length), 4200);
    return () => window.clearInterval(t);
  }, [reduce, touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    <section
      id="why-vooo-labs"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8F9FC] px-6 py-20 sm:py-24"
      aria-label="Why businesses choose VOOO LABS"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="mb-12 text-left sm:mb-14 sm:text-center"
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
            Why businesses choose VOOO LABS
          </span>
          <h2
            id="why-custom-engineering"
            className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            No lock-in. <span className="text-blue-600">Everything stays in your name.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Tap each point and see exactly what you get — setup, daily work, ownership and the
            person behind it.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          {/* Davi bajoo: 4 mudde, tap karayla */}
          <div className="flex flex-col gap-3" role="tablist" aria-label="What you get">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              const selected = i === active;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => pick(i)}
                  className="group relative overflow-hidden rounded-3xl border bg-white p-5 text-left sm:p-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    borderColor: selected ? v.accent : 'rgba(226,232,240,0.95)',
                    boxShadow: selected
                      ? `0 18px 36px -18px ${v.accent}66`
                      : '0 6px 18px -12px rgba(10,15,30,0.18)',
                    ['--tw-ring-color' as string]: v.accent,
                  }}
                >
                  <span
                    className="absolute inset-y-0 left-0 w-1.5 transition-transform duration-300"
                    style={{
                      backgroundColor: v.accent,
                      transform: selected ? 'scaleY(1)' : 'scaleY(0)',
                    }}
                    aria-hidden="true"
                  />
                  <span className="flex items-start gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: v.soft, color: v.accent }}
                    >
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-black" style={{ color: v.accent }}>
                          {v.index}
                        </span>
                        <span className="text-base font-black leading-snug tracking-tight text-slate-900 sm:text-lg">
                          {v.title}
                        </span>
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">
                        {v.description}
                      </span>
                    </span>
                    <ArrowRight
                      size={18}
                      className="ml-auto mt-1 shrink-0 transition-all duration-300"
                      style={{
                        color: v.accent,
                        opacity: selected ? 1 : 0.25,
                        transform: selected ? 'translateX(0)' : 'translateX(-4px)',
                      }}
                    />
                  </span>
                  {/* Auto-cycle progress, fakt jevha user ne ajun tap kele nahi */}
                  {selected && !touched && !reduce && (
                    <motion.span
                      key={`progress-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 4.2, ease: 'linear' }}
                      className="absolute bottom-0 left-0 h-[3px] w-full origin-left"
                      style={{ backgroundColor: v.accent }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Ujvi bajoo: handover file */}
          <div
            className="relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-[0_28px_56px_-28px_rgba(10,15,30,0.35)]"
            role="tabpanel"
            aria-label={item.title}
          >
            <div
              className="flex items-center gap-2 px-6 py-4 transition-colors duration-500"
              style={{ backgroundColor: item.soft }}
            >
              <BadgeCheck size={17} style={{ color: item.accent }} />
              <span className="text-xs font-black uppercase tracking-widest text-slate-700">
                Your handover file
              </span>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                <MousePointerClick size={13} style={{ color: item.accent }} />
                Tap a point to open
              </span>
            </div>

            <div className="relative flex flex-1 items-center px-6 py-6 sm:px-8 sm:py-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  className="w-full"
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASING }}
                >
                  <Scene item={item} reduce={reduce} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
              <div className="flex gap-1.5" aria-hidden="true">
                {VALUES.map((v, i) => (
                  <span
                    key={v.id}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: i === active ? 22 : 8,
                      backgroundColor: i === active ? v.accent : '#E2E8F0',
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => pick((active + 1) % VALUES.length)}
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-black text-white transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{
                  backgroundColor: item.accent,
                  ['--tw-ring-color' as string]: item.accent,
                }}
              >
                {active === VALUES.length - 1 ? 'Start again' : 'Next point'}
                <ArrowRight size={15} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm font-semibold text-slate-500">
          <Globe size={15} className="shrink-0 text-blue-600" />
          Online studio serving Maharashtra — zero templates, zero lock-in.
        </p>
      </div>
    </section>
  );
}

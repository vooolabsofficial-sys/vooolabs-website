import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  BellRing,
  Check,
  Clock3,
  GraduationCap,
  KeyRound,
  LayoutTemplate,
  MessageCircle,
  Phone,
  Search,
  Star,
  Stethoscope,
  Store,
  Truck,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const EASING = [0.22, 1, 0.36, 1] as const;
const BLUE = '#4285F4';

const INDUSTRIES = [
  {
    id: 'shop',
    label: 'Shop / Showroom',
    icon: Store,
    name: 'Sharma Electronics',
    tagline: 'TV, fridge, washing machine — best price in town',
    items: ['Smart TVs', 'Fridges', 'Home delivery'],
    enquiry: 'Hi, what is the price of the 43-inch smart TV?',
    accent: '#F97316',
  },
  {
    id: 'clinic',
    label: 'Clinic / Doctor',
    icon: Stethoscope,
    name: 'CarePoint Clinic',
    tagline: 'Family doctor & child specialist — walk-ins welcome',
    items: ['General checkup', 'Child care', 'Health tests'],
    enquiry: 'Hi, I want an appointment for tomorrow morning.',
    accent: '#5B5BD6',
  },
  {
    id: 'trader',
    label: 'Trader / Wholesaler',
    icon: Truck,
    name: 'Patil Traders',
    tagline: 'Building material at wholesale rates, site delivery',
    items: ['Cement & steel', 'Bulk orders', 'Site delivery'],
    enquiry: 'Hi, please share rates for 100 bags of cement.',
    accent: '#7C3AED',
  },
  {
    id: 'classes',
    label: 'Classes / Institute',
    icon: GraduationCap,
    name: 'Bright Future Classes',
    tagline: 'Maths & science coaching for Std 8–12',
    items: ['Std 8–10', 'Std 11–12', 'Free demo class'],
    enquiry: 'Hi, when does the new Std 10 batch start?',
    accent: '#F97316',
  },
] as const;

const STEPS = [
  { title: 'Customer opens your website', line: 'On their phone, from Google or a shared link.' },
  { title: 'They tap one button', line: 'WhatsApp or Call — no long form to fill.' },
  { title: 'Enquiry reaches your phone', line: 'You reply and the customer is yours to win.' },
] as const;

const FACTS = [
  { icon: Clock3, text: 'Time decided per project' },
  { icon: KeyRound, text: '100% code & domain in your name' },
  { icon: LayoutTemplate, text: 'Zero templates' },
] as const;

export default function WebsitesHero() {
  const reduce = useReducedMotion() ?? false;
  const [industryIdx, setIndustryIdx] = useState(0);
  const [step, setStep] = useState(reduce ? 2 : 0);
  const [paused, setPaused] = useState(false);
  const industry = INDUSTRIES[industryIdx];
  const IndustryIcon = industry.icon;

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2400);
    return () => window.clearInterval(t);
  }, [reduce, paused]);

  /* Mouse tilt on the stage (desktop only, transform-only). */
  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-13, -3]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, 1]), { stiffness: 120, damping: 16 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setPaused(false);
  };

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hi VOOO LABS, I want a business website that brings enquiries. Please tell me the price and time.',
  )}`;

  return (
    <section
      className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-[#EEF4FE] via-[#F7FAFF] to-white pt-28 pb-14 text-left sm:pt-32 lg:pb-20"
      aria-label="Business websites that bring enquiries"
    >
      {/* Giant outline word behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 hidden select-none text-[150px] font-extrabold leading-none tracking-tight text-blue-600/[0.05] lg:block"
      >
        ENQUIRY
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Link
          to="/services"
          className="mb-7 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          <span>All Services</span>
        </Link>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ── Left: words ─────────────────────────────── */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASING }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-blue-700 shadow-sm ring-1 ring-blue-100"
            >
              <span className="h-2 w-2 rounded-full" style={{ background: BLUE }} aria-hidden="true" />
              01 · Business Websites
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASING }}
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-slate-950 sm:text-5xl lg:text-[56px]"
            >
              A website that brings{' '}
              <span className="text-blue-600">enquiries</span>, not just visitors.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASING }}
              className="mt-5 max-w-xl lg:max-w-[500px] text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Your customer opens your website on their phone, understands your
              business in seconds, and taps one button to message you on
              WhatsApp or call you. Watch it happen →
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASING }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {FACTS.map((f) => (
                <li
                  key={f.text}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200/80"
                >
                  <f.icon size={14} className="text-blue-600" aria-hidden="true" />
                  {f.text}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASING }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#0A0F1E] px-6 text-[15px] font-bold text-white shadow-lg shadow-slate-900/15 transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Ask price &amp; time on WhatsApp
              </a>
              <a
                href="#website-included"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5"
              >
                See what&apos;s included
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </motion.div>

            {/* Industry picker — the demo changes */}
            <div className="mt-10">
              <p className="text-sm font-bold text-slate-800">See it for your business:</p>
              <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Choose your business type">
                {INDUSTRIES.map((ind, i) => {
                  const active = i === industryIdx;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setIndustryIdx(i);
                        setStep(0);
                      }}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-all ${
                        active
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                          : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-blue-300'
                      }`}
                    >
                      <ind.icon size={15} aria-hidden="true" />
                      {ind.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Right: 3D stage ─────────────────────────── */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              onMouseMove={onMouseMove}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={onMouseLeave}
              className="relative mx-auto max-w-[560px]"
              style={{ perspective: 1100 }}
            >
              <span className="absolute -top-3 left-2 z-30 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                Demo preview
              </span>

              <motion.div
                style={reduce ? undefined : { rotateY, rotateX, transformStyle: 'preserve-3d' }}
                className="relative"
              >
                {/* Browser window */}
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl shadow-blue-900/15 ring-1 ring-slate-200">
                  <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span className="ml-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
                      <Search size={12} aria-hidden="true" /> yourbusiness.in
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={industry.id}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASING }}
                      className="p-5 sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                            {industry.name}
                          </p>
                          <p className="mt-1 max-w-[340px] text-sm leading-snug text-slate-500">
                            {industry.tagline}
                          </p>
                        </div>
                        <span
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                          style={{ background: industry.accent }}
                          aria-hidden="true"
                        >
                          <IndustryIcon size={24} />
                        </span>
                      </div>

                      {/* Shopfront graphic */}
                      <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-slate-100" aria-hidden="true">
                        <div
                          className="h-4"
                          style={{
                            background: `repeating-linear-gradient(90deg, ${BLUE} 0 26px, #ffffff 26px 52px)`,
                          }}
                        />
                        <div className="flex items-end gap-3 bg-gradient-to-b from-blue-50 to-white px-4 pb-4 pt-5">
                          {industry.items.map((item, i) => (
                            <div key={item} className="flex-1">
                              <div
                                className="rounded-lg bg-white shadow-sm ring-1 ring-slate-100"
                                style={{ height: 44 + i * 14 }}
                              >
                                <div
                                  className="mx-auto mt-2 h-2 w-8 rounded-full"
                                  style={{ background: i === 1 ? industry.accent : '#DBEAFE' }}
                                />
                              </div>
                              <p className="mt-2 text-center text-[12px] font-bold leading-tight text-slate-700">
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-500/25">
                          <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-slate-800 ring-1 ring-slate-200">
                          <Phone size={15} aria-hidden="true" /> Call now
                        </span>
                        <span className="ml-auto hidden items-center gap-0.5 text-amber-400 sm:inline-flex" aria-hidden="true">
                          <Star size={15} fill="currentColor" />
                          <Star size={15} fill="currentColor" />
                          <Star size={15} fill="currentColor" />
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Phone in front */}
                <div
                  className="absolute -bottom-10 left-1 w-[132px] rounded-[26px] bg-slate-950 p-1.5 shadow-2xl shadow-slate-900/30 sm:-left-10 sm:w-[148px]"
                  style={{ transform: 'translateZ(70px)' }}
                >
                  <div className="overflow-hidden rounded-[21px] bg-white">
                    <div className="bg-blue-600 px-3 pb-2.5 pt-3 text-white">
                      <p className="truncate text-[12px] font-extrabold leading-tight text-white">{industry.name}</p>
                      <p className="text-[10px] font-medium text-blue-100">Open today · Call or message</p>
                    </div>
                    <div className="space-y-1.5 px-3 py-2.5" aria-hidden="true">
                      <div className="h-2 w-4/5 rounded-full bg-slate-200" />
                      <div className="h-2 w-3/5 rounded-full bg-slate-200" />
                      <div className="h-2 w-2/3 rounded-full bg-blue-100" />
                    </div>
                    <div className="px-3 pb-3">
                      <div className="relative">
                        {step === 1 && !reduce && (
                          <motion.span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-emerald-400/50"
                            animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeOut' }}
                          />
                        )}
                        <span
                          className={`relative flex items-center justify-center gap-1 rounded-full py-2 text-[12px] font-bold text-white transition-colors ${
                            step >= 1 ? 'bg-emerald-500' : 'bg-emerald-500/70'
                          }`}
                        >
                          <MessageCircle size={13} aria-hidden="true" /> WhatsApp
                        </span>
                      </div>
                      {step >= 1 && (
                        <p className="mt-1.5 flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-600">
                          <Check size={11} aria-hidden="true" /> Customer tapped
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Flying message bubble */}
                <AnimatePresence>
                  {step === 2 && !reduce && (
                    <motion.span
                      key={`fly-${industry.id}`}
                      aria-hidden="true"
                      className="absolute bottom-16 left-24 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/40"
                      initial={{ x: 0, y: 0, scale: 0.6, opacity: 0 }}
                      animate={{ x: [0, 130, 250], y: [0, -110, -185], scale: [0.6, 1.05, 0.85], opacity: [0, 1, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.15, ease: EASING }}
                    >
                      <MessageCircle size={17} />
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Enquiry card */}
                <AnimatePresence>
                  {step === 2 && (
                    <motion.div
                      key={`enquiry-${industry.id}`}
                      initial={reduce ? false : { opacity: 0, y: -14, scale: 0.92, rotate: 2 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: reduce ? 0 : 0.85 }}
                      className="absolute -right-2 -top-8 z-20 w-[240px] rounded-2xl bg-white p-3.5 shadow-2xl shadow-blue-900/20 ring-1 ring-slate-100 sm:-right-6"
                      style={{ transform: 'translateZ(90px)' }}
                    >
                      <p className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide text-emerald-600">
                        <BellRing size={14} aria-hidden="true" /> New enquiry
                      </p>
                      <p className="mt-1.5 rounded-xl rounded-tl-sm bg-emerald-50 px-3 py-2 text-[13px] font-medium leading-snug text-slate-800">
                        “{industry.enquiry}”
                      </p>
                      <p className="mt-1.5 text-[11px] font-semibold text-slate-400">
                        On your WhatsApp · just now
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Floor shadow */}
              <div
                aria-hidden="true"
                className="mx-auto mt-14 h-5 w-3/4 rounded-[100%] bg-blue-900/10 blur-md"
              />
            </div>

            {/* Step timeline */}
            <ol className="mx-auto mt-4 grid max-w-[560px] grid-cols-3 gap-2">
              {STEPS.map((s, i) => {
                const active = i === step;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => setStep(i)}
                      aria-current={active ? 'step' : undefined}
                      className={`h-full w-full rounded-2xl p-3 text-left transition-all ${
                        active
                          ? 'bg-white shadow-md shadow-blue-900/10 ring-2 ring-blue-500'
                          : 'bg-white/60 ring-1 ring-slate-200/80 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-extrabold ${
                          active ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="mt-2 block text-[13px] font-bold leading-snug text-slate-900">
                        {s.title}
                      </span>
                      <span className="mt-0.5 hidden text-[12px] leading-snug text-slate-500 sm:block">
                        {s.line}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

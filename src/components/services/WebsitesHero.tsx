import { useRef, useState } from 'react';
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
  ArrowDown,
  ArrowLeft,
  BellRing,
  Check,
  Clock3,
  KeyRound,
  LayoutTemplate,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Store,
  Tv,
  Refrigerator,
  Truck,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Websites hero — scroll pravas.
 * No business tabs, no step buttons, no auto-advance:
 * one demo business, and the page scroll tells the story —
 * visitor opens the website → trust builds → WhatsApp tap → enquiry.
 * Scroll down = story forward, scroll up = story back, stop = it stops.
 */

const EASING = [0.22, 1, 0.36, 1] as const;
const BLUE = '#4285F4';

const BIZ = {
  name: 'Sharma Electronics',
  tagline: 'TV, fridge, washing machine — best price in town',
  trustLine: 'Open today till 9 PM · Home delivery · Honest prices',
  items: ['Smart TVs', 'Fridges', 'Home delivery'],
  enquiry: 'Hi, what is the price of the 43-inch smart TV?',
  accent: '#F97316',
} as const;

const STEPS = [
  { title: 'Customer opens your website', line: 'On their phone, from Google or a shared link.' },
  { title: 'They see why to trust you', line: 'Clear products, open timings, honest prices.' },
  { title: 'Enquiry reaches your phone', line: 'One WhatsApp tap. You reply and win the customer.' },
] as const;

const FACTS = [
  { icon: Clock3, text: 'Time decided per project' },
  { icon: KeyRound, text: '100% code & domain in your name' },
  { icon: LayoutTemplate, text: 'Zero templates' },
  { icon: MessageCircle, text: 'WhatsApp + Call buttons' },
] as const;

const ITEM_ICONS = [Tv, Refrigerator, Truck] as const;

/** Fade + rise driven by scroll range [from, to] of the story progress. */
function Rise({
  p,
  from,
  to,
  className,
  children,
}: {
  p: MotionValue<number>;
  from: number;
  to: number;
  className?: string;
  children: React.ReactNode;
}) {
  const opacity = useTransform(p, [from, to], [1, 1]);
  const y = useTransform(p, [from, to], [10, 0]);
  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

/* ───────────────────────── the stage (browser + phone depth) ───────────────────────── */

function Stage({ p }: { p: MotionValue<number> }) {
  /* Scene 1 (0–0.33): the website opens, products appear. */
  const browserY = useTransform(p, [0, 0.3, 1], [26, 0, -8]);
  const browserRotateY = useTransform(p, [0, 1], [-9, -3]);
  const browserRotateX = useTransform(p, [0, 1], [5, 1]);
  const phoneY = useTransform(p, [0, 0.28], [40, 0]);
  const phoneRotate = useTransform(p, [0, 0.28], [-5, 0]);
  /* Scene 2 (0.33–0.66): trust — example line changes, stars + trust row. */
  const taglineOpacity = useTransform(p, [0.3, 0.42], [1, 0]);
  const taglineY = useTransform(p, [0.3, 0.42], [0, -8]);
  const trustOpacity = useTransform(p, [0.38, 0.5], [0, 1]);
  const trustY = useTransform(p, [0.38, 0.5], [10, 0]);
  const starsScale = useTransform(p, [0.44, 0.56], [0.6, 1]);
  const starsOpacity = useTransform(p, [0.44, 0.54], [0, 1]);
  /* Scene 3 (0.66–1): WhatsApp tap, message flies, enquiry lands. */
  const tapScale = useTransform(p, [0.66, 0.72, 0.78, 0.84], [1, 1.16, 1, 1]);
  const tapRingScale = useTransform(p, [0.66, 0.8], [1, 1.45]);
  const tapRingOpacity = useTransform(p, [0.66, 0.7, 0.8], [0, 0.55, 0]);
  const tappedOpacity = useTransform(p, [0.72, 0.8], [0, 1]);
  const flyX = useTransform(p, [0.7, 0.84], [0, 200]);
  const flyY = useTransform(p, [0.7, 0.84], [0, -160]);
  const flyOpacity = useTransform(p, [0.7, 0.74, 0.82, 0.87], [0, 1, 1, 0]);
  const flyScale = useTransform(p, [0.7, 0.78, 0.87], [0.6, 1.05, 0.85]);
  const enquiryX = useTransform(p, [0.76, 0.9], [70, 0]);
  const enquiryY = useTransform(p, [0.76, 0.9], [-24, 0]);
  const enquiryOpacity = useTransform(p, [0.76, 0.88], [0, 1]);
  const enquiryRotate = useTransform(p, [0.76, 0.9], [4, 0]);

  return (
    <div className="relative mx-auto w-full max-w-[560px]" style={{ perspective: 1100 }}>
      <span className="absolute -top-3 left-2 z-30 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
        Demo preview
      </span>
      {/* blue glow behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-[40px]"
        style={{ background: `radial-gradient(420px circle at 70% 20%, ${BLUE}26, transparent 65%)` }}
      />

      <motion.div
        className="relative"
        style={{ y: browserY, rotateY: browserRotateY, rotateX: browserRotateX, transformStyle: 'preserve-3d' }}
      >
        {/* Browser window — back layer */}
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl shadow-blue-900/15 ring-1 ring-slate-200">
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="ml-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
              <Search size={12} aria-hidden="true" /> yourbusiness.in
            </span>
          </div>

          <div className="p-4 pb-16 pl-24 sm:p-6 sm:pb-10 sm:pl-32">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{BIZ.name}</p>
                {/* example line changes with the scroll scene */}
                <div className="relative mt-1 h-10 max-w-[340px] sm:h-10">
                  <motion.p
                    className="absolute inset-0 text-sm leading-snug text-slate-500"
                    style={{ opacity: taglineOpacity, y: taglineY }}
                  >
                    {BIZ.tagline}
                  </motion.p>
                  <motion.p
                    className="absolute inset-0 flex items-start gap-1.5 text-sm font-semibold leading-snug text-slate-700"
                    style={{ opacity: trustOpacity, y: trustY }}
                  >
                    <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    {BIZ.trustLine}
                  </motion.p>
                </div>
              </div>
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-md sm:h-12 sm:w-12"
                style={{ background: BIZ.accent }}
                aria-hidden="true"
              >
                <Store size={24} />
              </span>
            </div>

            {/* Shopfront graphic — products rise in scene 1 */}
            <div className="mt-3 overflow-hidden rounded-xl ring-1 ring-slate-100 sm:mt-5" aria-hidden="true">
              <div
                className="h-3.5 sm:h-4"
                style={{ background: `repeating-linear-gradient(90deg, ${BLUE} 0 26px, #ffffff 26px 52px)` }}
              />
              <div className="flex items-end gap-3 bg-gradient-to-b from-blue-50 to-white px-4 pb-3 pt-4 sm:pb-4 sm:pt-5">
                {BIZ.items.map((item, i) => {
                  const ItemIcon = ITEM_ICONS[i];
                  return (
                  <Rise key={item} p={p} from={0.02 + i * 0.06} to={0.16 + i * 0.06} className="flex-1">
                    <div
                      className="flex flex-col items-center justify-center gap-1.5 rounded-lg bg-white shadow-sm ring-1 ring-slate-100"
                      style={{ height: 52 + i * 10 }}
                    >
                      <ItemIcon size={22} style={{ color: i === 1 ? BIZ.accent : BLUE }} />
                      <div
                        className="h-1.5 w-8 rounded-full"
                        style={{ background: i === 1 ? '#FED7AA' : '#DBEAFE' }}
                      />
                    </div>
                    <p className="mt-2 text-center text-[12px] font-bold leading-tight text-slate-700">{item}</p>
                  </Rise>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5 sm:mt-5">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-2.5 text-[13px] font-bold text-white sm:px-4 sm:text-sm shadow-md shadow-emerald-500/25">
                <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-slate-800 ring-1 ring-slate-200">
                <Phone size={15} aria-hidden="true" /> Call now
              </span>
              <motion.span
                className="ml-auto hidden items-center gap-0.5 text-amber-400 sm:inline-flex"
                style={{ scale: starsScale, opacity: starsOpacity }}
                aria-hidden="true"
              >
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
              </motion.span>
            </div>
          </div>
        </div>

        {/* Phone — front layer */}
        <motion.div
          className="absolute -bottom-16 left-0 w-[126px] rounded-[26px] bg-slate-950 p-1.5 shadow-2xl shadow-slate-900/30 sm:-bottom-[72px] sm:-left-14 sm:w-[148px]"
          style={{ y: phoneY, rotate: phoneRotate, transform: 'translateZ(70px)' }}
        >
          <div className="overflow-hidden rounded-[21px] bg-white">
            <div className="bg-blue-600 px-3 pb-2.5 pt-3 text-white">
              <p className="whitespace-nowrap text-[10.5px] font-extrabold leading-tight text-white sm:text-[12px]">{BIZ.name}</p>
              <p className="text-[10px] font-medium text-blue-100">Open today · Call or message</p>
            </div>
            <div className="space-y-1.5 px-3 py-2.5" aria-hidden="true">
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="h-2 w-3/5 rounded-full bg-slate-200" />
              <div className="h-2 w-2/3 rounded-full bg-blue-100" />
            </div>
            <div className="px-3 pb-3">
              <div className="relative">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-emerald-400/50"
                  style={{ scale: tapRingScale, opacity: tapRingOpacity }}
                />
                <motion.span
                  className="relative flex items-center justify-center gap-1 rounded-full bg-emerald-500 py-2 text-[12px] font-bold text-white"
                  style={{ scale: tapScale }}
                >
                  <MessageCircle size={13} aria-hidden="true" /> WhatsApp
                </motion.span>
              </div>
              <motion.p
                className="mt-1.5 flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-600"
                style={{ opacity: tappedOpacity }}
              >
                <Check size={11} aria-hidden="true" /> Customer tapped
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Flying message bubble */}
        <motion.span
          aria-hidden="true"
          className="absolute bottom-14 left-20 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/40 sm:left-24"
          style={{ x: flyX, y: flyY, opacity: flyOpacity, scale: flyScale }}
        >
          <MessageCircle size={17} />
        </motion.span>

        {/* Enquiry card — lands in scene 3 */}
        <motion.div
          className="pointer-events-none absolute -right-1 -top-9 z-20 w-[218px] rounded-2xl bg-white p-3.5 shadow-2xl shadow-blue-900/20 ring-1 ring-slate-100 sm:-right-6 sm:-top-8 sm:w-[240px]"
          style={{
            x: enquiryX,
            y: enquiryY,
            opacity: enquiryOpacity,
            rotate: enquiryRotate,
            transform: 'translateZ(90px)',
          }}
        >
          <p className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide text-emerald-600">
            <BellRing size={14} aria-hidden="true" /> New enquiry
          </p>
          <p className="mt-1.5 rounded-xl rounded-tl-sm bg-emerald-50 px-3 py-2 text-[13px] font-medium leading-snug text-slate-800">
            “{BIZ.enquiry}”
          </p>
          <p className="mt-1.5 text-[11px] font-semibold text-slate-400">On your WhatsApp · just now</p>
        </motion.div>
      </motion.div>

      {/* Floor shadow */}
      <div aria-hidden="true" className="mx-auto mt-20 h-5 w-3/4 rounded-[100%] bg-blue-900/10 blur-md sm:mt-14" />
    </div>
  );
}

/* ───────────────────────── left words + step captions ───────────────────────── */

function HeroWords() {
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hi VOOO LABS, I want a business website that brings enquiries. Please tell me the price and time.',
  )}`;
  return (
    <div>
      <Link
        to="/services"
        className="mb-5 hidden w-fit items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-950 sm:flex lg:mb-7"
      >
        <ArrowLeft size={15} />
        <span>All Services</span>
      </Link>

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
        className="mt-3 text-[31px] font-extrabold leading-[1.08] tracking-[-0.02em] text-slate-950 sm:mt-5 sm:text-5xl lg:text-[56px]"
      >
        A website that brings <span className="text-blue-600">enquiries</span>, not just visitors.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14, ease: EASING }}
        className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:mt-5 sm:text-lg lg:max-w-[500px]"
      >
        <span className="sm:hidden">
          Opens on their phone. One tap to WhatsApp or Call. Keep scrolling and watch it happen.
        </span>
        <span className="hidden sm:inline">
          Your customer opens your website on their phone, understands your business in seconds,
          and taps one button to message you on WhatsApp or call you. Keep scrolling and watch it
          happen.
        </span>
      </motion.p>

      <motion.ul
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.22, ease: EASING }}
        className="mt-6 hidden max-w-[520px] grid-cols-2 gap-2 sm:grid"
      >
        {FACTS.map((f) => (
          <li
            key={f.text}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200/80"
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
        className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-8"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#0A0F1E] px-5 text-[15px] font-bold text-white shadow-lg shadow-slate-900/15 transition-transform hover:-translate-y-0.5 sm:min-h-[52px] sm:px-6"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Ask price &amp; time on WhatsApp
        </a>
        <a
          href="#website-included"
          className="hidden min-h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 transition-transform hover:-translate-y-0.5 sm:inline-flex"
        >
          See what&apos;s included
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </motion.div>
    </div>
  );
}

/** Story captions — read-only, the scroll moves them. No buttons. */
function StepCaptions({ active }: { active: number }) {
  return (
    <ol className="mx-auto mt-24 grid w-full max-w-[560px] sm:mt-20 grid-cols-3 gap-2" aria-hidden="true">
      {STEPS.map((s, i) => {
        const isActive = i === active;
        const isDone = i < active;
        return (
          <li
            key={s.title}
            className={`flex items-start gap-1.5 rounded-2xl p-2 transition-all duration-500 sm:block sm:p-3 ${
              isActive
                ? 'bg-white shadow-md shadow-blue-900/10 ring-2 ring-blue-500'
                : 'bg-white/50 ring-1 ring-slate-200/70'
            }`}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold sm:h-6 sm:w-6 sm:text-[12px] ${
                isActive || isDone ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'
              }`}
            >
              {isDone ? <Check size={13} strokeWidth={3} /> : i + 1}
            </span>
            <span
              className={`block text-[11px] font-bold leading-tight sm:mt-2 sm:text-[13px] sm:leading-snug ${
                isActive ? 'text-slate-900' : 'text-slate-500'
              }`}
            >
              {s.title}
            </span>
            <span className="mt-0.5 hidden text-[12px] leading-snug text-slate-500 sm:block">{s.line}</span>
          </li>
        );
      })}
    </ol>
  );
}

function StaticStage() {
  const end = useMotionValue(1);
  return <Stage p={end} />;
}

/* ───────────────────────── section ───────────────────────── */

export default function WebsitesHero() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold: first scene fully readable before it moves,
  // last scene stays before the section releases.
  const progress = useTransform(scrollYProgress, [0, 0.07, 0.93, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['1.5%', '-1.5%']);

  return (
    <section
      className="relative border-b border-blue-100 bg-gradient-to-b from-[#EEF4FE] via-[#F7FAFF] to-white text-left"
      aria-label="Business websites that bring enquiries"
    >
      {/* full copy for crawlers / screen readers */}
      <div className="sr-only">
        <p>
          Your customer opens your website on their phone, understands your business in seconds,
          and taps one button to message you on WhatsApp or call you.
        </p>
        <p>
          Demo preview: {BIZ.name} — {BIZ.tagline}. {BIZ.trustLine}. Products: {BIZ.items.join(', ')}.
          New enquiry on WhatsApp: “{BIZ.enquiry}”
        </p>
        <ol>
          {STEPS.map((s) => (
            <li key={s.title}>
              {s.title}. {s.line}
            </li>
          ))}
        </ol>
        <ul>
          {FACTS.map((f) => (
            <li key={f.text}>{f.text}</li>
          ))}
        </ul>
      </div>

      {reduce ? (
        <div className="relative mx-auto max-w-6xl overflow-hidden px-5 pb-16 pt-28 sm:px-6 sm:pt-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <HeroWords />
            </div>
            <div className="lg:col-span-6">
              <StaticStage />
              <StepCaptions active={STEPS.length - 1} />
            </div>
          </div>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[280dvh] lg:h-[300dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            {/* giant ghost word drifting behind, depth layer */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-24 select-none whitespace-nowrap text-[13vw] font-extrabold leading-none tracking-tight text-blue-600/[0.06] lg:text-[118px]"
              style={{ x: ghostX }}
            >
              ENQUIRY
            </motion.span>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[92px] pt-[92px] sm:px-6 sm:pb-24 lg:pt-[104px]">
              <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-6">
                  <HeroWords />
                </div>
                <div className="lg:col-span-6">
                  <div className="h-[320px] sm:h-auto">
                    <div className="origin-top max-sm:scale-[0.74]">
                      <Stage p={progress} />
                    </div>
                  </div>
                  <StepCaptions active={active} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

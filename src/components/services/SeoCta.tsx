import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Check,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const EASING = [0.22, 1, 0.36, 1] as const;

/* Pick a way — the poster, colour and WhatsApp message change with it. */
const WAYS = [
  {
    id: 'search',
    label: 'Google Search',
    tag: 'SEO',
    benefit: 'More calls from Google',
    color: '#F97316',
    soft: '#FFF1E4',
    tint: '#FFF6ED',
    word: 'SEARCH',
    icon: Search,
    message:
      'Hi VOOO LABS, customers cannot find us on Google Search. Please tell me how SEO can help, with price and time.',
  },
  {
    id: 'ai',
    label: 'AI Search',
    tag: 'GEO · AEO',
    benefit: 'AI recommends your name',
    color: '#7C3AED',
    soft: '#F1EAFE',
    tint: '#F7F2FF',
    word: 'AI SAYS',
    icon: Bot,
    message:
      'Hi VOOO LABS, we want AI to recommend our business when customers ask. Please tell me how GEO and AEO can help, with price and time.',
  },
  {
    id: 'maps',
    label: 'Google Maps',
    tag: 'MAPS',
    benefit: 'Nearby customers find you',
    color: '#5B5BD6',
    soft: '#ECECFC',
    tint: '#F3F3FE',
    word: 'NEAR YOU',
    icon: MapPin,
    message:
      'Hi VOOO LABS, nearby customers should find us on Google Maps. Please tell me how you can set up our profile, with price and time.',
  },
  {
    id: 'ads',
    label: 'Google Ads',
    tag: 'ADS',
    benefit: 'Ads can show from day one',
    color: '#0A0F1E',
    soft: '#FFE9D6',
    tint: '#FFF4E8',
    word: 'DAY ONE',
    icon: Megaphone,
    message:
      'Hi VOOO LABS, we want calls from Google Ads from day one. Please tell me the budget we need and your price.',
  },
] as const;

type Way = (typeof WAYS)[number];

function WayVisual({ way, still }: { way: Way; still: boolean }) {
  const pop = (delay: number) =>
    still
      ? {}
      : {
          initial: { opacity: 0, y: 14, scale: 0.94 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { delay, type: 'spring' as const, stiffness: 300, damping: 22 },
        };

  if (way.id === 'search') {
    return (
      <div className="flex flex-col gap-2.5">
        <motion.div {...pop(0)} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-md">
          <Search size={16} className="text-[#F97316]" />
          <span className="text-sm font-semibold text-slate-800">best shop near me</span>
        </motion.div>
        <motion.div {...pop(0.12)} className="rounded-2xl bg-white p-4 shadow-lg ring-2 ring-[#F97316]">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-slate-950">Your Business</span>
            <span className="rounded-full bg-[#F97316] px-2.5 py-0.5 text-xs font-black text-white">#1</span>
          </div>
          <div className="mt-1.5 flex gap-0.5 text-[#F97316]">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} size={14} fill="currentColor" />
            ))}
          </div>
          <div className="mt-3 flex gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E4] px-3 py-1.5 text-slate-800"><Phone size={12} /> Call</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E4] px-3 py-1.5 text-slate-800"><MessageCircle size={12} /> WhatsApp</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E4] px-3 py-1.5 text-slate-800"><Navigation size={12} /> Directions</span>
          </div>
        </motion.div>
      </div>
    );
  }

  if (way.id === 'ai') {
    return (
      <div className="flex flex-col gap-2.5">
        <motion.div {...pop(0)} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white shadow-md">
          Who is the best shop near me?
        </motion.div>
        <motion.div {...pop(0.14)} className="max-w-[92%] rounded-2xl rounded-bl-md bg-white p-4 shadow-lg ring-1 ring-purple-100">
          <span className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#7C3AED]">
            <Bot size={14} /> AI answer
          </span>
          <p className="text-sm leading-relaxed text-slate-700">
            Go with{' '}
            <span className="rounded bg-[#F1EAFE] px-1 font-extrabold text-slate-950">Your Business</span>{' '}
            — clear prices, fast reply on WhatsApp, open today.
          </p>
        </motion.div>
      </div>
    );
  }

  if (way.id === 'maps') {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-[#E4E7FB] p-4 shadow-inner">
        <svg viewBox="0 0 320 130" className="w-full" aria-hidden="true">
          <path d="M0 90 C70 80 110 100 170 70 S280 40 320 55" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M40 0 C60 45 50 90 80 130" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M210 0 C200 50 230 90 215 130" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
          <motion.path
            d="M28 108 C90 96 150 92 205 62"
            stroke="#5B5BD6"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="1 10"
            initial={still ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: EASING }}
          />
        </svg>
        <motion.div
          {...pop(0.35)}
          className="absolute right-[16%] top-[16%] flex h-11 w-11 items-center justify-center rounded-full bg-[#5B5BD6] text-white shadow-[0_14px_24px_-10px_rgba(91,91,214,0.8)] ring-4 ring-white"
        >
          <MapPin size={20} fill="currentColor" />
        </motion.div>
        <motion.div {...pop(0.5)} className="relative mt-1 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 shadow-md">
          <span className="text-sm font-extrabold text-slate-950">Your Business</span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5B5BD6]">
            <Navigation size={12} /> Directions
          </span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      <motion.div {...pop(0)} className="rounded-2xl bg-white p-4 shadow-lg ring-1 ring-orange-100">
        <span className="rounded bg-[#0A0F1E] px-1.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
          Ad
        </span>
        <p className="mt-1.5 font-extrabold leading-snug text-slate-950">
          Your Business — Call or WhatsApp Today
        </p>
        <p className="mt-0.5 text-sm text-slate-500">yourbusiness.in · Open now</p>
      </motion.div>
      <motion.div {...pop(0.16)} className="flex items-center gap-2.5 rounded-2xl bg-[#0A0F1E] px-4 py-3 text-white shadow-lg">
        <MessageCircle size={18} className="shrink-0 text-orange-400" />
        <span className="text-sm font-bold">New WhatsApp enquiry received</span>
        <span className="ml-auto rounded-full bg-orange-500 px-2 py-0.5 text-[11px] font-black">DAY ONE</span>
      </motion.div>
    </div>
  );
}

export default function SeoCta() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  /* scroll depth: poster samor yeto, ghost shabda mage sarakto — fakt transform */
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const posterRotateY = useTransform(scrollYProgress, [0, 0.45, 1], [-13, -4, -1]);
  const posterRotateX = useTransform(scrollYProgress, [0, 0.45, 1], [6, 2, 0]);
  const posterY = useTransform(scrollYProgress, [0, 0.45, 1], [56, 0, -14]);
  const layerX = useTransform(scrollYProgress, [0, 1], [26, 6]);
  const layerY = useTransform(scrollYProgress, [0, 1], [34, 10]);
  const ghostX = useTransform(scrollYProgress, [0, 1], ['4%', '-8%']);
  const way = WAYS[active];
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(way.message)}`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="seo-cta"
      className="relative overflow-hidden border-t border-slate-100 pb-28 pt-16 text-left transition-colors duration-700 sm:pb-32 sm:pt-20"
      style={{ background: `linear-gradient(180deg, ${way.tint}, #ffffff)` }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none whitespace-nowrap text-[6rem] font-black leading-none tracking-tight transition-colors duration-700 sm:text-[9rem]"
        style={{ color: `${way.color}12`, x: reduce ? 0 : ghostX }}
      >
        {way.word}
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <span
            className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest transition-colors duration-500"
            style={{ color: way.color }}
          >
            Start getting found
          </span>
          <h2
            id="seo-cta"
            className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Pick your way.
            <br />
            We will do the rest.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            Choose the way that fits your business today. The WhatsApp message gets ready by
            itself — you just press send. Clear price and time before any work begins.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2" role="group" aria-label="Pick a way">
            {WAYS.map((w, i) => {
              const Icon = w.icon;
              const selected = i === active;
              return (
                <motion.button
                  key={w.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  animate={reduce ? undefined : { y: selected ? -6 : 0, rotate: selected ? -1 : 0, scale: selected ? 1.02 : 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="rounded-2xl bg-white p-4 text-left ring-1 transition-shadow"
                  style={{
                    boxShadow: selected
                      ? `0 22px 36px -18px ${w.color}80`
                      : '0 8px 20px -16px rgba(15,23,42,0.4)',
                    ['--tw-ring-color' as string]: selected ? w.color : '#e2e8f0',
                    outline: selected ? `2px solid ${w.color}` : 'none',
                    outlineOffset: -2,
                  }}
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: w.color }}
                  >
                    <Icon size={19} strokeWidth={2.4} />
                  </span>
                  <span className="mt-2.5 block text-base font-extrabold text-slate-950">
                    {w.label}
                    <span className="ml-2 align-middle text-[11px] font-black uppercase tracking-wider" style={{ color: w.color }}>
                      {w.tag}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-slate-500">{w.benefit}</span>
                </motion.button>
              );
            })}
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            {['No fake guarantee', 'Monthly honest report', 'Accounts in your name'].map((point) => (
              <li key={point} className="flex items-center gap-2 font-semibold text-slate-800">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-500"
                  style={{ backgroundColor: way.color }}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Mail size={17} /> {COMPANY.email}
            </a>
            <Link
              to="/contact?service=seo-ai"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full px-4 font-bold text-slate-800 transition hover:gap-3"
            >
              Contact form <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* 3D poster */}
        <div className="relative mx-auto w-full max-w-md" style={{ perspective: 1200 }}>
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-[2rem] transition-colors duration-700"
            style={{ backgroundColor: way.soft, x: reduce ? 16 : layerX, y: reduce ? 20 : layerY, rotate: 1.5 }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-3 translate-y-3 -rotate-1 rounded-[2rem] bg-white ring-1 ring-slate-200/70"
          />
          <motion.div
            className="relative rounded-[2rem] bg-white p-5 shadow-[0_36px_60px_-28px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 sm:p-6"
            style={{
              transformStyle: 'preserve-3d',
              rotateY: reduce ? 0 : posterRotateY,
              rotateX: reduce ? 0 : posterRotateX,
              y: reduce ? 0 : posterY,
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white transition-colors duration-500"
                style={{ backgroundColor: way.color }}
              >
                {way.label} · {way.tag}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Demo preview
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={way.id}
                initial={reduce ? false : { opacity: 0, rotateY: 14, x: 24 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, rotateY: -14, x: -24 }}
                transition={{ duration: 0.38, ease: EASING }}
              >
                <WayVisual way={way} still={reduce} />
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 rounded-2xl bg-[#E7F6EC] p-4 ring-1 ring-emerald-100">
              <span className="mb-1 block text-[11px] font-black uppercase tracking-wider text-emerald-700">
                Ready WhatsApp message
              </span>
              <AnimatePresence mode="wait">
                <motion.p
                  key={way.id}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASING }}
                  className="text-sm font-medium leading-relaxed text-slate-800"
                >
                  {way.message}
                </motion.p>
              </AnimatePresence>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex min-h-[56px] items-center justify-center gap-2.5 rounded-full text-base font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              style={{ backgroundColor: way.color, boxShadow: `0 18px 32px -16px ${way.color}` }}
            >
              <MessageCircle size={20} strokeWidth={2.4} />
              Send this on WhatsApp
            </a>
            <p className="mt-3 text-center text-xs font-medium text-slate-500">
              This page sends nothing. WhatsApp opens — you press send.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

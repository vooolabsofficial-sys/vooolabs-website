import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  CalendarClock,
  Check,
  Gauge,
  Globe,
  KeyRound,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

/**
 * Websites included — scroll pravas.
 * The phone stays pinned and its parts join one by one as you scroll
 * (domain, SSL, WhatsApp, Google…): the anatomy builds itself.
 * No tabs, no auto-rotate — scroll is the only control.
 */

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

type Part = {
  id: string;
  icon: typeof Gauge;
  title: string;
  short: string;
  detail: string;
};

const PARTS: Part[] = [
  {
    id: 'fast',
    icon: Gauge,
    title: 'Fast on every phone',
    short: 'Opens quickly, even on slow internet',
    detail:
      'Lightweight code, no heavy template bloat. Your page opens fast on any phone, so customers stay instead of leaving.',
  },
  {
    id: 'clear',
    icon: Sparkles,
    title: 'Clear in 5 seconds',
    short: 'What you sell, said simply',
    detail:
      'One clear message on the first screen: what you sell, who it is for, and why you. No confusing words.',
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    title: 'One-tap WhatsApp & Call',
    short: 'Always in sight, never hidden',
    detail:
      'Big WhatsApp and Call buttons stay in sight on every page. One tap and the customer is talking to you.',
  },
  {
    id: 'seo',
    icon: Search,
    title: 'Google SEO setup',
    short: 'Built so Google can find you',
    detail:
      'Proper titles, page structure and business details are set up from day one, so Google and AI search can read and show your website.',
  },
  {
    id: 'maps',
    icon: MapPin,
    title: 'Google Maps connected',
    short: 'Customers reach you easily',
    detail:
      'Your location and directions are connected, so nearby customers can find your shop and reach you without asking.',
  },
  {
    id: 'ssl',
    icon: Lock,
    title: 'SSL security lock',
    short: 'The lock sign customers trust',
    detail:
      'Your website opens with the secure lock sign. Customers see it is safe, and Google trusts it more.',
  },
  {
    id: 'domain',
    icon: Globe,
    title: 'Domain & hosting setup',
    short: 'We set up everything for you',
    detail:
      'Domain name, hosting and all technical setup is done by us, in your name. You do not touch any settings.',
  },
  {
    id: 'code',
    icon: KeyRound,
    title: '100% code is yours',
    short: 'No lock-in, ever',
    detail:
      'The full source code, domain and hosting stay in your name. You are never locked to us or anyone else.',
  },
  {
    id: 'time',
    icon: CalendarClock,
    title: 'Time decided per project',
    short: 'Clear time before we start',
    detail:
      'Time is decided after we see your project. Price and time are clear before work begins. No surprises.',
  },
  {
    id: 'warranty',
    icon: ShieldCheck,
    title: '30-day warranty',
    short: 'Support after launch',
    detail:
      'After launch, any bug is fixed free for 30 days. Our team supports your website.',
  },
];

const N = PARTS.length;
const partIndex = (id: string) => PARTS.findIndex((p) => p.id === id);

/**
 * One phone zone / badge. It joins the phone when the scroll reaches
 * its part, and stays joined. Before that it is a faint ghost outline,
 * so you can see the anatomy filling up.
 */
function Join({
  p,
  index,
  className,
  children,
}: {
  p: MotionValue<number>;
  index: number;
  className?: string;
  children: React.ReactNode;
}) {
  const from = index / N;
  const opacity = useTransform(p, [from, from + 0.055], [0.16, 1]);
  const y = useTransform(p, [from, from + 0.055], [16, 0]);
  const scale = useTransform(p, [from, from + 0.055], [0.94, 1]);
  return (
    <motion.div className={className} style={{ opacity, y, scale }}>
      {children}
    </motion.div>
  );
}

function zone(active: boolean) {
  return `relative rounded-2xl transition-shadow duration-500 ${
    active
      ? 'ring-[3px] ring-[#4285F4] ring-offset-2 ring-offset-white shadow-[0_18px_35px_-18px_rgba(66,133,244,0.65)] z-10'
      : 'ring-1 ring-slate-200'
  }`;
}

function PhoneAnatomy({ p, activeId }: { p: MotionValue<number>; activeId: string }) {
  const on = (id: string) => activeId === id;
  const pinY = useTransform(p, [partIndex('maps') / N, partIndex('maps') / N + 0.08], [-14, 0]);

  const badge = (id: string, pos: string, rotate: string, icon: React.ReactNode, label: string) => (
    <Join p={p} index={partIndex(id)} className={`absolute z-20 hidden sm:block ${pos}`}>
      <span
        className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-[11px] font-extrabold shadow-lg transition-colors duration-500 ${rotate} ${
          on(id) ? 'bg-[#4285F4] text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200'
        }`}
        aria-hidden="true"
      >
        {icon} {label}
      </span>
    </Join>
  );

  return (
    <div className="relative mx-auto w-[272px] max-w-full sm:w-[300px]" style={{ perspective: 1100 }}>
      {badge('code', '-left-24 top-8', '-rotate-6', <KeyRound className="h-3.5 w-3.5" />, '100% code yours')}
      {badge(
        'time',
        '-right-24 top-40',
        'rotate-3',
        <CalendarClock className="h-3.5 w-3.5" />,
        'Time decided per project',
      )}
      {badge('warranty', '-left-20 bottom-14', '-rotate-3', <ShieldCheck className="h-3.5 w-3.5" />, '30-day warranty')}

      <div
        className="relative rounded-[38px] border border-slate-300 bg-white p-2.5 shadow-[0_45px_80px_-35px_rgba(15,23,42,0.5)] [transform:rotateY(-7deg)_rotateX(3deg)]"
        role="img"
        aria-label="A business website on a phone, building up part by part as you scroll"
      >
        <div
          className="absolute left-1/2 top-2.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-slate-900/85"
          aria-hidden="true"
        />
        <div className="space-y-2.5 overflow-hidden rounded-[30px] bg-slate-50 px-3 pb-3 pt-8" aria-hidden="true">
          {/* address bar: SSL + domain join here */}
          <Join p={p} index={partIndex('ssl')}>
            <div className={`${zone(on('ssl') || on('domain'))} flex items-center gap-1.5 bg-white px-3 py-2`}>
              <Lock className={`h-3.5 w-3.5 shrink-0 ${on('ssl') ? 'text-[#4285F4]' : 'text-emerald-600'}`} />
              <span className="truncate text-[11px] font-bold text-slate-700">yourbusiness.in</span>
              {on('ssl') && (
                <span className="ml-auto text-[9px] font-extrabold uppercase tracking-wide text-[#4285F4]">Secure</span>
              )}
              {on('domain') && (
                <span className="ml-auto text-[9px] font-extrabold uppercase tracking-wide text-[#4285F4]">
                  In your name
                </span>
              )}
            </div>
          </Join>

          {/* hero: clear message + fast badge */}
          <Join p={p} index={partIndex('fast')}>
            <div className={`${zone(on('clear') || on('fast'))} bg-[#4285F4] px-4 py-4 text-white`}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-[15px] font-extrabold leading-snug">
                  TVs, fridges &amp; more,
                  <br />
                  at honest prices.
                </p>
                <span
                  className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-extrabold transition-colors duration-500 ${
                    on('fast') ? 'bg-white text-[#4285F4]' : 'bg-white/20 text-white'
                  }`}
                >
                  <Gauge className="h-3 w-3" /> FAST
                </span>
              </div>
              <p className="mt-1 text-[10px] font-medium text-white/85">
                Sharma Electronics · Open today till 9 PM
              </p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold text-[#4285F4]">
                  See products
                </span>
                <span className="rounded-full bg-white/20 px-3 py-1.5 text-[10px] font-bold text-white">
                  ★ Trusted shop
                </span>
              </div>
            </div>
          </Join>

          {/* Google search card */}
          <Join p={p} index={partIndex('seo')}>
            <div className={`${zone(on('seo'))} bg-white px-3.5 py-3`}>
              <p className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                <Search className="h-3 w-3" /> best electronics shop near me
              </p>
              <p className="mt-1.5 text-[12px] font-extrabold text-[#4285F4]">
                Your Business — Sharma Electronics
              </p>
              <p className="text-[10px] text-slate-500">yourbusiness.in · TVs, fridges, washing machines</p>
            </div>
          </Join>

          {/* maps strip */}
          <Join p={p} index={partIndex('maps')}>
            <div className={`${zone(on('maps'))} relative overflow-hidden bg-blue-50 px-3.5 py-3`}>
              <svg viewBox="0 0 240 44" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path
                  d="M0 34 C60 34 80 10 140 12 L240 12"
                  fill="none"
                  stroke="#BFDBFE"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path d="M20 44 C40 24 90 26 150 20" fill="none" stroke="#DBEAFE" strokeWidth="6" strokeLinecap="round" />
              </svg>
              <p className="relative flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800">
                <motion.span
                  style={{ y: pinY }}
                  className="grid h-6 w-6 place-items-center rounded-full bg-[#F97316] text-white shadow"
                >
                  <MapPin className="h-3.5 w-3.5" />
                </motion.span>
                Find us on Google Maps
              </p>
              <p className="relative mt-0.5 pl-8 text-[10px] font-medium text-slate-500">
                Tap for directions to the shop
              </p>
            </div>
          </Join>

          {/* whatsapp / call dock */}
          <Join p={p} index={partIndex('whatsapp')}>
            <div className={`${zone(on('whatsapp'))} flex gap-2 bg-white p-2`}>
              <span className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[12px] font-extrabold text-white">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </span>
              <span className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-[12px] font-extrabold text-white">
                <Phone className="h-4 w-4" /> Call now
              </span>
            </div>
          </Join>
        </div>
      </div>
      <div
        className="pointer-events-none absolute -bottom-5 left-8 right-8 h-5 rounded-full bg-slate-900/15 blur-lg"
        aria-hidden="true"
      />
    </div>
  );
}

/** Read-only part row — highlights as the scroll reaches it. Not a button. */
function PartRow({ part, state }: { part: Part; state: 'active' | 'done' | 'todo' }) {
  const Icon = part.icon;
  return (
    <li
      aria-hidden="true"
      className={`flex min-h-[52px] items-center gap-3 rounded-2xl px-3.5 py-2 transition-all duration-500 ${
        state === 'active'
          ? 'bg-[#4285F4] text-white shadow-[0_20px_35px_-18px_rgba(66,133,244,0.8)]'
          : state === 'done'
            ? 'bg-blue-50 text-slate-900 ring-1 ring-blue-100'
            : 'bg-slate-50 text-slate-500 ring-1 ring-slate-200/80'
      }`}
    >
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
          state === 'active' ? 'bg-white/20 text-white' : 'bg-white text-[#4285F4] ring-1 ring-slate-200'
        }`}
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[14.5px] font-extrabold leading-snug">{part.title}</span>
        <span className={`block truncate text-xs font-medium ${state === 'active' ? 'text-white/85' : 'text-slate-500'}`}>
          {part.short}
        </span>
      </span>
      {state !== 'todo' && <Check className="ml-auto h-5 w-5 shrink-0" aria-hidden="true" />}
    </li>
  );
}

function DetailCard({ part, index }: { part: Part; index: number }) {
  const Icon = part.icon;
  return (
    <div className="rounded-3xl bg-blue-50/70 p-5 ring-1 ring-blue-100 sm:p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={part.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASING }}
        >
          <p className="flex items-center gap-2 text-lg font-extrabold text-slate-950">
            <Icon className="h-5 w-5 shrink-0" style={{ color: BLUE }} aria-hidden="true" />
            {part.title}
            <span className="ml-auto text-xs font-extrabold uppercase tracking-widest text-slate-400">
              {index + 1} / {N}
            </span>
          </p>
          <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-slate-700">{part.detail}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StaticPhone() {
  const end = useMotionValue(1);
  return <PhoneAnatomy p={end} activeId="warranty" />;
}

/* ───────────────────────── section ───────────────────────── */

export default function WebsitesIncluded() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Entry + exit hold; each part then gets an equal slice with its own
  // join moment and a readable hold before the next part joins.
  const progress = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0, 1, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });
  const ghostX = useTransform(progress, [0, 1], ['2%', '-12%']);
  const part = PARTS[active];

  return (
    <section
      id="website-included"
      className="relative scroll-mt-24 bg-white text-left"
      aria-label="Everything included in your website"
    >
      <div className="sr-only">
        <ul>
          {PARTS.map((p) => (
            <li key={p.id}>
              {p.title}: {p.detail}
            </li>
          ))}
        </ul>
        <p>
          All ten parts are included in every website we build — setup, security, Google, ownership
          and support.
        </p>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
        >
          <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest" style={{ color: BLUE }}>
            Everything included
          </span>
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            Fast. Found on Google. One-tap WhatsApp.
          </h2>
          <p className="mt-3 max-w-xl text-base font-medium text-slate-600">
            Keep scrolling. Watch each part join your website, one by one — nothing is extra,
            nothing is hidden.
          </p>
        </motion.div>
      </div>

      {reduce ? (
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <StaticPhone />
              <p className="mt-8 text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Demo preview · your website, part by part
              </p>
            </div>
            <ul className="space-y-4">
              {PARTS.map((p) => (
                <li key={p.id} className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <p className="flex items-center gap-2 text-base font-extrabold text-slate-950">
                    <p.icon className="h-5 w-5" style={{ color: BLUE }} aria-hidden="true" />
                    {p.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{p.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-sm font-semibold text-slate-600">
            All ten parts are included in every website we build — setup, security, Google,
            ownership and support.
          </p>
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[355dvh] lg:h-[375dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-0 select-none whitespace-nowrap text-[26vw] font-black leading-none tracking-tight text-blue-50 lg:text-[170px]"
              style={{ x: ghostX }}
            >
              ALL IN
            </motion.span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: `radial-gradient(680px circle at 22% 40%, ${BLUE}14, transparent 62%)` }}
            />

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[92px] pt-[92px] sm:px-6 sm:pb-24 lg:pt-[104px]">
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <div>
                  <div className="h-[406px] sm:h-auto">
                    <div className="origin-top max-sm:scale-[0.84]">
                      <PhoneAnatomy p={progress} activeId={part.id} />
                    </div>
                  </div>
                  <p className="mt-7 hidden text-center text-[11px] font-bold uppercase tracking-widest text-slate-400 lg:block">
                    Demo preview · your website, part by part
                  </p>
                </div>

                <div>
                  {/* desktop: full read-only list */}
                  <ul className="hidden grid-cols-2 gap-2 lg:grid">
                    {PARTS.map((p, i) => (
                      <PartRow
                        key={p.id}
                        part={p}
                        state={i === active ? 'active' : i < active ? 'done' : 'todo'}
                      />
                    ))}
                  </ul>
                  <div className="lg:mt-4">
                    <DetailCard part={part} index={active} />
                  </div>
                  <p className="mt-4 hidden text-sm font-semibold text-slate-600 lg:block">
                    All ten parts are included in every website we build — setup, security, Google,
                    ownership and support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

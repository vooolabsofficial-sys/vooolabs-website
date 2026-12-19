import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, Boxes, Check, Globe, HeartPulse, LayoutDashboard, MapPin,
  MessageSquare, Search, Sparkles, Store, Truck, Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * "Pick your business. Watch it grow."
 *
 * No client screenshots or permissions yet, so this must never look like a
 * portfolio. Instead the visitor picks a business type like theirs and
 * watches that one business grow through four stages: website, customer
 * portal, business software, then being found on Google and AI.
 * Every scene is labelled "Demo preview".
 */

type Business = {
  id: string;
  icon: typeof Store;
  name: string;
  line: string;
  domain: string;
  hero: string;
  items: string[];
  enquiry: string;
  portalTitle: string;
  portalSteps: string[];
  softwareRows: { label: string; tag: string }[];
  query: string;
};

const BUSINESSES: Business[] = [
  {
    id: 'shop',
    icon: Store,
    name: 'Shop / Showroom',
    line: 'Products, prices, walk-ins',
    domain: 'yourshop.in',
    hero: 'New stock every week. Visit or order on WhatsApp.',
    items: ['New arrivals', 'Best prices', 'Home delivery'],
    enquiry: 'New enquiry: “Is this in stock?”',
    portalTitle: 'Customer order status',
    portalSteps: ['Order placed', 'Packed', 'Out for delivery'],
    softwareRows: [
      { label: 'Customers & follow-ups', tag: 'Reminder set' },
      { label: 'Stock', tag: 'Low-stock alert' },
      { label: 'GST billing', tag: 'Invoice ready' },
    ],
    query: 'best shop near me',
  },
  {
    id: 'clinic',
    icon: HeartPulse,
    name: 'Clinic / Doctor',
    line: 'Appointments, patients, reports',
    domain: 'yourclinic.in',
    hero: 'Book your appointment in one tap.',
    items: ['Doctors & timings', 'Book visit', 'Reports online'],
    enquiry: 'New enquiry: “Appointment tomorrow?”',
    portalTitle: 'Patient visit status',
    portalSteps: ['Appointment booked', 'Visit done', 'Report ready'],
    softwareRows: [
      { label: 'Patient records', tag: 'Safe & private' },
      { label: 'Visit reminders', tag: 'Auto WhatsApp' },
      { label: 'Fees & billing', tag: 'Receipt ready' },
    ],
    query: 'best clinic near me',
  },
  {
    id: 'trader',
    icon: Truck,
    name: 'Trader / Wholesaler',
    line: 'Orders, stock, dealers',
    domain: 'yourtrading.in',
    hero: 'Wholesale rates. Fast dispatch across Maharashtra.',
    items: ['Product list', 'Dealer prices', 'Bulk orders'],
    enquiry: 'New enquiry: “Rate for 500 pieces?”',
    portalTitle: 'Dealer order status',
    portalSteps: ['Order received', 'Loaded', 'Delivered'],
    softwareRows: [
      { label: 'Dealer orders', tag: 'No missed order' },
      { label: 'Godown stock', tag: 'Live count' },
      { label: 'GST & e-way bill', tag: 'Ready' },
    ],
    query: 'wholesale supplier Maharashtra',
  },
  {
    id: 'service',
    icon: Wrench,
    name: 'Service Business',
    line: 'Jobs, visits, repeat customers',
    domain: 'yourservice.in',
    hero: 'Book a visit. We reach on time.',
    items: ['Our services', 'Book a visit', 'Past work'],
    enquiry: 'New enquiry: “Visit this Sunday?”',
    portalTitle: 'Job status for customer',
    portalSteps: ['Visit booked', 'Work in progress', 'Job done'],
    softwareRows: [
      { label: 'Job cards', tag: 'Nothing forgotten' },
      { label: 'Service reminders', tag: 'Repeat customers' },
      { label: 'Payments', tag: 'Pending list clear' },
    ],
    query: 'best service near me',
  },
];

const STAGES = [
  { label: 'Website', accent: '#4285F4', route: '/services/websites', caption: 'First, people find you and enquire in one tap.' },
  { label: 'Customer portal', accent: '#5B5BD6', route: '/services/web-apps', caption: 'Then customers track everything themselves — fewer calls.' },
  { label: 'Business software', accent: '#7C3AED', route: '/services/business-software', caption: 'Inside, your daily work runs in one system, not Excel.' },
  { label: 'Found on Google & AI', accent: '#F97316', route: '/seo-ai', caption: 'Finally, Google and AI answers send new customers to you.' },
];

function WebsiteScene({ b }: { b: Business }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
        <span className="h-2 w-2 rounded-full bg-[#F97316]" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500">{b.domain}</span>
      </div>
      <p className="pt-3 text-base font-extrabold leading-snug text-slate-900">{b.hero}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {b.items.map((item, i) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.15, duration: 0.35, ease: EASING }}
            className="rounded-full bg-[#4285F4]/10 px-2.5 py-1 text-[11px] font-bold text-[#4285F4]"
          >
            {item}
          </motion.span>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.65, duration: 0.4, ease: EASING }}
        className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800"
      >
        <MessageSquare size={14} /> {b.enquiry}
      </motion.div>
    </div>
  );
}

function PortalScene({ b }: { b: Business }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
          <LayoutDashboard size={15} className="text-[#5B5BD6]" /> {b.portalTitle}
        </span>
        <span className="rounded-full bg-[#5B5BD6]/10 px-2 py-0.5 text-[10px] font-bold text-[#5B5BD6]">Live</span>
      </div>
      <ol className="mt-4 space-y-3">
        {b.portalSteps.map((step, i) => (
          <motion.li
            key={step}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.3, duration: 0.35, ease: EASING }}
            className="flex items-center gap-2.5 text-sm"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5B5BD6] text-white">
              <Check size={12} strokeWidth={3.5} />
            </span>
            <span className="font-semibold text-slate-800">{step}</span>
            {i === b.portalSteps.length - 1 && (
              <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                <MessageSquare size={11} /> Customer told on WhatsApp
              </span>
            )}
          </motion.li>
        ))}
      </ol>
      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">Your customer sees this on their phone. No status calls.</p>
    </div>
  );
}

function SoftwareScene({ b }: { b: Business }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
          <Boxes size={15} className="text-[#7C3AED]" /> Your daily work, one screen
        </span>
        <span className="font-mono text-[10px] text-slate-400">CRM · ERP · GST</span>
      </div>
      <ul className="mt-2 divide-y divide-slate-100">
        {b.softwareRows.map((row, i) => (
          <motion.li
            key={row.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.22, duration: 0.35, ease: EASING }}
            className="flex items-center justify-between py-3 text-sm"
          >
            <span className="font-semibold text-slate-800">{row.label}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED]/10 px-2 py-0.5 text-[10px] font-bold text-[#7C3AED]">
              <Check size={10} strokeWidth={3.5} /> {row.tag}
            </span>
          </motion.li>
        ))}
      </ul>
      <p className="border-t border-slate-100 pt-3 text-xs text-slate-500">Built around how your business already runs.</p>
    </div>
  );
}

function FoundScene({ b }: { b: Business }) {
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)]">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600">
          <Search size={13} className="text-[#F97316]" /> {b.query}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45, ease: EASING }}
          className="mt-3 rounded-xl border-2 border-[#F97316]/60 bg-[#F97316]/5 px-3 py-2.5"
        >
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
            <MapPin size={13} className="text-[#F97316]" /> Your Business <span className="rounded bg-[#F97316] px-1.5 py-0.5 text-[9px] font-bold text-white">#1</span>
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-slate-500">{b.domain} · Maharashtra</p>
        </motion.div>
        <p className="mt-2 px-1 text-xs text-slate-400">Other businesses below…</p>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.45, ease: EASING }}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-24px_rgba(10,15,30,0.35)]"
      >
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
          <Sparkles size={12} /> AI answer
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
          “For this, <strong className="text-slate-900">Your Business</strong> is a good option — see {b.domain}.”
        </p>
      </motion.div>
    </div>
  );
}

const SCENES = [WebsiteScene, PortalScene, SoftwareScene, FoundScene];

export default function WorkDemoSection() {
  const reduce = useReducedMotion() ?? false;
  const [business, setBusiness] = useState(0);
  const [stage, setStage] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (reduce || touched) return;
    const t = window.setInterval(() => setStage((s) => (s + 1) % STAGES.length), 3800);
    return () => window.clearInterval(t);
  }, [reduce, touched]);

  const b = BUSINESSES[business];
  const Scene = SCENES[stage];

  return (
    <section aria-labelledby="homepage-what-we-build" className="relative overflow-hidden border-t border-slate-200/80 bg-white px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl text-left">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#4285F4]">What we build</span>
          <h2 id="homepage-what-we-build" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Pick your business. <span className="text-[#5B5BD6]">Watch it grow.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            These are honest demo previews, not client work — we show real projects only with permission.
            Pick a business like yours and see what we would build, step by step.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          {/* Business picker */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:content-start" role="tablist" aria-label="Pick your business type">
            {BUSINESSES.map((item, i) => {
              const active = i === business;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => { setBusiness(i); setTouched(true); }}
                  className={`rounded-2xl border-2 p-4 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#5B5BD6] bg-[#5B5BD6]/5 shadow-[0_16px_36px_-24px_rgba(91,91,214,0.7)]'
                      : 'border-slate-200 bg-[#F8F9FC] hover:border-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2 text-sm font-extrabold text-slate-950 sm:text-base">
                    <item.icon size={18} className={active ? 'text-[#5B5BD6]' : 'text-slate-400'} />
                    {item.name}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500 sm:text-sm">{item.line}</span>
                </button>
              );
            })}
            <p className="col-span-2 hidden text-sm font-medium text-slate-500 lg:col-span-1 lg:block">
              Your project could be the next one here — shown only with your permission.
            </p>
          </div>

          {/* Growth stage */}
          <div className="rounded-3xl border border-slate-200/90 bg-[#F8F9FC] p-4 shadow-[0_20px_48px_-30px_rgba(10,15,30,0.4)] sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-950">
                <Globe size={16} style={{ color: STAGES[stage].accent }} />
                {b.name} · Step {stage + 1} of 4
              </span>
              <span className="rounded-full bg-slate-900 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">Demo preview</span>
            </div>

            <div className="flex min-h-[264px] items-center sm:min-h-[288px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${b.id}-${stage}`}
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: 0.35, ease: EASING }}
                  className="w-full"
                >
                  <Scene b={b} />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-4 text-center text-sm font-semibold text-slate-700" aria-live="polite">
              {STAGES[stage].caption}
            </p>

            {/* Stage progress */}
            <div className="mt-4 grid grid-cols-4 gap-1.5" role="tablist" aria-label="Growth steps">
              {STAGES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  role="tab"
                  aria-selected={i === stage}
                  onClick={() => { setStage(i); setTouched(true); }}
                  className="group text-left"
                >
                  <span
                    className="block h-1.5 rounded-full transition-all duration-300"
                    style={{ backgroundColor: i <= stage ? s.accent : '#E2E8F0' }}
                  />
                  <span className={`mt-1.5 block text-[10px] font-bold leading-tight sm:text-[11px] ${i === stage ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'}`}>
                    {s.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={STAGES[stage].route}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: STAGES[stage].accent }}
              >
                See this service <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                onClick={() => { setStage((stage + 1) % STAGES.length); setTouched(true); }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-slate-400"
              >
                Next step <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm font-medium text-slate-500 lg:hidden">
          Your project could be the next one here — shown only with your permission.
        </p>
      </div>
    </section>
  );
}

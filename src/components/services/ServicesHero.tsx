import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  Boxes,
  Check,
  FileSpreadsheet,
  Globe,
  MapPin,
  MessageCircle,
  PackageCheck,
  ReceiptText,
  Search,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Services page, first section — "The VOOO LABS Service Lane".
 *
 * Deliberately NOT the Home pattern (no left-choice / right-stage, no card
 * grid, tabs, slider or chat bubbles). Four shops stand in one Maharashtra
 * market lane. Tap a shop and its shutter rolls up: inside, that service is
 * shown actually working — enquiry slip, status counter, godown desk, or the
 * big signboard customers find on Google & AI.
 */

type ServiceKey = 'websites' | 'webapps' | 'software' | 'seo';

interface Shop {
  key: ServiceKey;
  shopNo: string;
  sign: string;
  boardLine: string;
  problem: string;
  service: string;
  gives: string;
  time: string;
  href: string;
  color: string;
  deep: string;
  tint: string;
  wall: string;
}

const SHOPS: Shop[] = [
  {
    key: 'websites',
    shopNo: 'Shop 01',
    sign: 'Website Shop',
    boardLine: 'Visitors come. Enquiries should too.',
    problem: 'People visit, but nobody calls or messages.',
    service: 'Business Website',
    gives: 'A fast website that turns visitors into WhatsApp enquiries.',
    time: 'Time decided per project',
    href: '/services/websites',
    color: '#4285F4',
    deep: '#2563C9',
    tint: '#EAF2FE',
    wall: '#F4F8FF',
  },
  {
    key: 'webapps',
    shopNo: 'Shop 02',
    sign: 'Status Counter',
    boardLine: 'No more “What is my status?” calls.',
    problem: 'Customers keep calling to ask, “What is my status?”',
    service: 'Web App / Customer Portal',
    gives: 'Customers check status themselves, so your phone stays free.',
    time: 'Time decided per project',
    href: '/services/web-apps',
    color: '#5B5BD6',
    deep: '#4343B8',
    tint: '#ECECFB',
    wall: '#F5F5FE',
  },
  {
    key: 'software',
    shopNo: 'Shop 03',
    sign: 'Office + Godown',
    boardLine: 'Excel mess becomes one clear system.',
    problem: 'Follow-ups, orders and bills live in Excel and notebooks.',
    service: 'Business Software (CRM)',
    gives: 'Follow-ups, orders, stock and GST bills in one clear screen.',
    time: 'Time decided per project',
    href: '/services/business-software',
    color: '#7C3AED',
    deep: '#6228C9',
    tint: '#F1EAFE',
    wall: '#F8F4FF',
  },
  {
    key: 'seo',
    shopNo: 'Shop 04',
    sign: 'Google Board',
    boardLine: 'Customers find you first.',
    problem: 'Customers search on Google and find my competitors.',
    service: 'Google & AI Visibility',
    gives: 'Customers find your business first on Google, Maps and AI answers.',
    time: 'Monthly work, honest report',
    href: '/seo-ai',
    color: '#F97316',
    deep: '#D95D08',
    tint: '#FEEEDD',
    wall: '#FFF7EF',
  },
];

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.55 + i * 0.28, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function ShopInterior({ shop }: { shop: Shop }) {
  const { key, color } = shop;

  if (key === 'websites') {
    return (
      <div className="relative flex h-full items-end justify-center gap-3 px-3 pb-4 pt-3 sm:gap-4">
        {/* shelf of products behind the counter */}
        <div className="absolute left-3 top-3 hidden w-16 flex-col gap-1.5 min-[420px]:flex" aria-hidden="true">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex items-end gap-1 border-b-2 border-slate-300/70 pb-1">
              <span className="h-4 w-3 rounded-[3px]" style={{ backgroundColor: `${color}55` }} />
              <span className="h-5 w-3 rounded-[3px] bg-slate-300/70" />
              <span className="h-3.5 w-3 rounded-[3px]" style={{ backgroundColor: `${color}33` }} />
            </div>
          ))}
          <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            Your products
          </p>
        </div>

        <motion.div
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="w-[104px] shrink-0 rounded-[1.15rem] border-[3px] border-slate-900 bg-white p-1.5 shadow-xl shadow-slate-900/15"
        >
          <div className="rounded-[0.85rem] bg-slate-50 px-2.5 py-2.5">
            <div className="h-1.5 w-8 rounded-full" style={{ backgroundColor: color }} />
            <p className="mt-1.5 text-[13px] font-extrabold leading-tight text-slate-900">
              Your Business
            </p>
            <p className="mt-0.5 text-[10.5px] leading-snug text-slate-600">
              Clear in 5 seconds.
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {['Services', 'Prices', 'Reviews'].map((c) => (
                <span key={c} className="rounded-full bg-white px-1.5 py-0.5 text-[9.5px] font-bold text-slate-700 ring-1 ring-slate-200">
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-1 rounded-full bg-[#22C55E] py-1.5 text-[10.5px] font-extrabold text-white">
              <MessageCircle size={10} /> WhatsApp us
            </div>
          </div>
        </motion.div>

        {/* enquiry slip sliding out of the counter printer */}
        <motion.div
          custom={2}
          variants={rise}
          initial="hidden"
          animate="show"
          className="relative mb-1 w-[118px] shrink-0 rotate-[-2deg] bg-white px-3 pb-3 pt-2 shadow-lg shadow-slate-900/10 [clip-path:polygon(0_0,100%_0,100%_calc(100%-6px),92%_100%,84%_calc(100%-6px),76%_100%,68%_calc(100%-6px),60%_100%,52%_calc(100%-6px),44%_100%,36%_calc(100%-6px),28%_100%,20%_calc(100%-6px),12%_100%,4%_calc(100%-6px),0_100%)]"
        >
          <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
            <ReceiptText size={10} /> New enquiry
          </p>
          <p className="mt-1 text-[12px] font-semibold leading-snug text-slate-800">
            “Hello, I want details and price.”
          </p>
          <p className="mt-1.5 border-t border-dashed border-slate-200 pt-1 text-[10px] font-bold text-slate-500">
            Straight to your WhatsApp
          </p>
        </motion.div>
      </div>
    );
  }

  if (key === 'webapps') {
    const stages = ['Booked', 'Working', 'Ready'];
    return (
      <div className="flex h-full flex-col items-center justify-end gap-3 px-3 pb-4 pt-3">
        <motion.div
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-slate-800 shadow-sm ring-1 ring-slate-200"
        >
          <Smartphone size={12} style={{ color }} />
          Customer logs in — no app download
        </motion.div>

        {/* the counter token board */}
        <motion.div
          custom={1}
          variants={rise}
          initial="hidden"
          animate="show"
          className="w-full max-w-[300px] rounded-xl border-2 border-slate-900 bg-white px-3 py-3 shadow-lg shadow-slate-900/10"
        >
          <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
            Order status board
          </p>
          <div className="mt-2.5 flex items-start">
            {stages.map((label, i) => (
              <div key={label} className="flex flex-1 items-start last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <motion.span
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.55 + i * 0.45, type: 'spring', stiffness: 260, damping: 16 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: color, opacity: i === 2 ? 1 : 0.45 + i * 0.25 }}
                  >
                    {i < 2 ? <Check size={14} /> : <PackageCheck size={14} />}
                  </motion.span>
                  <span className="text-[11px] font-bold text-slate-800">{label}</span>
                </div>
                {i < stages.length - 1 && (
                  <div className="mx-1 mt-4 h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.75 + i * 0.45, duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.p
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="flex items-center gap-1.5 rounded-full bg-[#DCF8C6] px-3 py-1.5 text-[12px] font-bold text-slate-800 shadow-sm"
        >
          <BellRing size={12} /> WhatsApp: “Your order is ready.”
        </motion.p>
      </div>
    );
  }

  if (key === 'software') {
    return (
      <div className="relative flex h-full items-end justify-center gap-4 px-3 pb-4 pt-3">
        {/* godown boxes, crossed-out Excel file on top */}
        <div className="relative hidden w-[104px] shrink-0 min-[420px]:block" aria-hidden="true">
          <motion.div
            custom={0}
            variants={rise}
            initial="hidden"
            animate="show"
            className="relative z-10 mx-auto w-[74px] rotate-[-4deg] rounded-md bg-white px-2 py-1.5 shadow-md ring-1 ring-slate-200"
          >
            <p className="flex items-center gap-1 text-[9.5px] font-extrabold text-slate-600">
              <FileSpreadsheet size={10} className="text-emerald-600" /> final-v3.xlsx
            </p>
            <span className="absolute left-1 right-1 top-1/2 h-[2px] -rotate-6 rounded bg-red-400" />
          </motion.div>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex h-9 items-center justify-center rounded-[4px] border border-amber-700/20 bg-gradient-to-b from-amber-100 to-amber-200/80"
              >
                <Boxes size={14} className="text-amber-700/50" />
              </div>
            ))}
          </div>
          <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-wide text-slate-500">
            Godown stock
          </p>
        </div>

        {/* office desk screen */}
        <motion.div
          custom={1}
          variants={rise}
          initial="hidden"
          animate="show"
          className="w-full min-w-0 max-w-[292px] flex-1"
        >
          <div className="rounded-xl border-[3px] border-slate-900 bg-white p-3 shadow-xl shadow-slate-900/15">
            <p className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color }}>
              Your software · today
            </p>
            {[
              'Follow-up reminder set',
              'Order and stock updated',
              'GST bill ready to send',
            ].map((row, i) => (
              <motion.div
                key={row}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.35, duration: 0.4 }}
                className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-2 text-[13px] font-semibold text-slate-800"
              >
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: color }}
                >
                  <Check size={10} />
                </span>
                {row}
              </motion.div>
            ))}
          </div>
          <div className="mx-auto h-2 w-16 rounded-b-lg bg-slate-900" aria-hidden="true" />
          <p className="mt-1 text-center text-[10.5px] font-bold text-slate-500">
            One screen. Nothing forgotten.
          </p>
        </motion.div>
      </div>
    );
  }

  // SEO — the big signboard shop
  return (
    <div className="flex h-full flex-col items-center justify-end gap-2.5 px-3 pb-4 pt-3">
      <motion.div
        custom={0}
        variants={rise}
        initial="hidden"
        animate="show"
        className="flex w-full max-w-[300px] items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200"
      >
        <Search size={13} style={{ color }} />
        best shop near me
      </motion.div>

      <div className="relative h-[92px] w-full max-w-[300px]">
        {['Competitor A', 'Competitor B'].map((name, i) => (
          <motion.div
            key={name}
            initial={{ y: i * 32 }}
            animate={{ y: (i + 1) * 32 }}
            transition={{ delay: 0.55, type: 'spring', stiffness: 150, damping: 20 }}
            className="absolute inset-x-0 top-0 flex items-center justify-between rounded-lg bg-white/80 px-3 py-1.5 text-[12.5px] font-semibold text-slate-500 ring-1 ring-slate-200"
          >
            {name}
            <span className="text-[9px] font-bold">#{i + 2}</span>
          </motion.div>
        ))}
        <motion.div
          initial={{ y: 64 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.55, type: 'spring', stiffness: 150, damping: 20 }}
          className="absolute inset-x-0 top-0 flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[13.5px] font-extrabold text-slate-900 shadow-md ring-2"
          style={{ ['--tw-ring-color' as string]: color }}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={12} style={{ color }} /> Your Business
          </span>
          <span
            className="rounded-full px-1.5 py-0.5 text-[9px] font-extrabold text-white"
            style={{ backgroundColor: color }}
          >
            #1 on Google
          </span>
        </motion.div>
      </div>

      <motion.p
        custom={3}
        variants={rise}
        initial="hidden"
        animate="show"
        className="flex max-w-[300px] items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200"
      >
        <Sparkles size={12} style={{ color }} />
        AI answer names <b>Your Business</b> too.
      </motion.p>
    </div>
  );
}

function Storefront({
  shop,
  active,
  onOpen,
  reduceMotion,
}: {
  shop: Shop;
  active: boolean;
  onOpen: () => void;
  reduceMotion: boolean | null;
}) {
  return (
    <div
      className="relative flex min-w-0 flex-col transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ flexGrow: active ? 2.05 : 1, flexBasis: 0 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-pressed={active}
        aria-label={`${shop.sign} — ${shop.service}. ${shop.problem}`}
        className="group relative flex h-full w-full flex-col text-left outline-none focus-visible:ring-4 focus-visible:ring-slate-900/20"
      >
        {/* parapet + signboard */}
        <div
          className="relative z-20 mx-1 rounded-t-md px-2 pb-1.5 pt-2 text-center shadow-sm transition-colors duration-500 sm:mx-1.5"
          style={{ backgroundColor: active ? shop.color : '#E8ECF3' }}
        >
          <p
            className="text-[10px] font-extrabold uppercase tracking-[0.16em]"
            style={{ color: active ? 'rgba(255,255,255,0.85)' : '#94A3B8' }}
          >
            {shop.shopNo}
          </p>
          <p
            className={`font-extrabold leading-tight tracking-tight transition-all duration-500 ${
              active ? 'text-xl text-white sm:text-2xl' : 'text-[15px] text-slate-800 sm:text-base'
            }`}
          >
            {shop.sign}
          </p>
          <p
            className="mt-0.5 text-[11px] font-bold leading-tight sm:text-xs"
            style={{ color: active ? 'rgba(255,255,255,0.92)' : shop.deep }}
          >
            {shop.service}
          </p>
          <AnimatePresence>
            {active && (
              <motion.p
                key="boardline"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden text-[13px] font-semibold leading-snug text-white sm:text-sm"
              >
                {shop.boardLine}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* striped awning */}
        <div
          className="relative z-20 mx-0.5 h-4 shrink-0 shadow-[0_6px_10px_-6px_rgba(10,15,30,0.45)] transition-all duration-500 sm:h-5"
          style={{
            background: `repeating-linear-gradient(90deg, ${shop.color} 0 16px, #FFFFFF 16px 32px)`,
            clipPath:
              'polygon(0 0, 100% 0, 100% 55%, 96% 100%, 90% 55%, 84% 100%, 78% 55%, 72% 100%, 66% 55%, 60% 100%, 54% 55%, 48% 100%, 42% 55%, 36% 100%, 30% 55%, 24% 100%, 18% 55%, 12% 100%, 6% 55%, 0 100%)',
            opacity: active ? 1 : 0.8,
            filter: active ? 'none' : 'saturate(0.65)',
          }}
          aria-hidden="true"
        />

        {/* facade with pillars */}
        <div
          className="relative z-10 mx-1 flex-1 border-x-[6px] border-b-0 transition-colors duration-500 sm:mx-1.5 sm:border-x-[10px]"
          style={{
            backgroundColor: shop.wall,
            borderColor: active ? shop.tint : '#E8ECF3',
          }}
        >
          <div className={`relative overflow-hidden transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-[236px] ${active ? 'h-[218px]' : 'h-[104px]'}`}>
            {/* warm interior light */}
            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{
                background: `radial-gradient(ellipse 90% 70% at 50% 0%, ${shop.color}26, transparent 65%)`,
                opacity: active ? 1 : 0,
              }}
              aria-hidden="true"
            />

            {active ? (
              <ShopInterior shop={shop} />
            ) : (
              <span className="sr-only">{shop.problem}</span>
            )}

            {/* rolling shutter */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ y: active ? '-94%' : '0%' }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 62, damping: 18, delay: active ? 0.05 : 0 }
              }
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full"
              style={{
                background:
                  'repeating-linear-gradient(180deg, #D7DEE9 0 10px, #B9C4D6 10px 12px, #E6ECF5 12px 22px)',
                boxShadow: '0 10px 18px -10px rgba(10,15,30,0.55)',
                opacity: 1,
              }}
            >
              {!active && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 pb-6 text-center">
                  <Store size={18} className="text-slate-500" aria-hidden="true" />
                  <p className="max-w-[210px] text-[13px] font-extrabold leading-snug text-slate-800 sm:text-sm">
                    {shop.problem}
                  </p>
                  <span
                    className="rounded-full px-3.5 py-2 text-[11px] font-extrabold text-white shadow"
                    style={{ backgroundColor: shop.color }}
                  >
                    Tap to open
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 flex h-7 items-center justify-center border-t-2 border-slate-400/60 bg-slate-300/80">
                <span className="h-1.5 w-14 rounded-full bg-slate-500/70" />
              </div>
            </motion.div>

            {/* hanging OPEN board */}
            <AnimatePresence>
              {active && (
                <motion.div
                  key="open"
                  initial={{ opacity: 0, rotate: -8, y: -6 }}
                  animate={
                    reduceMotion
                      ? { opacity: 1, rotate: -3, y: 0 }
                      : { opacity: 1, rotate: [-6, 3, -3], y: 0 }
                  }
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.55, duration: 0.9, ease: 'easeOut' }}
                  className="absolute right-2 top-2 z-40 origin-top rounded-md bg-slate-900 px-2 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-white shadow-lg"
                >
                  Open
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* doorstep */}
        <div
          className="relative z-10 mx-0 h-2.5 shrink-0 transition-colors duration-500"
          style={{ backgroundColor: active ? shop.color : '#CBD5E1' }}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export default function ServicesHero() {
  const reduceMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState<ServiceKey>('software');
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);

  const active = SHOPS.find((s) => s.key === activeKey) ?? SHOPS[0];
  const activeIndex = SHOPS.findIndex((s) => s.key === activeKey);

  // The lane invites a walk: shutters open one by one until the visitor
  // chooses a shop themselves.
  useEffect(() => {
    if (reduceMotion || touched || paused) return;
    const timer = setInterval(() => {
      setActiveKey((current) => {
        const i = SHOPS.findIndex((s) => s.key === current);
        return SHOPS[(i + 1) % SHOPS.length].key;
      });
    }, 6200);
    return () => clearInterval(timer);
  }, [reduceMotion, touched, paused]);

  const openShop = (key: ServiceKey) => {
    setTouched(true);
    setActiveKey(key);
  };

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hello VOOO LABS, my biggest problem is: ${active.problem} Please tell me the price and time.`,
  )}`;

  return (
    <section
      className="relative overflow-hidden bg-white pb-12 pt-28 text-left sm:pb-16 sm:pt-36"
      aria-label="Services — walk the service lane"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500"
        >
          Services · Online studio, Maharashtra
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl"
        >
          Pick your problem.{' '}
          <span className="shimmer-text">Open that shop.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
        >
          Tap any shutter below. Inside each shop you will see, in simple words,
          what that service does for your business.
        </motion.p>
      </div>

      <p className="relative z-10 mx-auto mt-7 max-w-6xl px-5 text-sm font-bold text-slate-700 sm:px-6">
        <span className="rounded-full bg-slate-900 px-3 py-1.5 text-white">Start here</span>
        <span className="ml-2">Tap the shutter that matches your problem.</span>
      </p>

      {/* ── THE LANE ─────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto mt-4 max-w-6xl px-3 sm:px-6">
        <div
          className="relative overflow-hidden rounded-t-[2rem] border border-b-0 border-slate-200/80"
          style={{
            background:
              'linear-gradient(180deg, #F5F9FF 0%, #FFFFFF 55%, #FFF9F2 100%)',
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* lane board + string lights */}
          <div className="relative z-30 flex flex-col items-center pt-4">
            <motion.div
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-center shadow-sm"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-900 sm:text-xs">
                VOOO LABS Service Lane
              </span>
              <span className="ml-2 hidden text-[11px] font-semibold text-slate-500 sm:inline">
                Maharashtra
              </span>
            </motion.div>
          </div>

          {/* the four shops */}
          <div className="relative z-20 flex flex-col gap-3 px-2 pt-1 sm:px-3 lg:flex-row lg:items-end lg:gap-0">
            {SHOPS.map((shop) => (
              <Storefront
                key={shop.key}
                shop={shop}
                active={shop.key === activeKey}
                onOpen={() => openShop(shop.key)}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {/* pavement + road */}
          <div className="relative z-10" aria-hidden="true">
            <div
              className="h-4"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #E2E8F0 0 54px, #CBD5E1 54px 56px)',
              }}
            />
            <div className="relative h-12 bg-gradient-to-b from-slate-200/90 to-slate-300/90 sm:h-14">
              <div
                className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 opacity-70"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFFFFF 0 34px, transparent 34px 64px)',
                }}
              />
              {/* you-are-here marker walks to the open shop (desktop lane) */}
              <motion.div
                className="absolute top-0 hidden -translate-x-1/2 flex-col items-center lg:flex"
                animate={{ left: `${((activeIndex + (activeIndex === 0 ? 0.72 : activeIndex === 3 ? 0.28 : 0.5)) / 4) * 100}%` }}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 16 }}
              >
                <span
                  className="flex h-6 w-6 -translate-y-3 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white"
                  style={{ backgroundColor: active.color }}
                >
                  <MapPin size={13} />
                </span>
                <span className="mt-0.5 rounded-full bg-slate-900 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-white">
                  You are here
                </span>
              </motion.div>
              <p className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 lg:hidden">
                Tap a shop to open its shutter
              </p>
            </div>
          </div>
        </div>

        {/* verdict board under the lane */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-b-[2rem] border border-slate-200/80 px-4 py-4 sm:px-6"
            style={{ backgroundColor: active.tint }}
          >
            <div className="min-w-[220px] flex-1">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em]" style={{ color: active.deep }}>
                You are standing at {active.shopNo} · Demo preview
              </p>
              <p className="mt-1 text-base leading-relaxed text-slate-700 sm:text-[17px]">
                <span className="font-extrabold text-slate-950">What you get:</span>{' '}
                {active.gives}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                {active.time}. 100% code and domain stay in your name.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[52px] rounded-full bg-white px-5 py-3 text-[15px] font-extrabold text-slate-800 shadow-sm ring-1 ring-slate-200 transition-transform duration-300 hover:scale-[1.03]"
              >
                <MessageCircle size={15} className="text-emerald-600" />
                Ask on WhatsApp
              </a>
              <Link
                to={active.href}
                className="inline-flex items-center gap-1.5 min-h-[52px] rounded-full px-5 py-3 text-[15px] font-extrabold text-white shadow-md transition-transform duration-300 hover:scale-[1.03]"
                style={{ backgroundColor: active.color }}
              >
                Enter this shop <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-3 text-center text-sm font-semibold text-slate-500">
          <Globe size={12} className="mr-1 inline -translate-y-px" aria-hidden="true" />
          Four services, one goal: more customers, less manual work. Not sure
          where to stand? Ask on WhatsApp — we will point you right.
        </p>
      </div>
    </section>
  );
}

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
  LayoutDashboard,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ReceiptText,
  Search,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Services page, first section — "The VOOO LABS Service Lane".
 *
 * The lane is NOT a card or a box on the page: the sky, the four shop
 * facades and the road run edge to edge across the whole screen, so the
 * visitor is standing in the lane itself. Hover / tap a shop and its
 * shutter rolls up — inside is that service actually working: a website
 * bringing a WhatsApp enquiry, a portal status board, the office +
 * godown dashboard, and the Google / Maps / AI board customers find.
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
    wall: '#EFF5FF',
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
    wall: '#F2F2FE',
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
    wall: '#F6F0FF',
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
    wall: '#FFF4E8',
  },
];

const SHOP_ICON = {
  websites: Globe,
  webapps: Smartphone,
  software: LayoutDashboard,
  seo: Search,
} as const;

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.45 + i * 0.26, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* ── Inside each shop: that service, working ─────────────────────────── */

function WebsiteInterior({ color }: { color: string }) {
  return (
    <div className="relative flex h-full items-end justify-center px-3 pb-5 pt-3">
      {/* the website itself, big on the shop wall */}
      <motion.div
        custom={0}
        variants={rise}
        initial="hidden"
        animate="show"
        className="hidden w-[292px] shrink-0 overflow-hidden rounded-xl border-[3px] border-slate-900 bg-white shadow-2xl shadow-slate-900/20 min-[560px]:block"
      >
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2 flex-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-slate-500 ring-1 ring-slate-200">
            yourbusiness.in
          </span>
        </div>
        <div className="px-4 py-3" style={{ background: `linear-gradient(135deg, ${color}1f, #ffffff 70%)` }}>
          <p className="text-[17px] font-extrabold leading-tight text-slate-950">
            Fresh products,
            <br />
            delivered daily.
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-slate-600">
            <span className="flex text-amber-500">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={10} fill="currentColor" />
              ))}
            </span>
            Trusted by nearby customers
          </p>
          <div className="mt-2.5 flex gap-1.5">
            <span className="rounded-full px-3 py-1.5 text-[11px] font-extrabold text-white" style={{ backgroundColor: color }}>
              See services
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#22C55E] px-3 py-1.5 text-[11px] font-extrabold text-white">
              <MessageCircle size={11} /> WhatsApp
            </span>
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-slate-800 ring-1 ring-slate-200">
              <Phone size={11} /> Call
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {['Services', 'Prices', 'Reviews'].map((c, i) => (
              <div key={c} className="rounded-lg bg-white px-2 py-1.5 ring-1 ring-slate-100">
                <span className="block h-5 rounded" style={{ backgroundColor: `${color}${['3d', '26', '1a'][i]}` }} />
                <span className="mt-1 block text-[10px] font-extrabold text-slate-700">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* same website on the customer's phone, overlapping the wall */}
      <motion.div
        custom={1}
        variants={rise}
        initial="hidden"
        animate="show"
        className="relative z-10 -ml-8 w-[118px] shrink-0 rounded-[1.2rem] border-[3px] border-slate-900 bg-white p-1.5 shadow-2xl shadow-slate-900/25 min-[560px]:-ml-10"
      >
        <div className="rounded-[0.9rem] bg-slate-50 px-2.5 py-2.5">
          <div className="h-1.5 w-8 rounded-full" style={{ backgroundColor: color }} />
          <p className="mt-1.5 text-[13px] font-extrabold leading-tight text-slate-900">
            Your Business
          </p>
          <p className="mt-0.5 text-[10.5px] leading-snug text-slate-600">
            Clear in 5 seconds.
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {['Services', 'Prices'].map((c) => (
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

      {/* enquiry slip out of the counter printer */}
      <motion.div
        custom={2}
        variants={rise}
        initial="hidden"
        animate="show"
        className="relative z-20 mb-1 -ml-5 w-[128px] shrink-0 rotate-[-3deg] bg-white px-3 pb-3.5 pt-2 shadow-xl shadow-slate-900/15 [clip-path:polygon(0_0,100%_0,100%_calc(100%-6px),92%_100%,84%_calc(100%-6px),76%_100%,68%_calc(100%-6px),60%_100%,52%_calc(100%-6px),44%_100%,36%_calc(100%-6px),28%_100%,20%_calc(100%-6px),12%_100%,4%_calc(100%-6px),0_100%)]"
      >
        <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
          <ReceiptText size={10} /> New enquiry
        </p>
        <p className="mt-1 text-[12.5px] font-semibold leading-snug text-slate-800">
          “Hello, I want details and price.”
        </p>
        <p className="mt-1.5 border-t border-dashed border-slate-200 pt-1 text-[10px] font-bold text-slate-500">
          Straight to your WhatsApp
        </p>
      </motion.div>
    </div>
  );
}

function PortalInterior({ color }: { color: string }) {
  const stages = ['Booked', 'Working', 'Ready'];
  return (
    <div className="relative flex h-full items-end justify-center gap-3 px-3 pb-5 pt-3 sm:gap-4">
      {/* customer's phone — the portal, no app download */}
      <motion.div
        custom={0}
        variants={rise}
        initial="hidden"
        animate="show"
        className="w-[132px] shrink-0 rounded-[1.2rem] border-[3px] border-slate-900 bg-white p-1.5 shadow-2xl shadow-slate-900/25"
      >
        <div className="rounded-[0.9rem] bg-slate-50 px-2.5 py-2.5">
          <p className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color }}>
            My order
          </p>
          <p className="mt-0.5 text-[13px] font-extrabold text-slate-900">Token 12</p>
          <div className="mt-2 space-y-1.5">
            {stages.map((label, i) => (
              <div key={label} className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
                <motion.span
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.4, type: 'spring', stiffness: 260, damping: 15 }}
                  className="flex shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: color, width: 18, height: 18, opacity: i === 2 ? 1 : 0.5 + i * 0.25 }}
                >
                  {i < 2 ? <Check size={10} /> : <PackageCheck size={10} />}
                </motion.span>
                {label}
                {i === 2 && <span className="text-emerald-600">· now</span>}
              </div>
            ))}
          </div>
          <p className="mt-2.5 rounded-full bg-white py-1 text-center text-[9.5px] font-extrabold text-slate-600 ring-1 ring-slate-200">
            No app download
          </p>
        </div>
      </motion.div>

      {/* the counter token board on the shop wall */}
      <motion.div
        custom={1}
        variants={rise}
        initial="hidden"
        animate="show"
        className="w-full min-w-0 max-w-[272px]"
      >
        <div className="rounded-xl border-2 border-slate-900 bg-white px-3.5 py-3 shadow-xl shadow-slate-900/15">
          <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
            Status counter · today
          </p>
          {[
            { token: 'Token 12', state: 'Ready', hot: true },
            { token: 'Token 13', state: 'Working', hot: false },
            { token: 'Token 14', state: 'Booked', hot: false },
          ].map((row, i) => (
            <motion.div
              key={row.token}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 + i * 0.32, duration: 0.4 }}
              className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-[13px] font-bold text-slate-800"
            >
              {row.token}
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                style={
                  row.hot
                    ? { backgroundColor: '#22C55E', color: '#fff' }
                    : { backgroundColor: `${color}1a`, color }
                }
              >
                {row.state}
              </span>
            </motion.div>
          ))}
        </div>
        <motion.p
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="mt-2.5 flex items-center justify-center gap-1.5 rounded-full bg-[#DCF8C6] px-3 py-1.5 text-center text-[12px] font-bold text-slate-800 shadow-sm"
        >
          <BellRing size={12} /> WhatsApp: “Your order is ready.”
        </motion.p>
      </motion.div>
    </div>
  );
}

function SoftwareInterior({ color }: { color: string }) {
  return (
    <div className="relative flex h-full items-end justify-center gap-3 px-3 pb-5 pt-3 sm:gap-4">
      {/* office desk screen — the whole business in one place */}
      <motion.div
        custom={0}
        variants={rise}
        initial="hidden"
        animate="show"
        className="w-full min-w-0 max-w-[330px]"
      >
        <div className="flex overflow-hidden rounded-xl border-[3px] border-slate-900 bg-white shadow-2xl shadow-slate-900/20">
          <div className="flex w-11 shrink-0 flex-col items-center gap-2.5 py-3" style={{ backgroundColor: color }}>
            {[LayoutDashboard, Boxes, ReceiptText, BellRing].map((Icon, i) => (
              <span
                key={i}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: i === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.12)' }}
              >
                <Icon size={14} />
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1 px-3.5 py-3">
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
                transition={{ delay: 0.65 + i * 0.34, duration: 0.4 }}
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
        </div>
        <div className="mx-auto h-2 w-16 rounded-b-lg bg-slate-900" aria-hidden="true" />
        <p className="mt-1 text-center text-[10.5px] font-bold text-slate-500">
          One screen. Nothing forgotten.
        </p>
      </motion.div>

      {/* godown side: stock boxes + the dead Excel file */}
      <div className="relative hidden w-[112px] shrink-0 min-[520px]:block" aria-hidden="true">
        <motion.div
          custom={1}
          variants={rise}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto w-[84px] rotate-[-4deg] rounded-md bg-white px-2 py-1.5 shadow-md ring-1 ring-slate-200"
        >
          <p className="flex items-center gap-1 text-[9.5px] font-extrabold text-slate-600">
            <FileSpreadsheet size={10} className="text-emerald-600" /> final-v3.xlsx
          </p>
          <span className="absolute left-1 right-1 top-1/2 h-[2px] -rotate-6 rounded bg-red-400" />
        </motion.div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 + i * 0.16, duration: 0.4 }}
              className="flex h-10 items-center justify-center rounded-[4px] border border-amber-700/25 bg-gradient-to-b from-amber-100 to-amber-200"
            >
              <Boxes size={15} className="text-amber-700/60" />
            </motion.div>
          ))}
        </div>
        <p className="mt-1.5 text-center text-[10px] font-bold uppercase tracking-wide text-slate-500">
          Godown stock
        </p>
      </div>
    </div>
  );
}

function SeoInterior({ color }: { color: string }) {
  return (
    <div className="relative flex h-full items-end justify-center gap-3 px-3 pb-5 pt-3 sm:gap-4">
      {/* Google search — your business climbs to the top */}
      <div className="w-full min-w-0 max-w-[292px]">
        <motion.div
          custom={0}
          variants={rise}
          initial="hidden"
          animate="show"
          className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-slate-700 shadow-md ring-1 ring-slate-200"
        >
          <Search size={13} style={{ color }} />
          best shop near me
        </motion.div>

        <div className="relative mt-2.5 h-[104px]">
          {['Competitor A', 'Competitor B'].map((name, i) => (
            <motion.div
              key={name}
              initial={{ y: i * 36 }}
              animate={{ y: (i + 1) * 36 }}
              transition={{ delay: 0.55, type: 'spring', stiffness: 150, damping: 20 }}
              className="absolute inset-x-0 top-0 flex items-center justify-between rounded-lg bg-white/85 px-3 py-2 text-[12.5px] font-semibold text-slate-500 ring-1 ring-slate-200"
            >
              {name}
              <span className="text-[9px] font-bold">#{i + 2}</span>
            </motion.div>
          ))}
          <motion.div
            initial={{ y: 72 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.55, type: 'spring', stiffness: 150, damping: 20 }}
            className="absolute inset-x-0 top-0 flex items-center justify-between rounded-lg bg-white px-3 py-2.5 text-[13.5px] font-extrabold text-slate-900 shadow-lg ring-2"
            style={{ ['--tw-ring-color' as string]: color }}
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={13} style={{ color }} /> Your Business
            </span>
            <span
              className="rounded-full px-1.5 py-0.5 text-[9px] font-extrabold text-white"
              style={{ backgroundColor: color }}
            >
              Demo
            </span>
          </motion.div>
        </div>

        <motion.p
          custom={3}
          variants={rise}
          initial="hidden"
          animate="show"
          className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[12px] font-semibold text-slate-800 shadow-md ring-1 ring-slate-200"
        >
          <Sparkles size={12} style={{ color }} />
          AI answer names <b>Your Business</b> too.
        </motion.p>
      </div>

      {/* Maps panel — pin and route to the shop */}
      <motion.div
        custom={1}
        variants={rise}
        initial="hidden"
        animate="show"
        className="relative hidden h-[182px] w-[168px] shrink-0 overflow-hidden rounded-xl border-2 border-slate-900 bg-[#E8F3E8] shadow-2xl shadow-slate-900/20 min-[560px]:block"
        aria-hidden="true"
      >
        <div className="absolute inset-0" style={{
          background:
            'linear-gradient(90deg, transparent 0 46px, #ffffff 46px 58px, transparent 58px), linear-gradient(0deg, transparent 0 52px, #ffffff 52px 64px, transparent 64px), linear-gradient(35deg, transparent 0 96px, #FFF3D6 96px 112px, transparent 112px)',
        }} />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 168 196" fill="none">
          <motion.path
            d="M18 178 C 60 150, 52 104, 92 88 S 128 52, 122 34"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 9"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 1.1, ease: 'easeOut' }}
          />
        </svg>
        <motion.span
          initial={{ scale: 0, y: -14 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 1.55, type: 'spring', stiffness: 300, damping: 14 }}
          className="absolute left-[104px] top-[8px] flex h-9 w-9 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white"
          style={{ backgroundColor: color }}
        >
          <MapPin size={17} />
        </motion.span>
        <span className="absolute bottom-2 left-2 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold text-slate-800 shadow">
          Nearby customers
        </span>
      </motion.div>
    </div>
  );
}

function ShopInterior({ shop }: { shop: Shop }) {
  switch (shop.key) {
    case 'websites':
      return <WebsiteInterior color={shop.color} />;
    case 'webapps':
      return <PortalInterior color={shop.color} />;
    case 'software':
      return <SoftwareInterior color={shop.color} />;
    case 'seo':
      return <SeoInterior color={shop.color} />;
  }
}

/* ── One shop facade in the lane ─────────────────────────────────────── */

function Storefront({
  shop,
  active,
  onOpen,
  onHover,
  reduceMotion,
}: {
  shop: Shop;
  active: boolean;
  onOpen: () => void;
  onHover: () => void;
  reduceMotion: boolean | null;
}) {
  const Icon = SHOP_ICON[shop.key];
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex min-w-0 flex-col transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:basis-0 lg:[flex-grow:var(--grow)]"
      style={{ ['--grow' as string]: active ? 2.15 : 1 }}
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={onHover}
        onFocus={onHover}
        aria-pressed={active}
        aria-label={`${shop.sign} — ${shop.service}. ${shop.problem}`}
        className="group relative flex h-full w-full flex-col text-left outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-slate-900/25"
      >
        {/* parapet + signboard, edge to edge with the next shop */}
        <div
          className="relative z-20 px-2 pb-2 pt-2.5 text-center shadow-[0_12px_22px_-12px_rgba(10,15,30,0.55)] transition-colors duration-500"
          style={{ backgroundColor: active ? shop.color : '#E9EDF5' }}
        >
          <p
            className="text-[10px] font-extrabold uppercase tracking-[0.16em]"
            style={{ color: active ? 'rgba(255,255,255,0.85)' : '#94A3B8' }}
          >
            {shop.shopNo}
          </p>
          <p
            className={`font-extrabold leading-tight tracking-tight transition-all duration-500 ${
              active ? 'text-[23px] text-white sm:text-[27px]' : 'text-base text-slate-800 sm:text-lg'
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
          className="relative z-20 h-4 shrink-0 shadow-[0_7px_12px_-6px_rgba(10,15,30,0.5)] transition-all duration-500 sm:h-5"
          style={{
            background: `repeating-linear-gradient(90deg, ${shop.color} 0 16px, #FFFFFF 16px 32px)`,
            clipPath:
              'polygon(0 0, 100% 0, 100% 55%, 96% 100%, 90% 55%, 84% 100%, 78% 55%, 72% 100%, 66% 55%, 60% 100%, 54% 55%, 48% 100%, 42% 55%, 36% 100%, 30% 55%, 24% 100%, 18% 55%, 12% 100%, 6% 55%, 0 100%)',
            opacity: active ? 1 : 0.85,
            filter: active ? 'none' : 'saturate(0.6)',
          }}
          aria-hidden="true"
        />

        {/* facade — shared pillars with the neighbouring shops */}
        <div
          className="relative z-10 flex-1 border-x-[5px] shadow-[inset_0_20px_26px_-18px_rgba(10,15,30,0.4)] transition-colors duration-500 sm:border-x-[7px]"
          style={{
            backgroundColor: shop.wall,
            borderColor: active ? shop.tint : '#E2E8F2',
          }}
        >
          <div
            className={`relative overflow-hidden transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-[228px] ${
              active ? 'h-[236px]' : 'h-[140px]'
            }`}
          >
            {/* warm interior light + shop floor */}
            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{
                background: `radial-gradient(ellipse 95% 75% at 50% 0%, ${shop.color}30, transparent 65%)`,
                opacity: active ? 1 : 0,
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-9"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #E7D8C3 0 42px, #D9C6A8 42px 44px)',
                boxShadow: 'inset 0 8px 10px -8px rgba(10,15,30,0.45)',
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
                  'repeating-linear-gradient(180deg, #E6EDF7 0 9px, #ACBAD1 9px 11px, #D6DFEC 11px 20px, #F2F6FC 20px 22px)',
                boxShadow: '0 12px 20px -10px rgba(10,15,30,0.6)',
              }}
            >
              {!active && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3 pb-5 text-center">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md"
                    style={{ backgroundColor: shop.color }}
                  >
                    <Icon size={19} />
                  </span>
                  <p className="max-w-[220px] text-[13.5px] font-extrabold leading-snug text-slate-800 sm:text-sm">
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
                  className="absolute right-2.5 top-2.5 z-40 origin-top rounded-md bg-slate-900 px-2 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-white shadow-lg"
                >
                  Open
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* doorstep */}
        <div
          className="relative z-10 h-2.5 shrink-0 transition-colors duration-500"
          style={{ backgroundColor: active ? shop.color : '#C3CEDF' }}
          aria-hidden="true"
        />
      </button>
    </motion.div>
  );
}

/* ── The lane, full screen ───────────────────────────────────────────── */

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
      className="relative overflow-hidden text-left"
      aria-label="Services — walk the service lane"
      style={{
        background:
          'linear-gradient(180deg, #DCEBFF 0%, #EFF6FF 34%, #FFF8EC 68%, #FFF3E0 100%)',
      }}
    >
      {/* sun + clouds in the lane sky */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.35), rgba(249,115,22,0) 68%)' }}
        aria-hidden="true"
      />
      {[
        { left: '6%', top: 118, w: 190 },
        { left: '58%', top: 84, w: 240 },
        { left: '84%', top: 150, w: 150 },
      ].map((cloud, i) => (
        <div
          key={i}
          className="pointer-events-none absolute h-10 rounded-full"
          style={{
            left: cloud.left,
            top: cloud.top,
            width: cloud.w,
            background:
              'radial-gradient(ellipse 60% 100% at 35% 60%, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%), radial-gradient(ellipse 55% 100% at 68% 45%, rgba(255,255,255,0.9), rgba(255,255,255,0) 70%)',
          }}
          aria-hidden="true"
        />
      ))}

      {/* headline over the sky */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-3 pt-24 sm:px-6 sm:pt-24 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs font-bold uppercase tracking-widest text-slate-600"
          >
            Services · Online studio, Maharashtra
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-2.5 text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[50px]"
          >
            Pick your problem.{' '}
            <span className="shimmer-text">Open that shop.</span>
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="max-w-md lg:pb-1"
        >
          <p className="text-base leading-relaxed text-slate-700 sm:text-[17px]">
            Hover or tap any shutter in the lane. Inside each shop you will
            see, in simple words, what that service does for your business.
          </p>
          <p className="mt-2.5 text-sm font-bold text-slate-800">
            <span className="rounded-full bg-slate-900 px-3 py-1.5 text-white">Start here</span>
            <span className="ml-2">the shutter that matches your problem.</span>
          </p>
        </motion.div>
      </div>

      {/* distant buildings behind the lane, edge to edge */}
      <div
        className="pointer-events-none relative z-0 -mb-20 flex items-end justify-between opacity-[0.13]"
        aria-hidden="true"
      >
        {[58, 84, 48, 98, 64, 88, 52, 78, 60, 92, 54, 72].map((h, i) => (
          <span key={i} className="w-[7.5%] rounded-t-md bg-slate-900" style={{ height: h }} />
        ))}
      </div>

      {/* string lights strung across the whole lane */}
      <div
        className="pointer-events-none relative z-30 mx-2 flex justify-between"
        aria-hidden="true"
      >
        {Array.from({ length: 28 }).map((_, i) => {
          const c = ['#4285F4', '#5B5BD6', '#7C3AED', '#F97316'][i % 4];
          return (
            <span
              key={i}
              className="h-2 w-2 shrink-0 rounded-full"
              style={{
                backgroundColor: c,
                transform: `translateY(${Math.sin((i / 27) * Math.PI) * 12}px)`,
                boxShadow: `0 0 10px ${c}`,
              }}
            />
          );
        })}
      </div>

      {/* lane board */}
      <div className="relative z-30 -mt-1 flex justify-center">
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-center shadow-md">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-900 sm:text-xs">
            VOOO LABS Service Lane
          </span>
          <span className="ml-2 hidden text-[11px] font-semibold text-slate-500 sm:inline">
            Maharashtra
          </span>
        </div>
      </div>

      {/* the four shops — facades touching, full screen width */}
      <div
        className="relative z-20 mt-2 flex flex-col lg:flex-row lg:items-end"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {SHOPS.map((shop) => (
          <Storefront
            key={shop.key}
            shop={shop}
            active={shop.key === activeKey}
            onOpen={() => openShop(shop.key)}
            onHover={() => {
              setPaused(true);
              setActiveKey(shop.key);
            }}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      {/* pavement + road, edge to edge */}
      <div className="relative z-10" aria-hidden="true">
        <div
          className="h-4 shadow-[0_8px_14px_-10px_rgba(10,15,30,0.5)]"
          style={{
            background:
              'repeating-linear-gradient(90deg, #E9EFF7 0 54px, #B4C3D8 54px 56px)',
          }}
        />
        <div
          className="h-1.5"
          style={{
            background:
              'linear-gradient(90deg,#4285F4 0 25%,#5B5BD6 25% 50%,#7C3AED 50% 75%,#F97316 75% 100%)',
          }}
        />
        <div className="relative h-12 bg-gradient-to-b from-slate-600 to-slate-700 sm:h-12">
          <div
            className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 opacity-80"
            style={{
              background:
                'repeating-linear-gradient(90deg, #FFFFFF 0 34px, transparent 34px 64px)',
            }}
          />
          {/* you-are-here marker walks to the open shop (desktop lane) */}
          <motion.div
            className="absolute top-0 hidden -translate-x-1/2 flex-col items-center lg:flex"
            animate={{
              left: `${((activeIndex + (activeIndex === 0 ? 0.72 : activeIndex === 3 ? 0.28 : 0.5)) / 4) * 100}%`,
            }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 16 }}
          >
            <span
              className="flex h-7 w-7 -translate-y-3.5 items-center justify-center rounded-full text-white shadow-lg ring-2 ring-white"
              style={{ backgroundColor: active.color }}
            >
              <MapPin size={14} />
            </span>
            <span className="mt-1 rounded-full bg-slate-900 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-white">
              You are here
            </span>
          </motion.div>
          <p className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] text-slate-300 lg:hidden">
            Tap a shop to open its shutter
          </p>
        </div>
      </div>

      {/* verdict strip under the road, full width */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          style={{ backgroundColor: active.tint }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4 sm:px-6">
            <div className="min-w-[220px] flex-1">
              <p
                className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: active.deep }}
              >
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
                className="inline-flex min-h-[52px] items-center gap-1.5 rounded-full bg-white px-5 py-3 text-[15px] font-extrabold text-slate-800 shadow-sm ring-1 ring-slate-200 transition-transform duration-300 hover:scale-[1.03]"
              >
                <MessageCircle size={15} className="text-emerald-600" />
                Ask on WhatsApp
              </a>
              <Link
                to={active.href}
                className="inline-flex min-h-[52px] items-center gap-1.5 rounded-full px-5 py-3 text-[15px] font-extrabold text-white shadow-md transition-transform duration-300 hover:scale-[1.03]"
                style={{ backgroundColor: active.color }}
              >
                Enter this shop <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarCheck,
  Check,
  FileText,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageCircle,
  Navigation,
  Package,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Truck,
  User,
  Users,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

type Service = {
  id: string;
  name: string;
  word: string;
  href: string;
  color: string;
  tint: string;
  time: string;
  description: string;
  gets: string[];
  posterLine: string;
};

const SERVICES: Service[] = [
  {
    id: 'websites',
    name: 'Business Website',
    word: 'WEBSITE',
    href: '/services/websites',
    color: '#4285F4',
    tint: '#EEF4FE',
    time: 'Time per project',
    description: 'A website that helps customers call or message you.',
    gets: [
      'Opens fast and well on any phone',
      'One-tap WhatsApp and call buttons',
      'Domain, security lock and hosting set up',
    ],
    posterLine: 'Customers message you directly.',
  },
  {
    id: 'web-apps',
    name: 'Web App / Customer Portal',
    word: 'PORTAL',
    href: '/services/web-apps',
    color: '#5B5BD6',
    tint: '#EFEFFB',
    time: 'Time per project',
    description:
      'Customers log in and check their booking or order status themselves.',
    gets: [
      'Login with mobile number, no app download',
      'Booking and live status in one place',
      'WhatsApp alert when the status changes',
    ],
    posterLine: 'Customers check status themselves.',
  },
  {
    id: 'business-software',
    name: 'Business Software / CRM',
    word: 'SOFTWARE',
    href: '/services/business-software',
    color: '#7C3AED',
    tint: '#F3EEFD',
    time: 'Time per project',
    description: 'Your daily work in one screen, instead of Excel and registers.',
    gets: [
      'Customers, follow-up reminders and orders',
      'Stock and GST billing without double entry',
      'Owner can see everything from anywhere',
    ],
    posterLine: 'Follow-ups never get forgotten.',
  },
  {
    id: 'google-presence',
    name: 'Google & AI Visibility',
    word: 'GOOGLE',
    href: '/seo-ai',
    color: '#F97316',
    tint: '#FEF3E8',
    time: 'Monthly work',
    description: 'Help customers find your business on Google, Maps and AI answers.',
    gets: [
      'Google Search and Maps set up properly',
      'SEO, GEO and AEO done together',
      'Simple monthly report, honest and clear',
    ],
    posterLine: 'Customers find you first.',
  },
];

const GAP = 24;
const LAST = SERVICES.length - 1;

/* ---------- Small living scenes: how each service actually works ---------- */

/** Gentle floating wrapper for small graphic cards (off for reduced motion). */
function Float({
  children,
  className,
  delay = 0,
  reduce,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 3.2, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

/** Pop-in wrapper: graphics land one after another so the eye follows. */
function Pop({
  children,
  className,
  delay,
  reduce,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        reduce
          ? { duration: 0 }
          : { delay, duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }
      }
    >
      {children}
    </motion.div>
  );
}

function WebsiteScene({ color, reduce }: { color: string; reduce: boolean }) {
  return (
    <div className="relative mx-auto h-[260px] w-full max-w-[300px]">
      {/* Browser window behind */}
      <Pop reduce={reduce} delay={0.15} className="absolute left-0 top-0 w-[198px]">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_40px_-18px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="flex flex-1 items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
              <Lock size={9} /> yourbusiness.in
            </span>
          </div>
          <div className="p-3">
            <div className="flex items-center gap-2">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: color }}
              >
                <Store size={15} />
              </span>
              <div>
                <div className="h-2.5 w-20 rounded bg-slate-900" />
                <div className="mt-1 h-2 w-14 rounded bg-slate-300" />
              </div>
            </div>
            {/* product / photo blocks */}
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[ShoppingBag, Package, Sparkles].map((Icon, i) => (
                <div key={i} className="rounded-xl bg-slate-50 p-1.5 ring-1 ring-slate-100">
                  <div
                    className="flex h-8 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: color, opacity: 0.55 + i * 0.22 }}
                  >
                    <Icon size={16} />
                  </div>
                  <div className="mt-1.5 h-1.5 w-4/5 rounded bg-slate-300" />
                  <div className="mt-1 h-1.5 w-3/5 rounded bg-slate-200" />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex gap-2">
              <span
                className="flex flex-1 items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-bold text-white"
                style={{ backgroundColor: color }}
              >
                <MessageCircle size={12} /> WhatsApp
              </span>
              <span className="flex flex-1 items-center justify-center gap-1 rounded-full bg-slate-900 py-1.5 text-[11px] font-bold text-white">
                <Phone size={12} /> Call now
              </span>
            </div>
          </div>
        </div>
      </Pop>

      {/* Phone in front, overlapping */}
      <Pop reduce={reduce} delay={0.45} className="absolute bottom-0 right-0 w-[106px]">
        <Float reduce={reduce} delay={0.6}>
          <div className="rounded-[1.5rem] border-[5px] border-slate-900 bg-white p-2.5 shadow-[0_28px_44px_-18px_rgba(15,23,42,0.55)]">
            <div
              className="flex h-14 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: color }}
            >
              <Store size={26} />
            </div>
            <div className="mt-2 h-2.5 w-4/5 rounded bg-slate-900" />
            <div className="mt-1 h-2 w-3/5 rounded bg-slate-300" />
            <div className="mt-1 flex gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={10} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div
              className="mt-2.5 flex items-center justify-center gap-1 rounded-full py-1.5 text-[10px] font-bold text-white"
              style={{ backgroundColor: color }}
            >
              <MessageCircle size={11} /> Chat
            </div>
          </div>
        </Float>
      </Pop>

      {/* Enquiry card lands last — the result */}
      <Pop reduce={reduce} delay={1.0} className="absolute bottom-0 left-0 w-[156px]">
        <div className="rounded-2xl rounded-bl-sm bg-white p-3 shadow-[0_20px_38px_-14px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
            <MessageCircle size={13} /> New enquiry
          </p>
          <p className="mt-1 text-xs leading-snug text-slate-600">
            “Hi, I want to know the price.”
          </p>
        </div>
      </Pop>
    </div>
  );
}

function PortalScene({ color, reduce }: { color: string; reduce: boolean }) {
  const steps = [
    { label: 'Booked', icon: CalendarCheck },
    { label: 'Working', icon: Package },
    { label: 'Ready', icon: Truck },
  ];
  return (
    <div className="relative mx-auto h-[260px] w-full max-w-[300px]">
      {/* Customer phone with login */}
      <Pop reduce={reduce} delay={0.15} className="absolute left-0 top-0 w-[118px]">
        <div className="rounded-[1.5rem] border-[5px] border-slate-900 bg-white p-3 shadow-[0_28px_44px_-18px_rgba(15,23,42,0.55)]">
          <span
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: color }}
          >
            <User size={20} />
          </span>
          <p className="mt-2 text-center text-[11px] font-bold text-slate-900">
            Customer login
          </p>
          <div className="mt-2 flex items-center gap-1 rounded-lg bg-slate-50 px-2 py-1.5 ring-1 ring-slate-100">
            <Phone size={10} className="shrink-0 text-slate-400" />
            <span className="flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((d) => (
                <span key={d} className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              ))}
            </span>
          </div>
          <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3].map((d) => (
              <motion.span
                key={d}
                className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-black text-white"
                style={{ backgroundColor: color }}
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { delay: 0.6 + d * 0.22, type: 'spring', stiffness: 340, damping: 15 }
                }
              >
                •
              </motion.span>
            ))}
          </div>
          <p className="mt-1.5 text-center text-[10px] font-semibold text-slate-500">
            OTP on WhatsApp
          </p>
        </div>
      </Pop>

      {/* Order timeline card */}
      <Pop reduce={reduce} delay={0.4} className="absolute right-0 top-2 w-[168px]">
        <div className="rounded-3xl bg-white p-4 shadow-[0_24px_40px_-18px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <p className="flex items-center justify-between text-[13px] font-bold text-slate-950">
            Your order
            <Package size={16} style={{ color }} />
          </p>
          <div className="relative mt-4">
            <div className="absolute bottom-3 left-[13px] top-3 w-1 rounded bg-slate-100" />
            <motion.div
              className="absolute left-[13px] top-3 w-1 rounded"
              style={{ backgroundColor: color }}
              initial={{ height: reduce ? 'calc(100% - 24px)' : 0 }}
              animate={{ height: 'calc(100% - 24px)' }}
              transition={reduce ? { duration: 0 } : { delay: 0.8, duration: 1.7, ease: 'easeInOut' }}
            />
            <ul className="relative space-y-3.5">
              {steps.map((step, i) => (
                <li key={step.label} className="flex items-center gap-2.5">
                  <motion.span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ring-4 ring-white"
                    style={{ backgroundColor: color }}
                    initial={reduce ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { delay: 0.8 + i * 0.85, type: 'spring', stiffness: 320, damping: 16 }
                    }
                  >
                    <step.icon size={14} />
                  </motion.span>
                  <span className="text-[13px] font-bold text-slate-800">{step.label}</span>
                  {i === 2 && (
                    <Check size={15} strokeWidth={3} style={{ color }} />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Pop>

      {/* Truck chip + WhatsApp alert */}
      <Pop reduce={reduce} delay={1.5} className="absolute bottom-12 left-1">
        <Float reduce={reduce} delay={1.2}>
          <span
            className="flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold text-white shadow-lg"
            style={{ backgroundColor: color }}
          >
            <Truck size={14} /> On the way
          </span>
        </Float>
      </Pop>
      <Pop reduce={reduce} delay={2.2} className="absolute bottom-0 right-0 w-[196px]">
        <p className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 shadow-[0_20px_38px_-14px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <MessageCircle size={15} className="shrink-0 text-emerald-600" />
          WhatsApp alert: “Your order is ready.”
        </p>
      </Pop>
    </div>
  );
}

function SoftwareScene({ color, reduce }: { color: string; reduce: boolean }) {
  const bars = [26, 40, 32, 52, 44, 64];
  const customers = ['Follow-up today', 'Order to deliver', 'Payment pending'];
  return (
    <div className="relative mx-auto h-[260px] w-full max-w-[300px]">
      {/* Dashboard window */}
      <Pop reduce={reduce} delay={0.15} className="absolute left-0 top-0 w-[248px]">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_40px_-18px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <div className="flex">
            {/* sidebar */}
            <div
              className="flex w-11 flex-col items-center gap-3 py-3 text-white"
              style={{ backgroundColor: color }}
            >
              <LayoutDashboard size={16} />
              <Users size={16} className="opacity-70" />
              <Package size={16} className="opacity-70" />
              <FileText size={16} className="opacity-70" />
            </div>
            <div className="flex-1 p-3">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold text-slate-950">Today’s work</p>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: color }}
                >
                  One screen
                </span>
              </div>
              {/* graph bars grow */}
              <div className="mt-3 flex h-[68px] items-end gap-2 rounded-xl bg-slate-50 px-3 pb-2 pt-2 ring-1 ring-slate-100">
                {bars.map((h, i) => (
                  <motion.span
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{ backgroundColor: color, opacity: 0.45 + i * 0.11 }}
                    initial={{ height: reduce ? h : 4 }}
                    animate={{ height: h }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { delay: 0.6 + i * 0.14, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                    }
                  />
                ))}
              </div>
              {/* customer list */}
              <ul className="mt-3 space-y-2">
                {customers.map((row, i) => (
                  <motion.li
                    key={row}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={reduce ? { duration: 0 } : { delay: 1.1 + i * 0.45, duration: 0.4 }}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-800"
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: color }}
                    >
                      <User size={12} />
                    </span>
                    <span className="flex-1 truncate">{row}</span>
                    <motion.span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: color }}
                      initial={reduce ? false : { scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { delay: 1.3 + i * 0.45, type: 'spring', stiffness: 340, damping: 15 }
                      }
                    >
                      <Check size={11} strokeWidth={3} />
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Pop>

      {/* Reminder bell */}
      <Pop reduce={reduce} delay={1.6} className="absolute right-1 top-0">
        <Float reduce={reduce} delay={0.4}>
          <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-[0_18px_34px_-12px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
            <motion.span
              animate={reduce ? undefined : { rotate: [0, -14, 12, -8, 0] }}
              transition={{ delay: 2, duration: 0.7, repeat: Infinity, repeatDelay: 2.6 }}
              className="flex"
            >
              <Bell size={22} style={{ color }} />
            </motion.span>
            <span
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black text-white"
              style={{ backgroundColor: color }}
            >
              !
            </span>
          </span>
        </Float>
      </Pop>

      {/* Stock box */}
      <Pop reduce={reduce} delay={1.9} className="absolute bottom-0 left-0">
        <span className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-xs font-bold text-slate-800 shadow-[0_18px_34px_-12px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <Package size={17} style={{ color }} /> Stock updated
        </span>
      </Pop>

      {/* GST bill paper */}
      <Pop reduce={reduce} delay={2.2} className="absolute bottom-0 right-0 w-[118px]">
        <div className="rotate-3 rounded-xl bg-white p-3 shadow-[0_22px_40px_-16px_rgba(15,23,42,0.5)] ring-1 ring-slate-100">
          <p className="flex items-center gap-1 text-[11px] font-black text-slate-900">
            <FileText size={13} style={{ color }} /> GST BILL
          </p>
          <div className="mt-2 space-y-1.5" aria-hidden="true">
            <div className="h-1.5 rounded bg-slate-200" />
            <div className="h-1.5 w-4/5 rounded bg-slate-200" />
            <div className="h-1.5 w-3/5 rounded bg-slate-200" />
          </div>
          <p
            className="mt-2 flex items-center gap-1 text-[11px] font-bold"
            style={{ color }}
          >
            <Check size={12} strokeWidth={3} /> Bill ready
          </p>
        </div>
      </Pop>
    </div>
  );
}

function GoogleScene({ color, reduce }: { color: string; reduce: boolean }) {
  return (
    <div className="relative mx-auto h-[260px] w-full max-w-[300px]">
      {/* Search bar */}
      <Pop reduce={reduce} delay={0.15} className="absolute inset-x-0 top-0">
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 shadow-[0_20px_38px_-16px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <Search size={16} className="shrink-0 text-slate-400" />
          <span className="flex-1 truncate text-sm font-medium text-slate-700">
            best shop near me
          </span>
          <MapPin size={16} style={{ color }} />
        </div>
      </Pop>

      {/* Map card with streets, route and pin */}
      <Pop reduce={reduce} delay={0.45} className="absolute bottom-10 left-0 w-[150px]">
        <div className="relative h-[150px] overflow-hidden rounded-3xl bg-[#EAF2E4] shadow-[0_24px_40px_-18px_rgba(15,23,42,0.45)] ring-1 ring-slate-100">
          <svg
            viewBox="0 0 150 150"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path d="M-10 45 H160" stroke="#FFFFFF" strokeWidth="13" />
            <path d="M-10 105 H160" stroke="#FFFFFF" strokeWidth="10" />
            <path d="M42 -10 V160" stroke="#FFFFFF" strokeWidth="11" />
            <path d="M105 -10 V160" stroke="#FFFFFF" strokeWidth="9" />
            <path
              d="M18 132 C 45 100, 55 88, 74 62"
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
            <circle cx="18" cy="132" r="6" fill="#FFFFFF" stroke={color} strokeWidth="4" />
          </svg>
          <motion.span
            className="absolute left-[58px] top-[26px] flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg"
            style={{ backgroundColor: color }}
            animate={reduce ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <MapPin size={20} />
          </motion.span>
          <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-slate-700 shadow-sm">
            On Google Maps
          </span>
        </div>
      </Pop>

      {/* Result card rises to #1 */}
      <motion.div
        className="absolute right-0 top-14 w-[168px]"
        initial={reduce ? false : { y: 64, opacity: 0.5 }}
        animate={{ y: 0, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { delay: 0.9, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="rounded-3xl bg-white p-3.5 shadow-[0_26px_44px_-18px_rgba(15,23,42,0.5)] ring-2"
          style={{ ['--tw-ring-color' as string]: color }}
        >
          <p className="flex items-start justify-between gap-2 text-sm font-bold leading-tight text-slate-950">
            Your Business
            <span
              className="flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-black text-white"
              style={{ backgroundColor: color }}
            >
              <TrendingUp size={11} /> #1
            </span>
          </p>
          <p className="mt-1.5 flex gap-0.5" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} size={13} className="fill-amber-400 text-amber-400" />
            ))}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-slate-500">
            Customers see you first
          </p>
          <div className="mt-2.5 flex gap-1.5">
            <span
              className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold text-white"
              style={{ backgroundColor: color }}
            >
              <Phone size={10} /> Call
            </span>
            <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700">
              <Navigation size={10} /> Directions
            </span>
          </div>
        </div>
      </motion.div>

      {/* AI answer bubble */}
      <Pop reduce={reduce} delay={1.9} className="absolute bottom-0 right-0 w-[196px]">
        <div className="rounded-2xl rounded-bl-sm bg-slate-950 p-3 shadow-[0_22px_40px_-16px_rgba(15,23,42,0.6)]">
          <p className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color }}>
            <Sparkles size={13} /> AI ANSWER
          </p>
          <p className="mt-1 text-xs leading-snug text-white">
            “Try <span className="font-bold">Your Business</span> — customers
            recommend it.”
          </p>
        </div>
      </Pop>
    </div>
  );
}


const SCENES = [WebsiteScene, PortalScene, SoftwareScene, GoogleScene];


/* ------------- Poster: each service as a 3D poster card ------------- */

function ServicePoster({
  service,
  i,
  active,
  reduce,
  tilt,
}: {
  service: Service;
  i: number;
  active: boolean;
  reduce: boolean;
  tilt: boolean;
}) {
  const Scene = SCENES[i];
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), {
    stiffness: 180,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 180,
    damping: 18,
  });

  return (
    <div
      className="relative mx-auto w-[min(340px,82vw)]"
      style={{ perspective: 1200 }}
      onMouseMove={
        tilt && active
          ? (e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - rect.left) / rect.width - 0.5);
              my.set((e.clientY - rect.top) / rect.height - 0.5);
            }
          : undefined
      }
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* back layers give the poster real depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -rotate-6 rounded-[1.6rem]"
        style={{ backgroundColor: service.color, opacity: 0.28 }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 rotate-3 rounded-[1.6rem] bg-white shadow-[0_30px_50px_-24px_rgba(15,23,42,0.45)] ring-1 ring-slate-100"
      />
      <motion.div
        className="relative overflow-hidden rounded-[1.6rem] bg-white shadow-[0_44px_70px_-28px_rgba(15,23,42,0.5)] ring-1 ring-slate-100"
        style={
          tilt && active
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
      >
        <div className="px-6 pb-3 pt-4" style={{ backgroundColor: service.color }}>
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/85">
            VOOO LABS · {service.time}
          </p>
          <p className="mt-1 text-[2.3rem] font-black leading-none tracking-tight text-white">
            {service.word}
          </p>
          <p className="mt-1.5 text-sm font-bold text-white/95">{service.name}</p>
        </div>
        <div
          className="relative px-5 py-4"
          style={{ backgroundColor: service.tint, transform: 'translateZ(36px)' }}
        >
          {active && !reduce ? (
            <Scene key={`poster-scene-${i}`} color={service.color} reduce={false} />
          ) : (
            <Scene color={service.color} reduce />
          )}
        </div>
        <p className="px-6 py-3 text-center text-base font-bold text-slate-900">
          {service.posterLine}
        </p>
      </motion.div>
      {/* soft floor shadow */}
      <div
        aria-hidden="true"
        className="mx-auto mt-5 h-4 w-3/4 rounded-[100%] bg-slate-900/25 blur-md"
      />
    </div>
  );
}

/* --------------------------- Shared pieces --------------------------- */

function SlideText({
  service,
  active,
}: {
  service: Service;
  active: boolean;
}) {
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hi VOOO LABS, I want to know the price and time for: ${service.name}.`,
  )}`;
  return (
    <div>
      <p
        className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-sm font-bold shadow-sm"
        style={{ color: service.color }}
      >
        {service.time}
      </p>
      <h3 className="mt-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
        {service.name}
      </h3>
      <p className="mt-3 text-lg leading-relaxed text-slate-700">
        {service.description}
      </p>

      <p className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
        What you get
      </p>
      <ul className="mt-3 space-y-2.5">
        {service.gets.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-base font-medium leading-relaxed text-slate-800"
          >
            <Check
              aria-hidden="true"
              size={19}
              strokeWidth={2.5}
              className="mt-0.5 shrink-0"
              style={{ color: service.color }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          to={service.href}
          tabIndex={active ? 0 : -1}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-slate-950 px-6 text-base font-bold text-white shadow-lg transition hover:shadow-xl"
        >
          See this service
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={active ? 0 : -1}
          className="inline-flex min-h-[52px] items-center text-base font-bold text-slate-950 underline decoration-slate-400 underline-offset-4"
        >
          Ask price &amp; time
        </a>
      </div>
    </div>
  );
}

function Header({
  index,
  hint,
  onPrev,
  onNext,
}: {
  index: number;
  hint: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Which service do you need?
        </h2>
        <p className="mt-2 text-lg leading-relaxed text-slate-600">{hint}</p>
      </div>
      <div className="flex items-center gap-4">
        <p className="text-base font-bold tabular-nums text-slate-500" aria-hidden="true">
          0{index + 1} <span className="text-slate-300">/ 0{SERVICES.length}</span>
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous service"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:shadow-md"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next service"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white shadow-sm transition hover:shadow-md"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

function Dots({
  index,
  onGo,
}: {
  index: number;
  onGo: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-2.5">
      {SERVICES.map((service, i) => (
        <button
          key={service.id}
          type="button"
          onClick={() => onGo(i)}
          aria-label={`Show ${service.name}`}
          aria-current={i === index}
          className="flex h-8 items-center"
        >
          <span
            className="block h-2.5 rounded-full transition-all duration-500"
            style={{
              width: i === index ? 34 : 10,
              backgroundColor: i === index ? service.color : '#CBD5E1',
            }}
          />
        </button>
      ))}
    </div>
  );
}

function FooterNote() {
  return (
    <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-slate-600">
      Price is clear before we start. No surprises. 100% code and domain stay
      in your name, with a 30-day warranty after launch.
    </p>
  );
}

/* ------------- Desktop: scroll-wheel pinned carousel (v4) ------------- */

/** One background tint layer; fades in as its service reaches centre. */
function TintLayer({
  progress,
  i,
  tint,
}: {
  progress: MotionValue<number>;
  i: number;
  tint: string;
}) {
  const centre = i / LAST;
  const opacity = useTransform(
    progress,
    [centre - 1 / LAST, centre, centre + 1 / LAST],
    [0, 1, 0],
  );
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ backgroundColor: tint, opacity }}
    />
  );
}

/** Big kinetic word behind the slide; drifts slower than the track. */
function WordLayer({
  progress,
  i,
  word,
  color,
}: {
  progress: MotionValue<number>;
  i: number;
  word: string;
  color: string;
}) {
  const centre = i / LAST;
  const x = useTransform(progress, [centre - 1 / LAST, centre + 1 / LAST], [140, -140]);
  const opacity = useTransform(
    progress,
    [centre - 1 / LAST, centre, centre + 1 / LAST],
    [0, 0.18, 0],
  );
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center text-[17vw] font-black leading-none tracking-tight"
      style={{ x, opacity, color }}
    >
      {word}
    </motion.span>
  );
}

function ScrollSlide({
  progress,
  service,
  i,
  active,
  onTap,
}: {
  progress: MotionValue<number>;
  service: Service;
  i: number;
  active: boolean;
  onTap: () => void;
}) {
  // Distance from centre in slide units: 0 = centred, 1 = one slide away.
  const scale = useTransform(progress, (v) =>
    Math.max(0.9, 1 - Math.abs(i - v * LAST) * 0.07),
  );
  const opacity = useTransform(progress, (v) =>
    Math.max(0.35, 1 - Math.abs(i - v * LAST) * 0.55),
  );
  // Inner layers move at different speeds: text leads, visual lags.
  const textX = useTransform(progress, (v) => (i - v * LAST) * 26);
  const sceneX = useTransform(progress, (v) => (i - v * LAST) * -44);
  const sceneY = useTransform(progress, (v) => Math.abs(i - v * LAST) * 18);
  // Poster turns in 3D as it travels: angled while moving, flat at centre.
  const posterRotateY = useTransform(progress, (v) =>
    Math.max(-26, Math.min(26, (i - v * LAST) * -26)),
  );

  return (
    <motion.article
      id={service.id}
      data-slide
      aria-hidden={!active}
      onClick={() => {
        if (!active) onTap();
      }}
      className="w-[min(980px,78vw)] shrink-0 rounded-[2rem] bg-white/80 p-8 shadow-[0_36px_70px_-32px_rgba(15,23,42,0.35)] ring-1 ring-white backdrop-blur-sm"
      style={{ scale, opacity }}
    >
      <div className="grid items-center gap-8 md:grid-cols-2">
        <motion.div style={{ x: textX }}>
          <SlideText service={service} active={active} />
        </motion.div>
        <motion.div
          className="relative py-2"
          aria-hidden="true"
          style={{ x: sceneX, y: sceneY, perspective: 1200 }}
        >
          <motion.div style={{ rotateY: posterRotateY, transformStyle: 'preserve-3d' }}>
            <ServicePoster service={service} i={i} active={active} reduce={false} tilt />
          </motion.div>
        </motion.div>
      </div>
    </motion.article>
  );
}

function ScrollCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dims, setDims] = useState({ viewport: 0, slide: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  // Dwell mapping: progress moves slowly near each slide (a gentle snap
  // feel, the slide rests a moment) and faster between slides. The spring
  // then gives the mouse wheel its weighted, gliding feel.
  const dwell = useTransform(
    scrollYProgress,
    [0, 0.16, 0.34, 0.5, 0.67, 0.83, 1],
    [0, 0.015, 1 / 3, 0.35, 2 / 3, 0.685, 1],
  );
  const progress = useSpring(dwell, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(progress, 'change', (v) => {
    const next = Math.min(LAST, Math.max(0, Math.round(v * LAST)));
    setIndex((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const measure = () => {
      const slide = viewport.querySelector<HTMLElement>('[data-slide]');
      setDims({
        viewport: viewport.offsetWidth,
        slide: slide?.offsetWidth ?? 0,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const startX = dims.slide > 0 ? (dims.viewport - dims.slide) / 2 : 0;
  const trackX = useTransform(
    progress,
    [0, 1],
    [startX, startX - LAST * (dims.slide + GAP)],
  );
  const barColor = useTransform(
    progress,
    SERVICES.map((_, i) => i / LAST),
    SERVICES.map((s) => s.color),
  );

  const go = useCallback((i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = Math.min(LAST, Math.max(0, i));
    const top = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (scrollable * clamped) / LAST,
      behavior: 'smooth',
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[320vh] text-left"
      aria-label="Compare our four services"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden bg-white">
        {SERVICES.map((service, i) => (
          <TintLayer key={service.id} progress={progress} i={i} tint={service.tint} />
        ))}
        {SERVICES.map((service, i) => (
          <WordLayer
            key={service.id}
            progress={progress}
            i={i}
            word={service.word}
            color={service.color}
          />
        ))}

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
          <Header
            index={index}
            hint="Keep scrolling — each service slides in, one by one."
            onPrev={() => go(index - 1)}
            onNext={() => go(index + 1)}
          />
        </div>

        <div ref={viewportRef} className="relative z-10 mt-4">
          <motion.div className="flex" style={{ gap: GAP, x: trackX }}>
            {SERVICES.map((service, i) => (
              <ScrollSlide
                key={service.id}
                progress={progress}
                service={service}
                i={i}
                active={i === index}
                onTap={() => go(i)}
              />
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto mt-4 w-full max-w-6xl px-5 pb-14 sm:px-6">
          <div
            className="mx-auto h-1.5 max-w-md overflow-hidden rounded-full bg-slate-900/10"
            aria-hidden="true"
          >
            <motion.div
              className="h-full origin-left rounded-full"
              style={{ scaleX: progress, backgroundColor: barColor }}
            />
          </div>
          <div className="mt-3">
            <Dots index={index} onGo={go} />
          </div>
          <div className="mt-3 flex items-center justify-center gap-6">
            <FooterNote />
          </div>
          {index < LAST && (
            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-bold text-slate-500">
              Scroll
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown size={15} />
              </motion.span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Mobile / tablet: swipe carousel ---------------- */

function SwipeCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [slideWidth, setSlideWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex(((next % SERVICES.length) + SERVICES.length) % SERVICES.length);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const measure = () => {
      const slide = viewport.querySelector<HTMLElement>('[data-slide]');
      if (slide) setSlideWidth(slide.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(index + 1), 6000);
    return () => clearInterval(timer);
  }, [index, paused, go]);

  const viewportWidth = viewportRef.current?.offsetWidth ?? 0;
  const offset =
    slideWidth > 0
      ? (viewportWidth - slideWidth) / 2 - index * (slideWidth + GAP)
      : 0;

  return (
    <section
      className="overflow-hidden bg-white py-16 text-left"
      aria-label="Compare our four services"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Header
          index={index}
          hint="Swipe through the four services. See what each one does, how long it takes, and what you get."
          onPrev={() => go(index - 1)}
          onNext={() => go(index + 1)}
        />
      </div>

      <div
        ref={viewportRef}
        className="mt-10 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPointerDown={(e) => {
          dragStart.current = e.clientX;
          setPaused(true);
        }}
        onPointerUp={(e) => {
          if (dragStart.current !== null) {
            const dx = e.clientX - dragStart.current;
            if (dx < -45) go(index + 1);
            else if (dx > 45) go(index - 1);
          }
          dragStart.current = null;
          setPaused(false);
        }}
        onPointerCancel={() => {
          dragStart.current = null;
          setPaused(false);
        }}
      >
        <motion.div
          className="flex"
          style={{ gap: GAP }}
          animate={{ x: offset }}
          transition={{ type: 'spring', stiffness: 210, damping: 30 }}
        >
          {SERVICES.map((service, i) => {
            const active = i === index;
            return (
              <motion.article
                key={service.id}
                id={service.id}
                data-slide
                aria-hidden={!active}
                animate={{
                  scale: active ? 1 : 0.94,
                  opacity: active ? 1 : 0.45,
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                onClick={() => {
                  if (!active) go(i);
                }}
                className="w-[88%] shrink-0 rounded-[2rem] p-6 sm:p-10"
                style={{
                  backgroundColor: service.tint,
                  boxShadow: active
                    ? '0 36px 70px -32px rgba(15,23,42,0.35)'
                    : '0 18px 40px -28px rgba(15,23,42,0.3)',
                }}
              >
                <div className="grid items-center gap-8">
                  <SlideText service={service} active={active} />
                  <div className="relative py-2" aria-hidden="true">
                    <ServicePoster
                      service={service}
                      i={i}
                      active={active}
                      reduce={false}
                      tilt={false}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mt-8">
          <Dots index={index} onGo={go} />
        </div>
        <div className="mt-6">
          <FooterNote />
        </div>
      </div>
    </section>
  );
}

/* --------------- Reduced motion: simple readable list --------------- */

function SimpleList() {
  return (
    <section
      className="bg-white py-16 text-left sm:py-24"
      aria-label="Compare our four services"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Which service do you need?
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">
          Four services. See what each one does, how long it takes, and what
          you get.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, i) => {
            return (
              <article
                key={service.id}
                id={service.id}
                className="rounded-[2rem] p-6 sm:p-8"
                style={{ backgroundColor: service.tint }}
              >
                <SlideText service={service} active />
                <div className="relative py-6" aria-hidden="true">
                  <ServicePoster service={service} i={i} active reduce tilt={false} />
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-10">
          <FooterNote />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Entry ------------------------------ */

export default function ServicesCompare() {
  const reduceMotion = useReducedMotion() ?? false;
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  if (reduceMotion) return <SimpleList />;
  return isDesktop ? <ScrollCarousel /> : <SwipeCarousel />;
}

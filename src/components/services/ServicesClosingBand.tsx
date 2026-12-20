import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CircleHelp,
  LayoutDashboard,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Search,
  Sheet,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const EASING = [0.22, 1, 0.36, 1] as const;

const OPTIONS = [
  {
    id: 'website',
    word: 'WEBSITE',
    label: 'Business Website',
    color: '#4285F4',
    tint: '#EEF4FE',
    icon: MonitorSmartphone,
    line: 'Customers message you directly.',
    message:
      'Hi VOOO LABS, I think I need a business website that brings enquiries. Please tell me the price and time.',
  },
  {
    id: 'portal',
    word: 'PORTAL',
    label: 'Customer Portal',
    color: '#5B5BD6',
    tint: '#EFEFFB',
    icon: LayoutDashboard,
    line: 'Customers check status themselves.',
    message:
      'Hi VOOO LABS, I think I need a customer portal so customers can check their status themselves. Please tell me the price and time.',
  },
  {
    id: 'software',
    word: 'SOFTWARE',
    label: 'Business Software',
    color: '#7C3AED',
    tint: '#F3EEFD',
    icon: Sheet,
    line: 'Follow-ups never get forgotten.',
    message:
      'Hi VOOO LABS, I think I need business software instead of Excel for follow-ups, orders and bills. Please tell me the price and time.',
  },
  {
    id: 'google',
    word: 'GOOGLE',
    label: 'Google Visibility',
    color: '#F97316',
    tint: '#FEF3E8',
    icon: Search,
    line: 'Customers find you first.',
    message:
      'Hi VOOO LABS, customers cannot find my business on Google. Can you help us get found on Google, Maps and AI answers?',
  },
  {
    id: 'not-sure',
    word: 'NOT SURE',
    label: 'Not sure yet',
    color: '#0A0F1E',
    tint: '#EEF1F6',
    icon: CircleHelp,
    line: 'Tell us the problem. We will suggest.',
    message:
      'Hi VOOO LABS, I am not sure which service my business needs. Here is my problem: ',
  },
] as const;

type OptionId = (typeof OPTIONS)[number]['id'];

export default function ServicesClosingBand() {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<OptionId>('not-sure');
  const selected = OPTIONS.find((option) => option.id === selectedId) ?? OPTIONS[4];

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(selected.message)}`;
  const emailUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Which service do I need?')}&body=${encodeURIComponent(selected.message)}`;

  return (
    <section
      aria-labelledby="services-cta"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#FBFCFE] px-4 pb-32 pt-20 sm:px-6 sm:py-24"
    >
      {/* Soft logo-colour light, section stays light */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 transition-opacity duration-700"
        style={{ background: `radial-gradient(560px circle at 50% -10%, ${selected.color}24, transparent 65%)` }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASING }}
          className="text-center"
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Last step
          </span>
          <h2
            id="services-cta"
            className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Not sure which one you need?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Tell us your problem. We will suggest the right service — and tell you the
            price and time before any work starts.
          </p>
        </motion.div>

        {/* Mini posters: tap the one closest to your need */}
        <div
          className="mt-10 flex flex-wrap items-end justify-center gap-3 sm:gap-4"
          role="group"
          aria-label="Choose a service, or not sure"
        >
          {OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = option.id === selectedId;
            return (
              <motion.button
                key={option.id}
                type="button"
                onClick={() => setSelectedId(option.id)}
                aria-pressed={isSelected}
                animate={
                  reduceMotion
                    ? undefined
                    : { y: isSelected ? -10 : 0, rotate: isSelected ? -1.5 : 0, scale: isSelected ? 1.06 : 0.97, opacity: isSelected ? 1 : 0.72 }
                }
                whileHover={reduceMotion ? undefined : { y: isSelected ? -10 : -4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className={`w-[31%] min-w-[6.5rem] overflow-hidden rounded-xl bg-white text-left shadow-md ring-1 transition-shadow sm:w-36 ${
                  isSelected ? 'shadow-xl' : 'shadow-slate-200/70 hover:shadow-lg'
                }`}
                style={{
                  ['--tw-ring-color' as string]: isSelected ? option.color : '#E2E8F0',
                  boxShadow: isSelected
                    ? `0 18px 36px -14px ${option.color}66`
                    : undefined,
                }}
              >
                <span
                  className="block px-3 py-2 text-[11px] font-extrabold tracking-widest text-white sm:text-xs"
                  style={{ backgroundColor: option.color }}
                >
                  {option.word}
                </span>
                <span className="block px-3 pb-3 pt-2.5" style={{ backgroundColor: option.tint }}>
                  <Icon size={22} style={{ color: option.color }} aria-hidden="true" />
                  <span className="mt-1.5 block text-[13px] font-bold leading-snug text-slate-900 sm:text-sm">
                    {option.label}
                  </span>
                  <span
                    className={`mt-1 flex items-center gap-1 text-[11px] font-bold ${
                      isSelected ? 'text-slate-700' : 'text-slate-400'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check size={12} strokeWidth={3.5} aria-hidden="true" /> Selected
                      </>
                    ) : (
                      'Tap to pick'
                    )}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* The counter ticket: your ready message */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.1, ease: EASING }}
          className="relative mx-auto mt-10 max-w-3xl rounded-2xl bg-white shadow-[0_36px_70px_-32px_rgba(15,23,42,0.4)] ring-1 ring-slate-200"
        >
          {/* Ticket top strip in the picked colour */}
          <div
            className="flex items-center justify-between gap-3 rounded-t-2xl px-5 py-3 transition-colors duration-500 sm:px-7"
            style={{ backgroundColor: selected.tint }}
          >
            <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
              Your message is ready
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={selected.id}
                initial={{ opacity: 0, rotate: reduceMotion ? 0 : -8, scale: reduceMotion ? 1 : 0.8 }}
                animate={{ opacity: 1, rotate: reduceMotion ? 0 : -3, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASING }}
                className="rounded-md border-2 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-widest"
                style={{ borderColor: selected.color, color: selected.color }}
              >
                {selected.word}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Perforated tear line */}
          <div className="relative" aria-hidden="true">
            <div className="border-t-2 border-dashed border-slate-200" />
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#FBFCFE] ring-1 ring-slate-200" />
            <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[#FBFCFE] ring-1 ring-slate-200" />
          </div>

          <div className="px-5 py-6 sm:px-7 sm:py-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.32, ease: EASING }}
              >
                <p className="text-lg font-bold text-slate-900 sm:text-xl">{selected.line}</p>
                <p className="mt-2.5 rounded-xl bg-slate-50 px-4 py-3.5 text-[15px] leading-relaxed text-slate-700 ring-1 ring-slate-100 sm:text-base">
                  “{selected.message}”
                </p>
              </motion.div>
            </AnimatePresence>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex min-h-[3.75rem] w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-extrabold text-[#06281A] shadow-lg shadow-emerald-500/25 transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40 sm:text-lg"
            >
              <MessageCircle size={22} aria-hidden="true" />
              Send this on WhatsApp
              <ArrowRight size={20} aria-hidden="true" />
            </a>
            <p className="mt-3 text-center text-sm text-slate-500">
              Nothing is sent from this page. WhatsApp opens with the message ready —
              you press send.
            </p>

            <div className="mt-5 flex flex-col items-center justify-center gap-2 text-sm font-semibold sm:flex-row sm:gap-6">
              <a
                href={emailUrl}
                className="inline-flex min-h-11 items-center gap-1.5 text-slate-600 underline-offset-4 transition hover:text-slate-900 hover:underline"
              >
                <Mail size={16} aria-hidden="true" /> Email instead: {COMPANY.email}
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-1.5 text-slate-600 underline-offset-4 transition hover:text-slate-900 hover:underline"
              >
                Or use the contact form <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
          Our team replies and builds it with you. Price and time are clear
          before we start — no surprises, and 100% of the code and domain stay in your name.
        </p>
      </div>
    </section>
  );
}

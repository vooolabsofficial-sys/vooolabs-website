import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bell, Check, Link2, Mail, MessageCircle, MousePointerClick } from 'lucide-react';
import { COMPANY } from '../../content/company';

const INDIGO = '#5B5BD6';
const EASING = [0.22, 1, 0.36, 1] as const;

const MESSAGE =
  'Hi VOOO LABS, our customers keep calling us for updates. Please tell me how a customer portal can help, with price and time.';

const STEPS = [
  { label: 'Customer opens one link', done: true },
  { label: 'Status, documents, payment inside', done: true },
  { label: 'WhatsApp alert, no calling you', done: true },
];

export default function WebAppsCta() {
  const reduce = useReducedMotion() ?? false;
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <section
      aria-labelledby="webapps-cta"
      className="relative overflow-hidden border-t border-indigo-100 bg-gradient-to-b from-indigo-50 to-white py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none text-[6rem] font-black leading-none tracking-tight text-indigo-600/[0.06] sm:text-[9rem]"
      >
        PORTAL
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-indigo-700">
            Start your portal
          </span>
          <h2
            id="webapps-cta"
            className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Give customers one link, not your phone number.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            Tell us what customers call you for today. We ask simple questions, then give a clear
            price and time — before any work begins.
          </p>
          <ul className="mt-6 space-y-2.5">
            {[
              'Time decided per project',
              'No app download for customers',
              '100% code in your name',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5 font-semibold text-slate-800">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: INDIGO }}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 font-bold text-slate-800 shadow-sm transition hover:border-indigo-300 hover:text-indigo-700"
            >
              <Mail size={18} />
              {COMPANY.email}
            </a>
            <Link
              to="/contact?service=web-apps"
              className="inline-flex min-h-[52px] items-center gap-1.5 px-2 font-bold text-indigo-700 transition hover:text-indigo-900"
            >
              Or use the contact form
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* One-link phone poster */}
        <div className="relative mx-auto w-full max-w-[420px]" style={{ perspective: 1200 }}>
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[2rem] bg-indigo-200/70"
          />
          <motion.div
            initial={reduce ? false : { rotateY: -6, rotateX: 3, y: 24 }}
            whileInView={{ rotateY: -3, rotateX: 1.5, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: EASING }}
            className="relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-white shadow-[0_36px_70px_-30px_rgba(55,48,163,0.5)]"
          >
            <div className="px-6 py-5 text-white" style={{ backgroundColor: INDIGO }}>
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-100">
                Your customer portal
              </span>
              <div className="mt-3 flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-2.5 font-bold">
                <Link2 size={17} className="shrink-0" />
                <span className="truncate">yourbusiness.in/login</span>
                <motion.span
                  aria-hidden="true"
                  animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="ml-auto shrink-0"
                >
                  <MousePointerClick size={19} />
                </motion.span>
              </div>
            </div>

            <div className="px-6 py-5">
              <ul className="space-y-3">
                {STEPS.map((row, i) => (
                  <motion.li
                    key={row.label}
                    initial={reduce ? false : { opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.15, duration: 0.35, ease: EASING }}
                    className="flex items-center gap-2.5 font-bold text-slate-800"
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: INDIGO }}
                    >
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {row.label}
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.4, ease: EASING }}
                className="mt-5 flex items-start gap-3 rounded-2xl bg-indigo-50 px-4 py-3"
              >
                <span
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: INDIGO }}
                >
                  <Bell size={16} />
                </span>
                <p className="text-sm leading-relaxed text-slate-700">
                  <strong className="text-slate-900">Alert sent.</strong> Your customer knows —
                  without calling you.
                </p>
              </motion.div>

              <div className="mt-5 border-t border-dashed border-indigo-200 pt-5">
                <div className="rounded-2xl rounded-bl-md bg-indigo-50 px-4 py-3 text-[15px] leading-relaxed text-slate-700">
                  {MESSAGE}
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full text-base font-extrabold text-white shadow-[0_18px_36px_-14px_rgba(91,91,214,0.8)] transition hover:brightness-110"
                  style={{ backgroundColor: INDIGO }}
                >
                  <MessageCircle size={20} />
                  Send this on WhatsApp
                </a>
                <p className="mt-3 text-center text-xs font-medium text-slate-500">
                  Nothing is sent from this page. WhatsApp opens with the message ready — you press
                  send.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../content/company';

const PURPLE = '#7C3AED';
const EASING = [0.22, 1, 0.36, 1] as const;

const MESSAGE =
  'Hi VOOO LABS, this is how we work today: we manage customers, orders and bills in Excel. Please tell me how a system can help, with price and time.';

const TODAY = [
  { label: 'Customers in Excel', done: false },
  { label: 'Follow-ups from memory', done: false },
  { label: 'Bills made by hand', done: false },
];

const WITH_SYSTEM = [
  { label: 'Every customer saved', done: true },
  { label: 'Reminder before time', done: true },
  { label: 'GST bill in one tap', done: true },
];

export default function SoftwareCta() {
  const reduce = useReducedMotion() ?? false;
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <section
      aria-labelledby="software-cta"
      className="relative overflow-hidden border-t border-purple-100 bg-gradient-to-b from-purple-50 to-white py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none text-[6rem] font-black leading-none tracking-tight text-purple-600/[0.06] sm:text-[9rem]"
      >
        SYSTEM
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-purple-700">
            Start your system
          </span>
          <h2
            id="software-cta"
            className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Tell us how you work today.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            One message is enough to start. We ask simple questions about your daily work, then
            give a clear price and time — before any work begins.
          </p>
          <ul className="mt-6 space-y-2.5">
            {[
              'Time decided per project',
              '100% code and data in your name',
              'Built around your daily work',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5 font-semibold text-slate-800">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: PURPLE }}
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
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 font-bold text-slate-800 shadow-sm transition hover:border-purple-300 hover:text-purple-700"
            >
              <Mail size={18} />
              {COMPANY.email}
            </a>
            <Link
              to="/contact?service=software"
              className="inline-flex min-h-[52px] items-center gap-1.5 px-2 font-bold text-purple-700 transition hover:text-purple-900"
            >
              Or use the contact form
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* Today → system ticket */}
        <div className="relative" style={{ perspective: 1200 }}>
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-4 translate-y-4 -rotate-2 rounded-[1.75rem] bg-purple-200/70"
          />
          <motion.div
            initial={reduce ? false : { rotateY: 6, rotateX: 3, y: 24 }}
            whileInView={{ rotateY: 3, rotateX: 1.5, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: EASING }}
            className="relative overflow-hidden rounded-[1.75rem] border border-purple-100 bg-white shadow-[0_36px_70px_-30px_rgba(76,29,149,0.45)]"
          >
            <div className="grid grid-cols-2">
              <div className="border-r border-dashed border-purple-200 bg-slate-50/80 px-5 py-5 sm:px-6">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Today
                </span>
                <ul className="mt-3 space-y-2.5">
                  {TODAY.map((row) => (
                    <li
                      key={row.label}
                      className="text-sm font-semibold leading-snug text-slate-500 line-through decoration-red-300 decoration-2"
                    >
                      {row.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-5 py-5 sm:px-6">
                <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700">
                  With your system
                </span>
                <ul className="mt-3 space-y-2.5">
                  {WITH_SYSTEM.map((row, i) => (
                    <motion.li
                      key={row.label}
                      initial={reduce ? false : { opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + i * 0.15, duration: 0.35, ease: EASING }}
                      className="flex items-start gap-2 text-sm font-bold leading-snug text-slate-800"
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: PURPLE }}
                      >
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                      {row.label}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-dashed border-purple-200 px-5 py-5 sm:px-6">
              <div className="rounded-2xl rounded-bl-md bg-purple-50 px-4 py-3 text-[15px] leading-relaxed text-slate-700">
                {MESSAGE}
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full text-base font-extrabold text-white shadow-[0_18px_36px_-14px_rgba(124,58,237,0.7)] transition hover:brightness-110"
                style={{ backgroundColor: PURPLE }}
              >
                <MessageCircle size={20} />
                Send this on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs font-medium text-slate-500">
                Nothing is sent from this page. WhatsApp opens with the message ready — you press
                send.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

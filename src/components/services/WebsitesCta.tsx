import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../content/company';

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

const MESSAGE =
  'Hi VOOO LABS, I need a website for my business. Please tell me the price and time.';

export default function WebsitesCta() {
  const reduce = useReducedMotion() ?? false;
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <section
      aria-labelledby="websites-cta"
      className="relative overflow-hidden border-t border-blue-100 bg-gradient-to-b from-blue-50 to-white py-16 text-left sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none text-[7rem] font-black leading-none tracking-tight text-blue-600/[0.06] sm:text-[10rem]"
      >
        START
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
            Start your website
          </span>
          <h2
            id="websites-cta"
            className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
          >
            Tell us about your business. Get a clear price and time.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            One message is enough to start. We ask simple questions, then tell you the exact price
            and time — before any work begins.
          </p>

          <ul className="mt-6 space-y-2.5">
            {[
              'Time decided per project',
              '100% code and domain in your name',
              'Zero templates, zero lock-in',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5 font-semibold text-slate-800">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: BLUE }}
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
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 font-bold text-slate-800 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
            >
              <Mail size={18} />
              {COMPANY.email}
            </a>
            <Link
              to="/contact?service=websites"
              className="inline-flex min-h-[52px] items-center gap-1.5 px-2 font-bold text-blue-700 transition hover:text-blue-900"
            >
              Or use the contact form
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* Phone with the ready message */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASING }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="rounded-[2.2rem] border border-slate-200 bg-white p-3 shadow-[0_40px_80px_-40px_rgba(66,133,244,0.65)]">
            <div className="rounded-[1.8rem] bg-[#ECE5DD] px-4 pb-5 pt-4">
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-black text-white"
                  style={{ backgroundColor: BLUE }}
                >
                  V
                </span>
                <span>
                  <span className="block text-sm font-extrabold text-slate-900">VOOO LABS</span>
                  <span className="block text-xs text-slate-500">Online studio · Maharashtra</span>
                </span>
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: 0.35, ease: EASING }}
                className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-4 py-3 shadow-sm"
              >
                <p className="text-[15px] leading-relaxed text-slate-900">{MESSAGE}</p>
                <p className="mt-1 text-right text-[11px] text-slate-500">Ready to send</p>
              </motion.div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex min-h-[60px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-base font-extrabold text-white shadow-lg transition hover:brightness-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
              >
                <MessageCircle size={20} />
                Send this on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
                Nothing is sent from this page. WhatsApp opens with the message ready — you press
                send.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

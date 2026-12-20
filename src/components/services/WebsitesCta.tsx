import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Check, CheckCheck, Mail, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../content/company';

/**
 * Websites CTA — scroll pravas.
 * The WhatsApp message gets ready word by word as you scroll;
 * the send button itself is the real action (opens WhatsApp).
 * Company voice: "Hello VOOO LABS…" — you message the company.
 */

const BLUE = '#4285F4';
const EASING = [0.22, 1, 0.36, 1] as const;

const MESSAGE =
  'Hello VOOO LABS, I need a website for my business. Please tell me the price and time.';
const WORDS = MESSAGE.split(' ');

/** One word of the message, appearing as the scroll reaches it. */
function Word({ p, index, children }: { p: MotionValue<number>; index: number; children: string }) {
  const from = 0.18 + (index / WORDS.length) * 0.5;
  const opacity = useTransform(p, [from, from + 0.05], [0.12, 1]);
  return (
    <motion.span style={{ opacity }}>
      {children}
      {index < WORDS.length - 1 ? ' ' : ''}
    </motion.span>
  );
}

function PhoneScene({ p }: { p: MotionValue<number> }) {
  const phoneY = useTransform(p, [0, 0.3], [36, 0]);
  const phoneRotate = useTransform(p, [0, 0.3], [3, 0]);
  const bubbleScale = useTransform(p, [0.1, 0.3], [0.92, 1]);
  const bubbleOpacity = useTransform(p, [0.08, 0.24], [0, 1]);
  const readyOpacity = useTransform(p, [0.72, 0.84], [0, 1]);
  const sendScale = useTransform(p, [0.78, 0.86, 0.94, 1], [1, 1.05, 1, 1.03]);
  const glowOpacity = useTransform(p, [0.7, 1], [0.25, 0.7]);

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <div className="relative mx-auto w-full max-w-sm" style={{ perspective: 1100 }}>
      {/* depth layers + glow behind the phone */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-[48px]"
        style={{
          opacity: glowOpacity,
          background: `radial-gradient(380px circle at 60% 30%, ${BLUE}30, transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-5 translate-y-5 rotate-[4deg] rounded-[2.2rem] bg-blue-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-4 translate-y-3 -rotate-[3deg] rounded-[2.2rem] bg-white ring-1 ring-slate-200"
      />

      <motion.div
        className="relative rounded-[2.2rem] border border-slate-200 bg-white p-3 shadow-[0_40px_80px_-40px_rgba(66,133,244,0.65)]"
        style={{ y: phoneY, rotate: phoneRotate }}
      >
        <div className="rounded-[1.8rem] bg-[#ECE5DD] px-4 pb-5 pt-4">
          <div className="mb-4 flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-black text-white"
              style={{ backgroundColor: BLUE }}
              aria-hidden="true"
            >
              V
            </span>
            <span>
              <span className="block text-sm font-extrabold text-slate-900">VOOO LABS</span>
              <span className="block text-xs text-slate-500">Online studio · Maharashtra</span>
            </span>
            <span className="ml-auto rounded-full bg-slate-900/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              Demo preview
            </span>
          </div>

          <motion.div
            className="ml-auto max-w-[88%] origin-bottom-right rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-4 py-3 shadow-sm"
            style={{ scale: bubbleScale, opacity: bubbleOpacity }}
          >
            <p className="text-[15px] leading-relaxed text-slate-900">
              {WORDS.map((word, i) => (
                <Word key={`${word}-${i}`} p={p} index={i}>
                  {word}
                </Word>
              ))}
            </p>
            <motion.p
              className="mt-1 flex items-center justify-end gap-1 text-[11px] font-semibold text-slate-500"
              style={{ opacity: readyOpacity }}
            >
              Ready to send <CheckCheck size={14} className="text-sky-600" aria-hidden="true" />
            </motion.p>
          </motion.div>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex min-h-[60px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-base font-extrabold text-white shadow-lg transition hover:brightness-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
            style={{ scale: sendScale }}
          >
            <MessageCircle size={20} aria-hidden="true" />
            Send this on WhatsApp
          </motion.a>
          <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
            Nothing is sent from this page. WhatsApp opens with the message ready — you press send.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function CtaWords() {
  return (
    <div>
      <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
        Start your website
      </span>
      <h2
        id="websites-cta"
        className="text-[27px] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl"
      >
        Tell us about your business. Get a clear price and time.
      </h2>
      <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
        One message is enough to start.{' '}
        <span className="hidden sm:inline">
          We ask simple questions, then tell you the exact price and time — before any work
          begins.{' '}
        </span>
        Keep scrolling and watch your message get ready.
      </p>

      <ul className="mt-4 space-y-1.5 sm:mt-6 sm:space-y-2.5">
        {[
          'Time decided per project',
          '100% code and domain in your name',
          'Zero templates, zero lock-in',
        ].map((point) => (
          <li key={point} className="flex items-center gap-2.5 text-[15px] font-semibold text-slate-800 sm:text-base">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: BLUE }}
            >
              <Check size={14} strokeWidth={3} aria-hidden="true" />
            </span>
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mt-8">
        <a
          href={`mailto:${COMPANY.email}`}
          className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-blue-300 hover:text-blue-700 sm:min-h-[52px] sm:px-5 sm:text-base"
        >
          <Mail size={18} aria-hidden="true" />
          {COMPANY.email}
        </a>
        <Link
          to="/contact?service=websites"
          className="inline-flex min-h-[46px] items-center gap-1.5 px-1 text-sm font-bold text-blue-700 transition hover:text-blue-900 sm:min-h-[52px] sm:px-2 sm:text-base"
        >
          Or use the contact form
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function StaticPhone() {
  const end = useMotionValue(1);
  return <PhoneScene p={end} />;
}

/* ───────────────────────── section ───────────────────────── */

export default function WebsitesCta() {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0, 0, 1, 1]);
  const ghostX = useTransform(progress, [0, 1], ['2%', '-8%']);

  return (
    <section
      aria-labelledby="websites-cta"
      className="relative border-t border-blue-100 bg-gradient-to-b from-blue-50 to-white text-left"
    >
      <div className="sr-only">
        <p>
          One message is enough to start. We ask simple questions, then tell you the exact price
          and time — before any work begins. Start your website: message VOOO LABS on WhatsApp —
          “{MESSAGE}” Nothing is sent from this page; WhatsApp opens with the message ready and
          you press send.
        </p>
      </div>

      {reduce ? (
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 overflow-hidden px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: EASING }}
          >
            <CtaWords />
          </motion.div>
          <StaticPhone />
        </div>
      ) : (
        <div ref={trackRef} className="relative h-[230dvh] lg:h-[240dvh]">
          <div className="sticky top-0 flex h-[100dvh] flex-col overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 left-0 select-none whitespace-nowrap text-[30vw] font-black leading-none tracking-tight text-blue-600/[0.06] lg:text-[160px]"
              style={{ x: ghostX }}
            >
              START
            </motion.span>

            <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-[92px] pt-[92px] sm:px-6 sm:pb-24 lg:pt-[104px]">
              <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-2 lg:gap-12">
                <CtaWords />
                <div className="h-[296px] sm:h-auto">
                  <div className="origin-top max-sm:scale-[0.82]">
                    <PhoneScene p={progress} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

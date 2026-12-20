import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../content/company';

const PURPLE = '#7C3AED';

const MESSAGE =
  'Hello VOOO LABS, this is how we work today: we manage customers, orders and bills in Excel. Please tell me how a system can help, with price and time.';

/* Message che tukde — scroll var ek-ek jodun purna message tayar hoto. */
const MESSAGE_PARTS = [
  'Hello VOOO LABS,',
  ' this is how we work today:',
  ' we manage customers, orders and bills in Excel.',
  ' Please tell me how a system can help, with price and time.',
] as const;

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

const POINTS = [
  'Time decided per project',
  '100% code and data in your name',
  'Built around your daily work',
] as const;

/** Scroll progress var ek tukda prakat hoto — thambavla ki thambto. */
function Reveal({
  p,
  from,
  to,
  children,
  className,
}: {
  p: MotionValue<number>;
  from: number;
  to: number;
  children: React.ReactNode;
  className?: string;
}) {
  const opacity = useTransform(p, [from, to], [0, 1]);
  const y = useTransform(p, [from, to], [18, 0]);
  return (
    <motion.li className={className} style={{ opacity, y }}>
      {children}
    </motion.li>
  );
}

function MessagePart({ p, index, children }: { p: MotionValue<number>; index: number; children: React.ReactNode }) {
  const from = 0.3 + index * 0.14;
  const opacity = useTransform(p, [from, from + 0.12], [0.12, 1]);
  const y = useTransform(p, [from, from + 0.12], [6, 0]);
  return (
    <motion.span className="inline-block whitespace-pre-wrap" style={{ opacity, y }}>
      {children}
    </motion.span>
  );
}

export default function SoftwareCta() {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  // Entry hold: section purna disayla laglyavarach scene pudhe sarakto.
  const progress = useTransform(scrollYProgress, [0, 0.12, 0.92, 1], [0, 0, 1, 1]);

  const ticketRotateY = useTransform(progress, [0, 1], [8, 3]);
  const ticketRotateX = useTransform(progress, [0, 1], [4, 1.5]);
  const ticketY = useTransform(progress, [0, 1], [36, 0]);
  const backY = useTransform(progress, [0, 1], [10, 18]);
  const backRotate = useTransform(progress, [0, 1], [-1, -2.5]);
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);
  const sendScale = useTransform(progress, [0.82, 1], [0.96, 1]);

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  const left = (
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
        One message is enough to start. We ask simple questions about your daily work, then give a
        clear price and time — before any work begins.
      </p>
      <ul className="mt-6 space-y-2.5">
        {POINTS.map((point, i) =>
          reduce ? (
            <li key={point} className="flex items-center gap-2.5 font-semibold text-slate-800">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: PURPLE }}
              >
                <Check size={14} strokeWidth={3} />
              </span>
              {point}
            </li>
          ) : (
            <Reveal key={point} p={progress} from={0.15 + i * 0.12} to={0.32 + i * 0.12} className="flex items-center gap-2.5 font-semibold text-slate-800">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: PURPLE }}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
                {point}
            </Reveal>
          ),
        )}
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
  );

  const ticketInner = (
    <>
      <div className="grid grid-cols-2">
        <div className="border-r border-dashed border-purple-200 bg-slate-50/80 px-5 py-5 sm:px-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Today</span>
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
            {WITH_SYSTEM.map((row, i) =>
              reduce ? (
                <li key={row.label} className="flex items-start gap-2 text-sm font-bold leading-snug text-slate-800">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: PURPLE }}
                  >
                    <Check size={12} strokeWidth={3.5} />
                  </span>
                  {row.label}
                </li>
              ) : (
                <Reveal key={row.label} p={progress} from={0.2 + i * 0.13} to={0.38 + i * 0.13} className="flex items-start gap-2 text-sm font-bold leading-snug text-slate-800">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: PURPLE }}
                    >
                      <Check size={12} strokeWidth={3.5} />
                    </span>
                    {row.label}
                </Reveal>
              ),
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-dashed border-purple-200 px-5 py-5 sm:px-6">
        <p className="rounded-2xl rounded-bl-md bg-purple-50 px-4 py-3 text-[15px] leading-relaxed text-slate-700">
          {reduce
            ? MESSAGE
            : MESSAGE_PARTS.map((part, i) => (
                <MessagePart key={part} p={progress} index={i}>
                  {part}
                </MessagePart>
              ))}
        </p>
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full text-base font-extrabold text-white shadow-[0_18px_36px_-14px_rgba(124,58,237,0.7)] transition hover:brightness-110"
          style={{ backgroundColor: PURPLE, scale: reduce ? undefined : sendScale }}
        >
          <MessageCircle size={20} />
          Send this on WhatsApp
        </motion.a>
        <p className="mt-3 text-center text-xs font-medium text-slate-500">
          Nothing is sent from this page. WhatsApp opens with the message ready — you press send.
        </p>
      </div>
    </>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="software-cta"
      className="relative overflow-hidden border-t border-purple-100 bg-gradient-to-b from-purple-50 to-white py-16 text-left sm:py-20"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none text-[6rem] font-black leading-none tracking-tight text-purple-600/[0.06] sm:text-[9rem]"
        style={reduce ? undefined : { x: ghostX }}
      >
        SYSTEM
      </motion.div>
      <div className="sr-only">
        <p>{MESSAGE}</p>
        <p>
          Today: {TODAY.map((r) => r.label).join(', ')}. With your system:{' '}
          {WITH_SYSTEM.map((r) => r.label).join(', ')}.
        </p>
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
        {left}

        {/* Today → system ticket, depth tharansah */}
        <div className="relative" style={{ perspective: 1200 }}>
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-4 rounded-[1.75rem] bg-purple-200/70"
            style={reduce ? { rotate: -2, y: 16 } : { rotate: backRotate, y: backY }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rotate-1 rounded-[1.75rem] bg-violet-100"
          />
          <motion.div
            className="relative overflow-hidden rounded-[1.75rem] border border-purple-100 bg-white shadow-[0_36px_70px_-30px_rgba(76,29,149,0.45)]"
            style={
              reduce
                ? undefined
                : { rotateY: ticketRotateY, rotateX: ticketRotateX, y: ticketY, transformStyle: 'preserve-3d' }
            }
          >
            {ticketInner}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

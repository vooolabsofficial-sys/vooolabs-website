import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  motionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Bell, Check, Link2, Mail, MessageCircle, MousePointerClick } from 'lucide-react';
import { COMPANY } from '../../content/company';

const INDIGO = '#5B5BD6';

const MESSAGE =
  'Hello VOOO LABS, our customers keep calling us for updates. Please tell me how a customer portal can help, with price and time.';

const STEPS = [
  'Customer opens one link',
  'Status, documents, payment inside',
  'WhatsApp alert, no calling you',
] as const;

const POINTS = [
  'Time decided per project',
  'No app download for customers',
  '100% code in your name',
] as const;

/** Phone madhle step scroll var ek-ek jodtat. Transform/opacity fakt. */
function JoinStep({
  progress,
  index,
  children,
}: {
  progress: MotionValue<number> | null;
  index: number;
  children: React.ReactNode;
}) {
  const from = 0.3 + index * 0.12;
  const opacity = useTransform(progress ?? ZERO, [from, from + 0.12], [0.15, 1]);
  const x = useTransform(progress ?? ZERO, [from, from + 0.12], [-18, 0]);
  return (
    <motion.li
      className="flex items-center gap-2.5 font-bold text-slate-800"
      style={progress ? { opacity, x } : undefined}
    >
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: INDIGO }}
      >
        <Check size={14} strokeWidth={3} />
      </span>
      {children}
    </motion.li>
  );
}

const ZERO = motionValue(0);

export default function WebAppsCta() {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  // Scene purna dislyavar hold: shevaticha bhag sthir rahato.
  const progress = useTransform(scrollYProgress, [0, 0.55, 1], [0, 1, 1]);

  const phoneRotateY = useTransform(progress, [0, 1], [-11, -3]);
  const phoneRotateX = useTransform(progress, [0, 1], [5, 1.5]);
  const phoneY = useTransform(progress, [0, 1], [46, 0]);
  const backRotate = useTransform(progress, [0, 1], [6, 2]);
  const backY = useTransform(progress, [0, 1], [30, 16]);
  const ghostX = useTransform(progress, [0, 1], ['2%', '-10%']);
  const alertOpacity = useTransform(progress, [0.62, 0.78], [0, 1]);
  const alertY = useTransform(progress, [0.62, 0.78], [18, 0]);
  const alertScale = useTransform(progress, [0.62, 0.78], [0.94, 1]);
  const messageOpacity = useTransform(progress, [0.72, 0.88], [0, 1]);
  const messageY = useTransform(progress, [0.72, 0.88], [20, 0]);
  const sendScale = useTransform(progress, [0.84, 0.96], [0.96, 1]);

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="webapps-cta"
      className="relative overflow-hidden border-t border-indigo-100 bg-gradient-to-b from-indigo-50 to-white py-16 text-left sm:py-20"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none text-[6rem] font-black leading-none tracking-tight text-indigo-600/[0.06] sm:text-[9rem]"
        style={reduce ? undefined : { x: ghostX }}
      >
        PORTAL
      </motion.div>

      <div className="sr-only">
        <p>{MESSAGE}</p>
        <ul>
          {STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
          {POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p>
          Nothing is sent from this page. WhatsApp opens with the message ready — you press send.
        </p>
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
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
            Tell us what customers call you for today. Our team asks simple questions, then gives a
            clear price and time — before any work begins.
          </p>
          <ul className="mt-6 space-y-2.5">
            {POINTS.map((point) => (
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

        {/* One-link phone — scroll var depth scene */}
        <div className="relative mx-auto w-full max-w-[420px]" style={{ perspective: 1200 }}>
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 rounded-[2rem] bg-indigo-200/70"
            style={reduce ? { rotate: 2, y: 16 } : { rotate: backRotate, y: backY }}
          />
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-white shadow-[0_36px_70px_-30px_rgba(55,48,163,0.5)]"
            style={
              reduce
                ? { rotateY: -3, rotateX: 1.5 }
                : { rotateY: phoneRotateY, rotateX: phoneRotateX, y: phoneY, transformStyle: 'preserve-3d' }
            }
          >
            <div className="px-6 py-5 text-white" style={{ backgroundColor: INDIGO }}>
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-100">
                Your customer portal
              </span>
              <div className="mt-3 flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-2.5 font-bold">
                <Link2 size={17} className="shrink-0" />
                <span className="truncate">yourbusiness.in/login</span>
                <span aria-hidden="true" className="ml-auto shrink-0">
                  <MousePointerClick size={19} />
                </span>
              </div>
            </div>

            <div className="px-6 py-5">
              <ul className="space-y-3" aria-hidden="true">
                {STEPS.map((label, i) => (
                  <JoinStep key={label} progress={reduce ? null : progress} index={i}>
                    {label}
                  </JoinStep>
                ))}
              </ul>

              <motion.div
                aria-hidden="true"
                className="mt-5 flex items-start gap-3 rounded-2xl bg-indigo-50 px-4 py-3"
                style={reduce ? undefined : { opacity: alertOpacity, y: alertY, scale: alertScale }}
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
                <motion.div
                  aria-hidden="true"
                  className="rounded-2xl rounded-bl-md bg-indigo-50 px-4 py-3 text-[15px] leading-relaxed text-slate-700"
                  style={reduce ? undefined : { opacity: messageOpacity, y: messageY }}
                >
                  {MESSAGE}
                </motion.div>
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full text-base font-extrabold text-white shadow-[0_18px_36px_-14px_rgba(91,91,214,0.8)] transition hover:brightness-110"
                  style={{ backgroundColor: INDIGO, scale: reduce ? undefined : sendScale }}
                >
                  <MessageCircle size={20} />
                  Send this on WhatsApp
                </motion.a>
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

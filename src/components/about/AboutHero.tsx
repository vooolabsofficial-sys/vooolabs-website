import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCheck,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { COMPANY, FOUNDER } from '../../content/company';

/* Real chunky VOOO LABS wordmark letter colours */
const BLUE = '#4285F4';
const INDIGO = '#5B5BD6';
const PURPLE = '#7C3AED';
const ORANGE = '#F97316';
const LETTERS = [BLUE, INDIGO, PURPLE, ORANGE] as const;

const PROMISES = [
  'Message the company — our team handles your project',
  'Clear price and time, confirmed before we start',
  '100% code, domain and data in your name',
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

/** One line of text rising out of a mask — the kinetic-type reveal. */
function MaskLine({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function AboutHero() {
  const reduce = useReducedMotion();
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello VOOO LABS, I saw the About page of VOOO LABS. I want to talk about my business.',
  )}`;

  return (
    <section
      className="relative bg-[#F5F6FE]"
      aria-label="About VOOO LABS — built for growing businesses"
    >
      <CinematicPortrait whatsapp={whatsapp} reduce={!!reduce} />
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Cinematic founder portrait, scroll-parallax thar:
   dotted grid → ghost COMPANY shabda → logo-rang arcs → portrait →
   glass nameplate → floating chips. Page scroll var pratyek thar
   veglya vegane sarakto (transform/opacity fakt); mouse var halka
   tilt. Photo tasach cinematic. Auto firne kahich nahi.
   ════════════════════════════════════════════════════════════════════════ */
function CinematicPortrait({ whatsapp, reduce }: { whatsapp: string; reduce: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });
  /* scroll thar: mageche jast khali, pudhche var — depth jaanavte */
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const ghostX = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const arcsY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const chipsY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const wordsY = useTransform(scrollYProgress, [0, 1], [0, 34]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 0.8 };
  const farX = useSpring(useTransform(mx, [-0.5, 0.5], [14, -14]), spring);
  const farY = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), spring);
  const midX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), spring);
  const midY = useSpring(useTransform(my, [-0.5, 0.5], [-7, 7]), spring);
  const nearX = useSpring(useTransform(mx, [-0.5, 0.5], [-22, 22]), spring);
  const nearY = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), spring);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [4, -3]), spring);
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 4]), spring);

  return (
    <div ref={trackRef} className="relative overflow-hidden pb-12 pt-[92px] sm:pt-28 lg:pb-12 lg:pt-[104px]">
      {/* dotted grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(rgba(91,91,214,0.14) 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
        }}
      />
      {/* rang glow — radial gradient, jud blur filter nahi */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at 88% 8%, rgba(124,58,237,0.20), transparent 62%), radial-gradient(460px circle at 4% 96%, rgba(249,115,22,0.18), transparent 62%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* ── Words ─────────────────────────────────────────────── */}
          <motion.div style={{ y: reduce ? 0 : wordsY }}>
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-slate-800 shadow-lg shadow-indigo-500/10"
            >
              <span className="flex" aria-hidden="true">
                {LETTERS.map((c) => (
                  <span key={c} className="h-2.5 w-2.5 rounded-full ring-2 ring-white" style={{ background: c }} />
                ))}
              </span>
              About VOOO LABS
            </motion.span>

            <h1 className="mt-5 text-[42px] font-black leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-[54px] xl:text-[58px]">
              <MaskLine delay={0.1}>Built for growing</MaskLine>
              <MaskLine delay={0.22}>
                businesses,{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: `linear-gradient(90deg, ${BLUE}, ${PURPLE} 55%, ${ORANGE})` }}
                >
                  by our team.
                </span>
              </MaskLine>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
              className="mt-4 max-w-xl text-[16px] leading-relaxed text-slate-600 sm:mt-5 sm:text-lg"
            >
              <strong className="text-slate-900">VOOO LABS</strong> is an online web &amp; software
              company serving Maharashtra, started in 2025 by founder{' '}
              <strong className="text-slate-900">Vrushabh Shinde</strong>. Our team handles your
              project step by step — website, portal or software — with clear price, clear
              time and proper billing for every payment.
            </motion.p>

            <motion.ul
              initial={reduce ? false : 'hidden'}
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.6 } } }}
              className="mt-5 space-y-2 sm:mt-6 sm:space-y-2.5"
            >
              {PROMISES.map((p) => (
                <motion.li
                  key={p}
                  variants={{
                    hidden: { opacity: 0, x: -18 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                  }}
                  className="flex items-start gap-2.5 text-[15px] font-semibold text-slate-800 sm:text-[16px]"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ background: PURPLE }}
                  >
                    <Check size={13} strokeWidth={3.5} />
                  </span>
                  {p}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
            >
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-[15px] font-bold text-white shadow-xl shadow-emerald-600/25 transition-transform hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-[16px]"
              >
                <MessageCircle size={19} /> Message VOOO LABS on WhatsApp
              </a>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-5 py-3 text-[15px] font-bold text-slate-800 transition-colors hover:border-indigo-400 sm:px-6 sm:py-3.5 sm:text-[16px]"
              >
                See what we build <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.15 }}
              className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6"
            >
              {['Online studio · Serving Maharashtra', 'Zero templates or lock-in', `Started ${COMPANY.foundedYear}`].map((chip, i) => (
                <span
                  key={chip}
                  className={`rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[13px] font-bold text-slate-600 ${i === 1 ? 'hidden sm:inline-block' : ''}`}
                >
                  {chip}
                </span>
              ))}
              <span className="ml-1 hidden items-center gap-1.5 text-[13px] font-black text-slate-500 sm:inline-flex">
                <ArrowDown size={15} style={{ color: ORANGE }} aria-hidden="true" />
                Scroll — who we are, what we build
              </span>
            </motion.div>
          </motion.div>

          {/* ── Portrait stage ────────────────────────────────────── */}
          <div
            className="relative"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => {
              mx.set(0);
              my.set(0);
            }}
          >
            {/* kinetic ghost shabda — sarvat magcha thar, scroll var khali sarakto */}
            <motion.div
              aria-hidden="true"
              style={{ y: reduce ? 0 : ghostY, x: reduce ? 0 : ghostX }}
              className="pointer-events-none absolute -top-4 left-1/2 z-0 max-w-full -translate-x-1/2 overflow-hidden sm:-top-6"
            >
              <motion.p
                style={{ x: reduce ? 0 : farX, y: reduce ? 0 : farY }}
                className="select-none whitespace-nowrap text-[11vw] font-black leading-none tracking-tighter text-indigo-500/[0.10] sm:text-[92px] lg:text-[104px]"
              >
                {'COMPANY'.split('').map((letter, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={reduce ? false : { y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease: EASE }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>

            <motion.div style={{ y: reduce ? 0 : photoY }} className="relative">
              <div className="relative mx-auto max-w-[330px] sm:max-w-[400px] lg:max-w-[385px] xl:max-w-[410px]" style={{ perspective: 1300 }}>
                {/* logo-colour arcs — madhal thar, scroll var madhyam veg */}
                <motion.div
                  aria-hidden="true"
                  style={{ y: reduce ? 0 : arcsY }}
                  className="absolute inset-0 z-0"
                >
                  <motion.div
                    style={{ x: reduce ? 0 : midX, y: reduce ? 0 : midY }}
                    className="absolute inset-0"
                  >
                    {LETTERS.map((c, i) => (
                      <motion.div
                        key={c}
                        initial={reduce ? false : { opacity: 0, rotate: 0 }}
                        animate={{ opacity: 0.16, rotate: -8 + i * 5 }}
                        transition={{ duration: 1.2, delay: 0.35 + i * 0.1, ease: EASE }}
                        className="absolute inset-0 rounded-[36px]"
                        style={{ background: c }}
                      />
                    ))}
                  </motion.div>
                </motion.div>

                <motion.div
                  className="relative z-10"
                  style={{
                    rotateX: reduce ? 0 : tiltX,
                    rotateY: reduce ? 0 : tiltY,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* portrait — clip reveal, scroll var halka cinematic zoom */}
                  <motion.div
                    initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0% round 36px)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0% round 36px)' }}
                    transition={{ duration: 1.15, delay: 0.3, ease: EASE }}
                    className="relative overflow-hidden rounded-[36px] shadow-2xl shadow-indigo-900/30 ring-1 ring-black/5"
                  >
                    <motion.picture
                      className="block"
                      style={{ scale: reduce ? 1.04 : photoScale }}
                    >
                      <source srcSet="/images/vrushabh-shinde.webp" type="image/webp" />
                      <img
                        src="/images/vrushabh-shinde.jpg"
                        alt={`${FOUNDER.name} — founder of VOOO LABS`}
                        className="aspect-[4/5] w-full object-cover object-top"
                        width={800}
                        height={1000}
                      />
                    </motion.picture>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0F1E]/92 via-[#0A0F1E]/45 to-transparent p-5 pt-16 text-white sm:p-6 sm:pt-20">
                      <motion.p
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
                        className="max-w-[85%] text-xl font-black leading-tight text-white sm:text-2xl"
                      >
                        {FOUNDER.name}
                      </motion.p>
                      <motion.p
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.18, ease: EASE }}
                        className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[14px] font-semibold text-white/85"
                      >
                        Founder · VOOO LABS
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-[12px] font-bold">
                          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                          Online · Maharashtra
                        </span>
                      </motion.p>
                    </div>
                  </motion.div>

                  {/* floating chips — sarvat pudhcha thar, scroll var sarvat vegane var */}
                  <motion.div style={{ y: reduce ? 0 : chipsY }} className="absolute inset-0 z-20">
                    <motion.div
                      style={{ x: reduce ? 0 : nearX, y: reduce ? 0 : nearY }}
                      className="absolute -left-2 top-8 w-[195px] sm:-left-12 sm:top-10 sm:w-[205px]"
                    >
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 24, rotate: -3 }}
                        animate={{ opacity: 1, y: 0, rotate: -2 }}
                        transition={{ duration: 0.8, delay: 1.25, ease: EASE }}
                        className="rounded-2xl rounded-bl-md bg-white p-3 shadow-xl shadow-indigo-900/15 ring-1 ring-black/5"
                      >
                        <p className="text-[11px] font-black uppercase tracking-wide text-slate-400">Customer</p>
                        <p className="mt-0.5 text-[14px] font-semibold leading-snug text-slate-800">
                          We need a website for our shop.
                        </p>
                      </motion.div>
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 24, rotate: 3 }}
                        animate={{ opacity: 1, y: 0, rotate: 1.5 }}
                        transition={{ duration: 0.8, delay: 1.5, ease: EASE }}
                        className="ml-7 mt-2 rounded-2xl rounded-br-md bg-[#0A0F1E] p-3 text-white shadow-xl shadow-indigo-900/25"
                      >
                        <p className="text-[11px] font-black uppercase tracking-wide text-orange-300">
                          VOOO LABS team
                        </p>
                        <p className="mt-0.5 flex items-end gap-1.5 text-[14px] font-semibold leading-snug text-white">
                          Sure — our team will talk today.
                          <CheckCheck size={15} className="shrink-0 text-sky-400" aria-hidden="true" />
                        </p>
                      </motion.div>
                    </motion.div>

                    <motion.div
                      style={{ x: reduce ? 0 : nearX, y: reduce ? 0 : nearY }}
                      className="absolute -right-1 top-16 hidden sm:-right-8 sm:block"
                    >
                      <motion.span
                        initial={reduce ? false : { opacity: 0, y: -18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[13px] font-black text-slate-800 shadow-xl shadow-indigo-900/15 ring-1 ring-black/5"
                      >
                        <MapPin size={15} style={{ color: ORANGE }} /> Online · Maharashtra
                      </motion.span>
                    </motion.div>

                    <motion.div
                      style={{ x: reduce ? 0 : nearX, y: reduce ? 0 : nearY }}
                      className="absolute -bottom-5 left-4 sm:-left-6"
                    >
                      <motion.span
                        initial={reduce ? false : { opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.65, ease: EASE }}
                        className="inline-flex items-center rounded-2xl bg-white px-4 py-3 shadow-xl shadow-indigo-900/15 ring-1 ring-black/5"
                      >
                        <img src="/images/vooolabs-logo.png" alt="VOOO LABS" className="h-6 w-auto" width={1203} height={201} />
                      </motion.span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

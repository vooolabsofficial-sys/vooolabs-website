import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCheck,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  PencilLine,
  Search,
  Sheet,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const EASING = [0.22, 1, 0.36, 1] as const;

const PROBLEMS = [
  {
    id: 'excel',
    icon: Sheet,
    accent: '#7C3AED',
    soft: '#F5F0FF',
    label: 'Customers get lost in Excel',
    detail: 'Follow-ups, orders and bills are hard to track.',
    message:
      'Hello VOOO LABS, customers are getting lost in Excel. Follow-ups and orders are hard to track. What can you build for my business?',
  },
  {
    id: 'google',
    icon: Search,
    accent: '#F97316',
    soft: '#FFF4EA',
    label: 'Customers cannot find us on Google',
    detail: 'Competitors show first when people search.',
    message:
      'Hello VOOO LABS, customers cannot find my business on Google. Competitors show first. Can you help us get found?',
  },
  {
    id: 'website',
    icon: MonitorSmartphone,
    accent: '#4285F4',
    soft: '#EEF4FF',
    label: 'We need a website that brings enquiries',
    detail: 'A clear website customers can use on any phone.',
    message:
      'Hello VOOO LABS, I need a website that brings enquiries, not just visitors. Please tell me the price and time.',
  },
  {
    id: 'portal',
    icon: MessageCircle,
    accent: '#5B5BD6',
    soft: '#F0F0FF',
    label: 'Customers keep calling for updates',
    detail: 'They should see order or booking status themselves.',
    message:
      'Hello VOOO LABS, customers keep calling us for updates. I want a simple portal where they can check status themselves.',
  },
] as const;

type ProblemId = (typeof PROBLEMS)[number]['id'];

export default function Slide4_ClosingCTA() {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<ProblemId>('excel');
  const [ownWords, setOwnWords] = useState('');

  const selected = PROBLEMS.find((problem) => problem.id === selectedId) ?? PROBLEMS[0];
  const trimmedOwnWords = ownWords.trim();

  const whatsappMessage = useMemo(() => {
    if (!trimmedOwnWords) return selected.message;
    return `Hello VOOO LABS, ${trimmedOwnWords} Can you tell me what you can build, and the price and time?`;
  }, [selected.message, trimmedOwnWords]);

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
  const emailUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent('My business problem')}&body=${encodeURIComponent(whatsappMessage)}`;

  // Scroll gives the phone its depth: it straightens as it comes into
  // full view, and the 1-2-3 line below fills as you scroll past it.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const phoneRotateY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-9, 0]);
  const phoneRotateX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [4, 0]);
  const phoneY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [36, 0]);
  const stepsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsRef,
    offset: ['start 92%', 'start 45%'],
  });
  const stepsFill = useTransform(stepsProgress, [0, 1], reduceMotion ? [1, 1] : [0, 1]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="homepage-cta"
      className="relative overflow-hidden border-t border-slate-200/80 bg-[#F7F9FF] px-4 pb-28 pt-16 sm:px-6 sm:py-20"
    >
      {/* Four small logo-colour lights — the section itself stays light. */}
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full" style={{ background: "radial-gradient(circle, #4285F419, transparent 70%)" }} aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full" style={{ background: "radial-gradient(circle, #F9731619, transparent 70%)" }} aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle, #7C3AED19, transparent 70%)" }} aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASING }}
          className="mb-10 text-left sm:mb-12 sm:text-center"
        >
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#4285F4]">
            START WITH ONE LINE
          </span>
          <h2
            id="homepage-cta"
            className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Tell us your problem <span className="text-[#7C3AED]">in one line.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mx-auto sm:text-base">
            No perfect words needed. Pick the problem closest to yours — we will prepare the
            WhatsApp message for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: pick the problem, or write it simply */}
          <div className="lg:col-span-6">
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-[11px] text-white">1</span>
              Pick your problem
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Pick your business problem">
              {PROBLEMS.map((problem) => {
                const active = problem.id === selected.id && !trimmedOwnWords;
                return (
                  <button
                    key={problem.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSelectedId(problem.id);
                      setOwnWords('');
                    }}
                    className={`min-h-[104px] rounded-3xl border p-4 text-left transition-[transform,opacity,box-shadow,border-color] duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4285F4]/25 ${
                      active
                        ? 'z-10 -translate-y-1 scale-[1.02] bg-white shadow-[0_28px_50px_-26px_rgba(10,15,30,0.5)]'
                        : 'scale-[0.99] border-slate-200 bg-white/75 opacity-80 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:opacity-100'
                    }`}
                    style={active ? { borderColor: problem.accent, boxShadow: `0 22px 45px -28px ${problem.accent}` } : undefined}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                        style={{ backgroundColor: problem.soft, color: problem.accent }}
                      >
                        <problem.icon size={19} />
                      </span>
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-white transition-colors"
                        style={{
                          backgroundColor: active ? problem.accent : 'transparent',
                          borderColor: active ? problem.accent : '#CBD5E1',
                        }}
                        aria-hidden="true"
                      >
                        {active && <Check size={13} strokeWidth={3} />}
                      </span>
                    </span>
                    <span className="mt-3 block text-[15px] font-extrabold leading-snug text-slate-900">
                      {problem.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-500">{problem.detail}</span>
                  </button>
                );
              })}
            </div>

            <label className="mt-4 block rounded-3xl border border-dashed border-slate-300 bg-white/80 p-4 focus-within:border-[#4285F4] focus-within:ring-4 focus-within:ring-[#4285F4]/15">
              <span className="flex items-center gap-2 text-sm font-extrabold text-slate-800">
                <PencilLine size={16} className="text-[#4285F4]" />
                Or write it in your own words
              </span>
              <input
                value={ownWords}
                onChange={(event) => setOwnWords(event.target.value.slice(0, 140))}
                placeholder="Example: We forget some phone orders…"
                className="mt-2 min-h-[48px] w-full bg-transparent text-base text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
                aria-label="Write your business problem in one line"
              />
              <span className="mt-1 block text-right text-[11px] font-semibold text-slate-400">
                {ownWords.length}/140
              </span>
            </label>
          </div>

          {/* RIGHT: the exact message that will open in WhatsApp */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316] text-[11px] text-white">2</span>
              Check the message
            </p>

            <div className="relative [perspective:1200px]">
              {/* back plate + floating chips give the phone its depth */}
              <div
                className="pointer-events-none absolute inset-0 translate-x-3 translate-y-4 rotate-2 rounded-[2rem]"
                style={{ background: `linear-gradient(135deg, ${selected.accent}2E, #F9731626)` }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -left-2 top-16 z-20 hidden -rotate-3 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-slate-700 shadow-[0_16px_34px_-16px_rgba(10,15,30,0.45)] sm:flex"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Message ready
              </span>
              <span
                className="pointer-events-none absolute -right-2 bottom-24 z-20 hidden rotate-2 items-center gap-1.5 rounded-full bg-[#0A0F1E] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-[0_16px_34px_-16px_rgba(10,15,30,0.6)] sm:flex"
                aria-hidden="true"
              >
                Our team replies
              </span>
              <motion.div
                style={{ rotateY: phoneRotateY, rotateX: phoneRotateX, y: phoneY, transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_36px_80px_-38px_rgba(10,15,30,0.5)]"
              >
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0A0F1E] text-sm font-black tracking-tight" aria-hidden="true">
                  <span className="text-[#4285F4]">V</span>
                  <span className="text-[#F97316]">O</span>
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-extrabold text-slate-900">
                    VOOO LABS
                    <BadgeCheck size={15} className="shrink-0 text-[#4285F4]" aria-label="VOOO LABS" />
                  </p>
                  <p className="truncate text-xs font-medium text-slate-500">
                    Online studio · Serving Maharashtra
                  </p>
                </div>
                <span className="ml-auto hidden rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-emerald-700 sm:inline-flex">
                  Straight to our team
                </span>
              </div>

              <div className="bg-[#F3F7F2] px-4 py-5 sm:px-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={whatsappMessage}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.32, ease: EASING }}
                    className="ml-auto max-w-[92%] rounded-3xl rounded-br-md bg-[#DCF8C6] p-4 shadow-sm sm:max-w-[86%]"
                  >
                    <p className="text-sm leading-relaxed text-slate-800 sm:text-[15px]">{whatsappMessage}</p>
                    <p className="mt-2 flex items-center justify-end gap-1 text-[10px] font-semibold text-slate-500">
                      Ready to send <CheckCheck size={13} className="text-[#4285F4]" />
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-white/85 p-3.5 text-xs leading-relaxed text-slate-600">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  <p>
                    Nothing is sent from this page. WhatsApp opens first, and you press send only
                    when the message looks right.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-6 py-4 text-base font-extrabold text-white shadow-[0_18px_35px_-18px_rgba(22,163,74,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#15803D] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30 active:translate-y-0"
                  aria-label="Send this message on WhatsApp"
                >
                  <MessageCircle size={21} />
                  Send this on WhatsApp
                  <ArrowRight size={18} />
                </a>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={emailUrl}
                    className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-700 transition-colors hover:border-[#4285F4] hover:text-[#4285F4] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4285F4]/20"
                  >
                    <Mail size={17} /> Email instead
                  </a>
                  <a
                    href="/contact"
                    className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-700 transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#7C3AED]/20"
                  >
                    Use contact form <ArrowRight size={16} />
                  </a>
                </div>

                <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                  Email: <a className="font-bold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-[#4285F4]" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                  <span aria-hidden="true"> · </span>
                  First we understand your work, then share a clear price and time.
                </p>
              </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* What happens next — one line that fills as you scroll */}
        <div ref={stepsRef} className="mx-auto mt-10 max-w-5xl sm:mt-12">
          <div className="relative h-1.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
            <motion.div
              className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#4285F4,#7C3AED,#F97316)]"
              style={{ scaleX: stepsFill }}
            />
          </div>
          <ol
            className="mt-4 grid grid-cols-1 gap-3 text-left sm:grid-cols-3 sm:gap-6"
            aria-label="What happens after you message us"
          >
            {[
              ['You send one line', 'Just the problem. No long form.'],
              ['We ask simple questions', 'With our team, on WhatsApp or call.'],
              ['You decide after clarity', 'Clear price and time before work starts.'],
            ].map(([title, detail], index) => {
              const colours = ['#4285F4', '#7C3AED', '#F97316'];
              return (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.18, ease: EASING }}
                  className="flex items-start gap-3"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black text-white shadow-[0_12px_24px_-12px_rgba(10,15,30,0.55)]"
                    style={{ backgroundColor: colours[index] }}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span>
                    <strong className="block text-sm font-extrabold text-slate-900">{title}</strong>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">{detail}</span>
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

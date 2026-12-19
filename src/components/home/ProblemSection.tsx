import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BellRing, Search, MessageCircle, Inbox } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * Home Problem section — user swatachi samasya olakhto ani barobar
 * service page var jato. Pratyek card var lahan code-built visual,
 * hover var arthasahit lahan badal (problem → fix chi zhalk).
 * Fake aakde nahi, demo nav spasht.
 */

function ExcelVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-[0_10px_24px_-14px_rgba(10,15,30,0.25)]">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-[#F8F9FC] px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="ml-1 text-[10px] font-bold text-slate-500">customers-final-v3.xlsx</span>
        </div>
        <div className="space-y-1 px-3 py-2.5 text-[10px] font-semibold text-slate-500">
          <div className="grid grid-cols-[1fr_auto] gap-2"><span>Demo Customer A</span><span className="text-slate-400">Call?</span></div>
          <div className="grid grid-cols-[1fr_auto] gap-2 opacity-70"><span>Demo Customer B</span><span className="text-slate-400">Number missing</span></div>
          <div className="grid grid-cols-[1fr_auto] gap-2 opacity-50"><span>Demo Customer C</span><span className="text-slate-400">Order?</span></div>
        </div>
      </div>
      <div className="absolute -bottom-3 right-3 flex translate-y-1 items-center gap-1.5 rounded-full bg-[#7C3AED] px-2.5 py-1 text-[10px] font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <BellRing className="h-3 w-3" /> Follow-up reminder set
      </div>
    </div>
  );
}

function SearchVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-[0_10px_24px_-14px_rgba(10,15,30,0.25)]">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-[#F8F9FC] px-3 py-2">
          <Search className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-[10px] font-bold text-slate-600">best shop near me</span>
        </div>
        <div className="space-y-1.5 px-3 py-2.5">
          <div className="rounded-md bg-slate-100 px-2 py-1.5 text-[10px] font-semibold text-slate-500">Competitor Business</div>
          <div className="rounded-md bg-slate-50 px-2 py-1.5 text-[10px] font-semibold text-slate-400">Another Business</div>
          <div className="rounded-md border border-dashed border-[#F97316]/60 bg-[#FFF7ED] px-2 py-1.5 text-[10px] font-bold text-[#C2410C] transition-transform duration-300 group-hover:-translate-y-6">
            Your Business · Page 3
          </div>
        </div>
      </div>
    </div>
  );
}

function InboxVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-[0_10px_24px_-14px_rgba(10,15,30,0.25)]">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-[#F8F9FC] px-3 py-1.5">
          <Inbox className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-[10px] font-bold text-slate-500">Website enquiries</span>
        </div>
        <div className="px-3 py-4 text-center">
          <p className="text-[11px] font-bold text-slate-400">No enquiries yet</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Visitors come. Nobody asks.</p>
        </div>
      </div>
      <div className="absolute -bottom-3 right-3 flex translate-y-1 items-center gap-1.5 rounded-full bg-[#4285F4] px-2.5 py-1 text-[10px] font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <MessageCircle className="h-3 w-3" /> New WhatsApp enquiry
      </div>
    </div>
  );
}

const PROBLEMS = [
  {
    question: 'Losing customers in Excel?',
    line: 'Follow-ups get forgotten. Numbers get lost. Orders get missed.',
    fix: 'We build a simple CRM around your work.',
    to: '/services/business-software',
    accent: '#7C3AED',
    soft: '#F5F0FF',
    Visual: ExcelVisual,
  },
  {
    question: 'Not found on Google?',
    line: 'Customers search. Your competitors show up. You do not.',
    fix: 'We help Google and AI search find you.',
    to: '/seo-ai',
    accent: '#F97316',
    soft: '#FFF7ED',
    Visual: SearchVisual,
  },
  {
    question: 'Website, but no enquiries?',
    line: 'People visit, look around, and leave without asking.',
    fix: 'We build websites that bring enquiries.',
    to: '/services/websites',
    accent: '#4285F4',
    soft: '#EFF6FF',
    Visual: InboxVisual,
  },
];

export default function ProblemSection() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="home-problem-heading">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: EASING }}
          className="max-w-2xl"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#5B5BD6]">Sound familiar?</p>
          <h2 id="home-problem-heading" className="mt-3 text-3xl font-extrabold leading-tight text-[#0A0F1E] sm:text-4xl">
            Pick your problem. We build the fix.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Most Maharashtra businesses come to us with one of these three problems. Tap yours to see how we solve it.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROBLEMS.map(({ question, line, fix, to, accent, soft, Visual }, i) => (
            <motion.div
              key={question}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.12, ease: EASING }}
            >
              <Link
                to={to}
                className="group block h-full rounded-3xl border border-slate-200/90 p-5 pb-7 shadow-[0_14px_34px_-18px_rgba(10,15,30,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-18px_rgba(10,15,30,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{ backgroundColor: soft, ['--tw-ring-color' as string]: accent }}
              >
                <span className="block h-1.5 w-10 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
                <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#0A0F1E]">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{line}</p>
                <div className="mt-5">
                  <Visual />
                </div>
                <p className="mt-6 flex items-center gap-1.5 text-sm font-extrabold" style={{ color: accent }}>
                  {fix}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Check, Clock3, HandHeart, KeyRound, MessageCircle, Minus, Search, Video, Wallet } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

const COMPARISON_ROWS = [
  {
    factor: 'Page Speed',
    voooLabs: 'Fast React & pre-rendered static HTML built for instant mobile loading.',
    generic: 'Heavy WordPress themes and plugins that slow down mobile browsers.',
  },
  {
    factor: 'Code & Domain Ownership',
    voooLabs: '100% source code, GitHub repo, and domain transferred to your name.',
    generic: 'Often locked inside agency hosting accounts or proprietary builders.',
  },
  {
    factor: 'SEO & AI Visibility (GEO/AEO)',
    voooLabs: 'Structured JSON-LD schema, llms.txt, and clean headings baked in.',
    generic: 'Basic meta tags added late with weak AI and local search structure.',
  },
  {
    factor: 'Scalability',
    voooLabs: 'Grows cleanly from a marketing site into custom web apps and portals.',
    generic: 'Requires expensive rebuilds once plugin limits or traffic caps are hit.',
  },
  {
    factor: 'Ongoing Lock-in',
    voooLabs: 'Zero recurring platform rent—direct cloud billing in your own account.',
    generic: 'Monthly agency retainers or per-seat SaaS fees just to stay online.',
  },
];

const HOME_FAQS = [
  {
    id: 'faq-price', icon: Wallet, accent: '#4285F4', soft: '#EEF4FF',
    question: 'How will I know the price?',
    answer: 'First we talk and understand your work. Then we give a clear price and time before you decide. Price depends on pages and features — a simple website costs less than custom software. No surprise charges later.',
    short: ['Simple first call', 'Clear price first', 'No surprise charges'],
  },
  {
    id: 'faq-timeline', icon: Clock3, accent: '#5B5BD6', soft: '#F0F0FF',
    question: 'How long will it take?',
    answer: 'A business website usually takes 2 to 3 weeks. A web app or customer portal takes 4 to 6 weeks. Bigger business software takes 6 to 10 weeks, built step by step so you can start using it early.',
    short: ['Website · 2–3 weeks', 'Web app · 4–6 weeks', 'Software · 6–10 weeks'],
  },
  {
    id: 'faq-what-to-give', icon: MessageCircle, accent: '#7C3AED', soft: '#F5F0FF',
    question: 'What do I need to give you?',
    answer: 'Very little. Your logo, shop or product photos, price list and a few words about your business — even on WhatsApp is fine. If something is not ready, we tell you exactly what is needed, one step at a time.',
    short: ['Logo & photos', 'Price list', 'We guide the rest'],
  },
  {
    id: 'faq-ownership', icon: KeyRound, accent: '#F97316', soft: '#FFF4EA',
    question: 'Who owns the code and domain?',
    answer: 'You do — 100%. Domain, source code, hosting and customer data stay in your name. There is no lock-in, so you can leave any time and the keys go with you.',
    short: ['Domain · yours', 'Code · yours', 'Data · yours'],
  },
  {
    id: 'faq-google', icon: Search, accent: '#4285F4', soft: '#EEF4FF',
    question: 'When will I show on Google?',
    answer: 'Honestly, nobody can promise a date or a #1 rank. We set up everything properly — fast pages, sitemap, schema and Search Console — then improve month by month and show you a simple report of what changed.',
    short: ['No fake promises', 'Proper setup first', 'Monthly report'],
  },
  {
    id: 'faq-support', icon: HandHeart, accent: '#5B5BD6', soft: '#F0F0FF',
    question: 'Will I get support after launch?',
    answer: 'Yes. Every launch includes a 30-day bug-fix warranty, so small launch problems are fixed free. After that, we agree a simple support plan together — and you always talk directly to the person who built it.',
    short: ['30-day warranty', 'Direct support', 'No call-centre'],
  },
  {
    id: 'faq-online-meet', icon: Video, accent: '#7C3AED', soft: '#F5F0FF',
    question: 'You are online. How will we meet?',
    answer: 'On call, video call and WhatsApp — that is how we work with businesses across Maharashtra. You see every screen on a preview link before launch, so distance never hides the progress.',
    short: ['Call & WhatsApp', 'Preview link', 'Across Maharashtra'],
  },
] as const;

export default function Slide5_FaqSection() {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(HOME_FAQS[0].id);
  const selected = HOME_FAQS.find((f) => f.id === selectedId) ?? HOME_FAQS[0];
  return (
    <section
      aria-labelledby="homepage-faq"
      className="bg-white border-t border-slate-200/80 py-20 sm:py-24 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* MATCHED STUDIO TOP HAIRLINE GRADIENT */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.85, ease: EASING }}
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 origin-left z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* PART 1: AEO / FEATURED SNIPPET COMPARISON TABLE */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASING }}
          className="mb-20 sm:mb-24"
        >
          <div className="text-left sm:text-center mb-10 sm:mb-12">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
              SIDE-BY-SIDE COMPARISON
            </span>
            <h2
              id="custom-vs-template"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight"
            >
              VOOO LABS Custom Build <br className="hidden sm:inline" />
              <span className="text-blue-600">vs. Generic Templates.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            {/* GENERIC TEMPLATES — muted, flat */}
            <div className="order-2 rounded-3xl border border-dashed border-slate-300 bg-[#F8F9FC] p-5 text-left sm:p-7 md:order-1">
              <h3 className="text-base font-extrabold text-slate-500 sm:text-lg">Generic Templates / Agency Lock-in</h3>
              <p className="mt-1 text-xs font-medium text-slate-400">What usually happens with a template build</p>
              <ul className="mt-5 divide-y divide-slate-200/80">
                {COMPARISON_ROWS.map((row, i) => (
                  <motion.li
                    key={row.factor}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: i * 0.07, ease: EASING }}
                    className="flex items-start gap-2.5 py-3"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-slate-400" aria-hidden="true">
                      <Minus size={12} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-relaxed text-slate-500">
                      <strong className="font-semibold text-slate-600">{row.factor}: </strong>{row.generic}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* VOOO LABS — raised, brand colour */}
            <div className="relative order-1 overflow-hidden rounded-3xl bg-[#0A0F1E] p-5 text-left shadow-[0_28px_60px_-28px_rgba(10,15,30,0.65)] sm:p-7 md:order-2">
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#7C3AED]/30 blur-3xl" aria-hidden="true" />
              <h3 className="relative text-base font-extrabold text-white sm:text-lg">VOOO LABS Custom Build</h3>
              <p className="relative mt-1 text-xs font-medium text-slate-400">Zero templates · Zero lock-in · 100% yours</p>
              <ul className="relative mt-5 divide-y divide-white/10">
                {COMPARISON_ROWS.map((row, i) => (
                  <motion.li
                    key={row.factor}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: i * 0.07, ease: EASING }}
                    className="flex items-start gap-2.5 py-3"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400" aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-relaxed text-slate-200">
                      <strong className="font-semibold text-white">{row.factor}: </strong>{row.voooLabs}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* PART 2: ASK LIKE A CUSTOMER — chat questions, answer card */}
        <div className="text-left sm:text-center mb-10 sm:mb-12">
          <span className="font-mono text-xs font-bold text-[#7C3AED] uppercase tracking-widest block mb-2.5">
            REAL QUESTIONS, STRAIGHT ANSWERS
          </span>
          <h2 id="homepage-faq" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Ask like a customer. <span className="text-[#7C3AED]">Get a straight answer.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl sm:mx-auto">
            Tap the question sitting in your head. No technical words, no fake promises.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* LEFT: customer chat bubbles */}
          <div className="lg:col-span-5" role="tablist" aria-label="Common questions">
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              <MessageCircle size={14} /> You ask
            </p>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {HOME_FAQS.map((faq) => {
                const active = faq.id === selected.id;
                return (
                  <button
                    key={faq.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(faq.id)}
                    className={`rounded-2xl rounded-bl-md border px-4 py-3 text-left text-sm font-bold transition-all sm:text-[15px] ${
                      active
                        ? 'text-white shadow-[0_16px_35px_-18px_rgba(10,15,30,0.55)]'
                        : 'border-slate-200 bg-[#F8F9FC] text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                    style={active ? { backgroundColor: faq.accent, borderColor: faq.accent } : undefined}
                  >
                    {faq.question}
                  </button>
                );
              })}
            </div>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] hover:text-[#5B5BD6] transition-colors">
              <span>Your question is different? Ask us</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* RIGHT: answer card */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              <BadgeCheck size={14} /> VOOO LABS answers
            </p>
            <AnimatePresence mode="wait">
              <motion.article
                key={selected.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASING }}
                className="relative overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-[0_24px_55px_-32px_rgba(10,15,30,0.38)] sm:p-8"
              >
                <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full blur-3xl" style={{ backgroundColor: `${selected.accent}26` }} aria-hidden="true" />
                <div className="relative flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: selected.soft, color: selected.accent }}>
                    <selected.icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">{selected.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{selected.answer}</p>
                  </div>
                </div>
                <div className="relative mt-6 border-t border-dashed border-slate-200 pt-5">
                  <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">In short</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.short.map((chip, i) => (
                      <motion.span
                        key={chip}
                        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: reduceMotion ? 0 : 0.12 + i * 0.12, duration: 0.3, ease: EASING }}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold"
                        style={{ backgroundColor: selected.soft, color: selected.accent }}
                      >
                        <Check size={12} strokeWidth={3} /> {chip}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

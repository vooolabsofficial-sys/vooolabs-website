import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bot, MapPin, Search, TrendingUp } from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

const STAGES = [
  { id: 'search', label: 'Google Search', caption: 'Your business climbs from buried to the top result buyers actually click.' },
  { id: 'maps', label: 'Google Maps', caption: 'A verified profile puts you on the map when nearby buyers search.' },
  { id: 'ai', label: 'AI Answer', caption: 'Structured data helps ChatGPT and AI Overviews cite your business by name.' },
] as const;

const COMPETITORS = ['Competitor listing', 'Directory page', 'Old blog post'];

/**
 * Meaningful motion: the same "Your Business" card physically rises through
 * the results as the stage advances, then Maps and AI cards appear — the
 * service outcome shown, not decoration. Demo-labelled throughout.
 */
export default function SeoVisibilityVisualizer() {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setStage((s) => (s + 1) % STAGES.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  const results = stage === 0
    ? [...COMPETITORS.map((name) => ({ name, you: false })), { name: 'Your Business', you: true }]
    : [{ name: 'Your Business', you: true }, ...COMPETITORS.map((name) => ({ name, you: false }))];

  return (
    <section
      aria-labelledby="seo-visualizer-heading"
      className="border-b border-slate-200/80 bg-[#F8F9FC] px-6 py-14 sm:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="text-left lg:col-span-5">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#4285F4]">See it happen</span>
          <h2 id="seo-visualizer-heading" className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            From buried to <span className="text-[#F97316]">found first.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base" aria-live="polite">
            {STAGES[stage].caption}
          </p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Visibility stages">
            {STAGES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={stage === i}
                onClick={() => setStage(i)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${stage === i ? 'bg-[#0A0F1E] text-white' : 'border border-slate-300 bg-white text-slate-600 hover:text-slate-950'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-slate-400">Demo preview · Illustrative ranking</p>
        </div>

        <div className="relative lg:col-span-7">
          <div className="my-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_24px_55px_-30px_rgba(10,15,30,0.35)] sm:p-6" aria-hidden="true">
            <div className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-[#F8F9FC] px-4 py-2.5 text-sm text-slate-600">
              <Search size={16} className="shrink-0 text-[#4285F4]" />
              <span className="truncate">best supplier near me</span>
              <span className="ml-auto hidden shrink-0 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:block">Google</span>
            </div>

            <div className="mt-4 space-y-2.5">
              {results.map((result, i) => (
                <motion.div
                  key={result.name}
                  layout={!reduceMotion}
                  transition={{ duration: 0.65, ease: EASING }}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${result.you ? (stage === 0 ? 'border-dashed border-slate-300 bg-white opacity-60' : 'border-[#F97316]/50 bg-[#F97316]/[0.06] shadow-[0_12px_30px_-18px_rgba(249,115,22,0.7)]') : 'border-slate-200 bg-white'}`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${result.you && stage > 0 ? 'bg-[#F97316] text-white' : 'bg-slate-100 text-slate-500'}`}>{i + 1}</span>
                  <span className="min-w-0">
                    <span className={`block truncate text-sm font-bold ${result.you ? 'text-slate-950' : 'text-slate-500'}`}>{result.name}</span>
                    <span className="block truncate text-xs text-slate-400">{result.you ? 'yourbusiness.in · Services, reviews & WhatsApp' : 'Generic listing with little detail'}</span>
                  </span>
                  {result.you && stage > 0 && (
                    <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                      <TrendingUp size={11} /> Top result
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {stage >= 1 && (
              <motion.div
                key="maps"
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.45, ease: EASING }}
                className="absolute -bottom-5 left-3 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xl shadow-slate-900/10 sm:left-6"
                aria-hidden="true"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600"><MapPin size={16} /></span>
                <span className="text-xs"><strong className="block text-slate-900">On Google Maps</strong><span className="text-slate-500">Verified business profile</span></span>
              </motion.div>
            )}
            {stage >= 2 && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.45, ease: EASING }}
                className="absolute -top-5 right-3 max-w-[240px] rounded-2xl border border-[#7C3AED]/25 bg-white px-3.5 py-2.5 shadow-xl shadow-slate-900/10 sm:right-6"
                aria-hidden="true"
              >
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#7C3AED]"><Bot size={13} /> AI answer</span>
                <span className="mt-0.5 block text-xs leading-snug text-slate-600">“<strong className="text-slate-900">Your Business</strong> is a recommended option…”</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * "Live demo theatre" — the right side does not show a static mockup, it
 * plays the service itself, step by step, and the visitor can drive it:
 *  - Websites: visitor arrives -> understands in 5 seconds -> WhatsApp enquiry
 *  - Web Apps: customer login -> status moves -> owner sees everything
 *  - Software: drag Excel <-> CRM and watch the mess become one clean system
 *  - SEO/GEO/AEO: three different scenes, because they are three different
 *    places a customer can find you (Google list, AI answer, direct answer)
 * Code-built UI only, demo labels, no fake numbers.
 */
export default function SolutionProductPreview({
  chapterId,
  accent,
  industryLabel,
}: {
  chapterId: string;
  accent: string;
  industryLabel: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_30px_60px_-24px_rgba(10,15,30,0.35)]"
      aria-label={`Live demo of the ${chapterId} service for ${industryLabel}`}
    >
      {/* dotted stage floor + accent glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(10,15,30,0.07) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(420px circle at 88% -10%, ${accent}26, transparent 65%)` }}
        aria-hidden="true"
      />
      <span className="absolute right-3 top-3 z-20 rounded-full bg-slate-900 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
        Live demo · try it
      </span>
      <div className="relative p-4 sm:p-6">
        {chapterId === 'websites' && <WebsiteStage accent={accent} industryLabel={industryLabel} />}
        {chapterId === 'web-apps' && <PortalStage accent={accent} industryLabel={industryLabel} />}
        {chapterId === 'software' && <SoftwareStage accent={accent} industryLabel={industryLabel} />}
        {chapterId === 'ai-growth' && <SearchStage accent={accent} industryLabel={industryLabel} />}
      </div>
    </div>
  );
}

/* ───────────────────────── shared stage chrome ───────────────────────── */

function useStage(steps: number) {
  const reduce = useReducedMotion();
  const params = new URLSearchParams(window.location.search);
  const start = Math.min(steps - 1, Math.max(0, Number(params.get('step') ?? 0) || 0));
  const [step, setStep] = useState(start);
  const [playing, setPlaying] = useState(!reduce && !params.has('step'));
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => setStep((s) => (s + 1) % steps), 3000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [playing, steps]);

  const go = (s: number) => {
    setPlaying(false);
    setStep(((s % steps) + steps) % steps);
  };
  return { step, go, playing, setPlaying, reduce: !!reduce };
}

function StageChrome({
  accent,
  step,
  steps,
  captions,
  go,
  playing,
  setPlaying,
}: {
  accent: string;
  step: number;
  steps: number;
  captions: string[];
  go: (s: number) => void;
  playing: boolean;
  setPlaying: (p: boolean) => void;
}) {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause demo' : 'Play demo'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
          style={{ backgroundColor: accent }}
        >
          {playing ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
        </button>
        <div className="flex flex-1 items-center gap-1.5" role="tablist" aria-label="Demo steps">
          {captions.map((c, i) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={i === step}
              aria-label={`Step ${i + 1}: ${c}`}
              onClick={() => go(i)}
              className="group flex h-9 flex-1 items-center"
            >
              <span
                className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
              >
                <motion.span
                  className="block h-full rounded-full"
                  style={{ backgroundColor: accent }}
                  animate={{ width: i < step ? '100%' : i === step ? '100%' : '0%' }}
                  transition={{ duration: i === step && playing ? 3 : 0.35, ease: 'linear' }}
                  key={`${i}-${step}-${playing}`}
                />
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(step + 1)}
          className="flex h-9 shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:text-slate-950"
        >
          Next <ArrowRight size={13} />
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: EASING }}
          className="mt-2 text-sm font-semibold text-slate-800"
        >
          <span className="font-mono text-xs font-bold" style={{ color: accent }}>
            STEP {step + 1}/{steps}
          </span>{' '}
          {captions[step]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function Scene({ k, children }: { k: number | string; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={k}
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.99 }}
        transition={{ duration: 0.45, ease: EASING }}
        className="min-h-[300px] sm:min-h-[320px]"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
      </span>
      <span className="rounded-full border border-slate-200 bg-[#F8F9FC] px-3 py-1 font-mono text-[10px] text-slate-500">
        {url}
      </span>
    </div>
  );
}

/* ───────────────────────── 01 · Websites ───────────────────────── */

function WebsiteStage({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  const captions = [
    'A visitor opens your website on their phone.',
    'In 5 seconds they understand what you do — and trust you.',
    'One tap, and the enquiry reaches your WhatsApp.',
  ];
  const { step, go, playing, setPlaying } = useStage(captions.length);
  return (
    <div>
      <Scene k={step}>
        <div className="grid items-center gap-5 sm:grid-cols-[240px_1fr]">
          {/* phone */}
          <div className="mx-auto w-[220px] rounded-[28px] border-[6px] border-slate-900 bg-white shadow-[0_24px_44px_-18px_rgba(10,15,30,0.45)]">
            <div className="px-4 pb-5 pt-3">
              <p className="text-center font-mono text-[9px] text-slate-400">yourbusiness.in</p>
              {step === 0 && (
                <div className="mt-4 space-y-2.5" aria-hidden="true">
                  <motion.div initial={{ width: '30%' }} animate={{ width: '100%' }} transition={{ duration: 1.1, ease: EASING }} className="h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                  <p className="pt-2 text-center text-xs font-semibold text-slate-500">Opening… fast, even on 4G</p>
                  <div className="h-16 rounded-xl bg-slate-100" />
                  <div className="h-3 w-3/4 rounded bg-slate-100" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                </div>
              )}
              {step >= 1 && (
                <div className="mt-3">
                  <p className="text-[15px] font-extrabold leading-snug text-slate-900">
                    {industryLabel}, done properly.
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                    Clear services. Real work. Prices and process — no confusion.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {['Services', 'Our work', 'Reviews'].map((t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.15, duration: 0.4, ease: EASING }}
                        className="rounded-full px-2.5 py-1 text-[10px] font-bold"
                        style={{ backgroundColor: `${accent}18`, color: accent }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => go(2)}
                    animate={step === 1 ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                    transition={{ repeat: step === 1 ? Infinity : 0, duration: 1.6 }}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-500 py-2.5 text-xs font-bold text-white"
                  >
                    <MessageCircle size={13} /> Enquire on WhatsApp
                  </motion.button>
                  {step === 1 && <p className="mt-2 text-center text-[10px] font-semibold text-slate-400">Tap it — see what happens</p>}
                </div>
              )}
            </div>
          </div>
          {/* side story */}
          <div>
            {step === 0 && (
              <p className="text-sm leading-relaxed text-slate-600">
                Most customers first see you on a phone. If the site is slow or confusing, they leave and call
                your competitor. <span className="font-bold text-slate-900">Ours opens fast and gets to the point.</span>
              </p>
            )}
            {step === 1 && (
              <ul className="space-y-2.5 text-sm text-slate-700">
                {['What you do — clear in one line', 'Why trust you — work, reviews, process', 'How to reach you — one tap, always visible'].map((t, i) => (
                  <motion.li key={t} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.18, duration: 0.4, ease: EASING }} className="flex gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: accent }} /> {t}
                  </motion.li>
                ))}
              </ul>
            )}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, y: 14, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.5, ease: EASING }} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_36px_-16px_rgba(10,15,30,0.35)]">
                <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white"><MessageCircle size={15} /></span>
                  New enquiry on your WhatsApp
                </p>
                <p className="mt-2.5 rounded-xl bg-[#F8F9FC] px-3 py-2 text-xs leading-relaxed text-slate-600">
                  “Hello, I saw your website. I want details and pricing. Please call me.”
                </p>
                <p className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={14} /> No form-filling. No waiting. Straight to you.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </Scene>
      <StageChrome accent={accent} step={step} steps={captions.length} captions={captions} go={go} playing={playing} setPlaying={setPlaying} />
    </div>
  );
}

/* ───────────────────────── 02 · Web Apps & Portals ───────────────────────── */

function PortalStage({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  const captions = [
    'Your customer logs in with their mobile number.',
    'They see live status themselves — no “what is my status?” calls.',
    'You see every customer and every order in one place.',
  ];
  const { step, go, playing, setPlaying } = useStage(captions.length);
  const stages = ['Booked', 'In progress', 'Ready', 'Done'];
  return (
    <div>
      <Scene k={step}>
        <BrowserBar url="portal.yourbusiness.in" />
        {step === 0 && (
          <div className="mx-auto max-w-sm rounded-2xl border border-slate-200 bg-[#F8F9FC] p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Lock size={15} style={{ color: accent }} /> {industryLabel} — customer login
            </p>
            <div className="mt-4 space-y-2.5" aria-hidden="true">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-xs text-slate-600">98••• •••21</motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-xs text-slate-600">OTP · · · ·</motion.div>
            </div>
            <button type="button" onClick={() => go(1)} className="mt-4 w-full rounded-lg py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]" style={{ backgroundColor: accent }}>
              Open my portal →
            </button>
            <p className="mt-2.5 text-center text-[11px] text-slate-500">Each customer sees only their own work. Your team sees all.</p>
          </div>
        )}
        {step === 1 && (
          <div className="rounded-2xl border border-slate-200 bg-[#F8F9FC] p-5">
            <p className="text-sm font-bold text-slate-900">Demo Customer A — order status</p>
            <div className="mt-5 flex items-center" aria-hidden="true">
              {stages.map((s, i) => (
                <div key={s} className="flex flex-1 items-center last:flex-none">
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.25 + i * 0.45, duration: 0.4, ease: EASING }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: i < 3 ? accent : '#CBD5E1' }}
                  >
                    <CheckCircle2 size={16} />
                  </motion.span>
                  {i < stages.length - 1 && (
                    <span className="mx-1.5 h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <motion.span className="block h-full rounded-full" style={{ backgroundColor: accent }} initial={{ width: '0%' }} animate={{ width: i < 2 ? '100%' : '45%' }} transition={{ delay: 0.5 + i * 0.45, duration: 0.5 }} />
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-semibold text-slate-500">
              {stages.map((s) => <span key={s}>{s}</span>)}
            </div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.45, ease: EASING }} className="mt-5 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700">
              <Bell size={14} style={{ color: accent }} /> WhatsApp alert sent automatically: “Your order is ready.”
            </motion.p>
          </div>
        )}
        {step === 2 && (
          <div>
            <p className="mb-3 text-sm font-bold text-slate-900">Owner view — everything, live</p>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                { t: 'Demo Customer A', s: 'Ready', c: accent },
                { t: 'Demo Customer B', s: 'In progress', c: '#F97316' },
                { t: 'Demo Customer C', s: 'Booked', c: '#4285F4' },
              ].map((r, i) => (
                <motion.div key={r.t} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.18, duration: 0.45, ease: EASING }} className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_12px_26px_-14px_rgba(10,15,30,0.3)]">
                  <p className="text-xs font-bold text-slate-900">{r.t}</p>
                  <span className="mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: r.c }}>{r.s}</span>
                  <p className="mt-2 text-[11px] text-slate-500">Bill, documents & history attached</p>
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Bookings, status, bills, documents — <span className="font-bold text-slate-900">customers help themselves, your team stops answering the same calls.</span>
            </p>
          </div>
        )}
      </Scene>
      <StageChrome accent={accent} step={step} steps={captions.length} captions={captions} go={go} playing={playing} setPlaying={setPlaying} />
    </div>
  );
}

/* ───────────────────────── 03 · Business Software ───────────────────────── */

function SoftwareStage({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  const reduce = useReducedMotion();
  const params = new URLSearchParams(window.location.search);
  const [value, setValue] = useState(params.has('step') ? 88 : 12);
  useEffect(() => {
    if (reduce || params.has('step')) return;
    const t = window.setTimeout(() => setValue(88), 900);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const crm = value > 55;
  return (
    <div>
      <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 sm:min-h-[320px]">
        {/* Excel side */}
        <div className="absolute inset-0 bg-[#F8F9FC] p-4 sm:p-5">
          <p className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <FileSpreadsheet size={16} className="text-emerald-600" /> customers-final-v3.xlsx
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-600">the mess today</span>
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white text-[11px]">
            {[
              ['Demo Customer A', 'Call?', '—'],
              ['Demo Customer B', 'Number missing', 'Order?'],
              ['Demo Customer C', 'Follow-up?', 'Bill pending'],
              ['Demo Customer D', 'Stock mismatch', '—'],
            ].map((r, i) => (
              <div key={i} className={`grid grid-cols-3 gap-2 px-3 py-2.5 ${i % 2 ? 'bg-slate-50' : ''} ${i === 1 ? 'rotate-[-0.4deg]' : ''}`}>
                <span className="font-semibold text-slate-700">{r[0]}</span>
                <span className="font-semibold text-red-500">{r[1]}</span>
                <span className="text-slate-400">{r[2]}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-500">Forgotten follow-ups. Wrong stock. Late GST bills.</p>
        </div>
        {/* CRM side, revealed by the slider */}
        <div
          className="absolute inset-0 bg-white p-4 transition-[clip-path] duration-700 ease-out sm:p-5"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)`, background: `linear-gradient(135deg, #fff 55%, ${accent}14)` }}
        >
          <p className="text-sm font-bold text-slate-900">
            {industryLabel} software <span className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: accent }}>one clean system</span>
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {[
              { t: 'Customers', d: 'Every enquiry saved, reminder set', c: '#4285F4' },
              { t: 'Orders & stock', d: 'Live stock, no mismatch', c: '#F97316' },
              { t: 'GST billing', d: 'Correct invoice in one click', c: '#10B981' },
            ].map((c) => (
              <div key={c.t} className="rounded-xl border border-slate-200 bg-white p-3 shadow-[0_10px_22px_-12px_rgba(10,15,30,0.3)]">
                <span className="block h-1.5 w-8 rounded-full" style={{ backgroundColor: c.c }} />
                <p className="mt-2 text-xs font-extrabold text-slate-900">{c.t}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-bold" style={{ color: accent }}>
            <Bell size={13} /> Reminder today: call Demo Customer A · Invoice ready
          </p>
        </div>
        {/* divider */}
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-slate-900/70 transition-[left] duration-700 ease-out" style={{ left: `${value}%` }} aria-hidden="true">
          <span className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900 text-[10px] font-extrabold text-white shadow-lg">⇔</span>
        </div>
      </div>
      <label className="mt-4 block">
        <span className="flex justify-between text-xs font-extrabold">
          <span className={crm ? 'text-slate-400' : 'text-slate-900'}>Excel chaos</span>
          <span style={{ color: crm ? accent : '#94A3B8' }}>Your software →</span>
        </span>
        <input
          type="range"
          min={4}
          max={96}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Drag to compare Excel with your software"
          className="mt-2 w-full accent-[#7C3AED]"
        />
      </label>
      <p className="mt-1 text-sm font-semibold text-slate-800">
        {crm
          ? 'Customers, orders, stock and GST billing — one place, made for how you work.'
          : 'Drag the slider. This is what changes when Excel becomes your own software.'}
      </p>
    </div>
  );
}

/* ───────────────────────── 04 · SEO / GEO / AEO ───────────────────────── */

type SearchMode = 'seo' | 'geo' | 'aeo';

function SearchStage({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  const params = new URLSearchParams(window.location.search);
  const start = (['seo', 'geo', 'aeo'].includes(params.get('seo') ?? '') ? params.get('seo') : 'seo') as SearchMode;
  const [mode, setMode] = useState<SearchMode>(start);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce && !params.has('seo'));
  const modes: { id: SearchMode; label: string; where: string; caption: string }[] = [
    { id: 'seo', label: 'SEO', where: 'Google search list', caption: 'SEO — when people search on Google, your business comes up first.' },
    { id: 'geo', label: 'GEO', where: 'AI recommends you', caption: 'GEO — when people ask ChatGPT or Gemini, the AI names your business.' },
    { id: 'aeo', label: 'AEO', where: 'Direct answer box', caption: 'AEO — when people ask a question, your business is the direct answer.' },
  ];
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setMode((m) => modes[(modes.findIndex((x) => x.id === m) + 1) % modes.length].id);
    }, 3400);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);
  const active = modes.find((m) => m.id === mode)!;
  const idx = modes.findIndex((m) => m.id === mode);

  return (
    <div>
      <div className="mb-4 grid grid-cols-3 gap-2" role="tablist" aria-label="SEO, GEO and AEO examples">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            onClick={() => { setPlaying(false); setMode(m.id); }}
            className={`rounded-2xl border px-3 py-2.5 text-left transition-all ${mode === m.id ? 'border-transparent text-white shadow-lg' : 'border-slate-200 bg-white text-slate-600 hover:text-slate-950'}`}
            style={mode === m.id ? { backgroundColor: accent } : undefined}
          >
            <span className="block text-sm font-extrabold tracking-wide">{m.label}</span>
            <span className={`block text-[10px] font-semibold ${mode === m.id ? 'text-white/85' : 'text-slate-400'}`}>{m.where}</span>
          </button>
        ))}
      </div>

      <Scene k={mode}>
        {mode === 'seo' && (
          <div>
            <div className="mb-3 flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FC] px-4 py-2.5">
              <Search size={15} className="shrink-0 text-slate-400" />
              <span className="truncate text-sm font-medium text-slate-700">best {industryLabel.toLowerCase()} near me</span>
            </div>
            <div className="space-y-2.5">
              <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35, ease: EASING }} className="rounded-2xl border-2 bg-white p-4 shadow-[0_18px_36px_-16px_rgba(10,15,30,0.35)]" style={{ borderColor: accent }}>
                <p className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  yourbusiness.in
                  <span className="rounded-full bg-orange-50 px-2 py-0.5 font-sans text-[10px] font-bold text-orange-700">↑ #1 result</span>
                </p>
                <p className="mt-0.5 text-base font-bold" style={{ color: accent }}>Your Business — {industryLabel}</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Star size={11} className="fill-amber-400 text-amber-400" /> Reviews · <MapPin size={11} /> Maharashtra · Call & WhatsApp buttons
                </p>
              </motion.div>
              {['Competitor one', 'Competitor two'].map((c, i) => (
                <motion.div key={c} initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ delay: 0.15 + i * 0.15 }} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <p className="text-sm font-semibold text-slate-500">{c}</p>
                  <p className="text-[11px] text-slate-400">Below you — customers rarely scroll this far.</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {mode === 'geo' && (
          <div className="mx-auto max-w-md">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASING }} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-slate-900 px-4 py-3 text-sm font-medium text-white">
              Which {industryLabel.toLowerCase()} company should I choose in Maharashtra?
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.55, ease: EASING }} className="mt-3 rounded-2xl rounded-bl-md border border-slate-200 bg-white p-4 shadow-[0_18px_36px_-16px_rgba(10,15,30,0.3)]">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
                <Sparkles size={13} /> AI answer
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                “<span className="font-extrabold text-slate-950">Your Business</span> is a trusted option — clear
                services, good reviews, and they serve across Maharashtra.”
              </p>
              <p className="mt-2.5 font-mono text-[10px] text-slate-400">Source: yourbusiness.in · read and recommended by AI</p>
            </motion.div>
            <p className="mt-3 text-center text-xs font-semibold text-slate-500">
              People now ask AI first. We make sure AI knows and trusts your business.
            </p>
          </div>
        )}

        {mode === 'aeo' && (
          <div>
            <div className="mb-3 flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FC] px-4 py-2.5">
              <Search size={15} className="shrink-0 text-slate-400" />
              <span className="truncate text-sm font-medium text-slate-700">how much does a business website cost in Maharashtra?</span>
            </div>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.3, ease: EASING }} className="rounded-2xl border-2 bg-white p-4 shadow-[0_18px_36px_-16px_rgba(10,15,30,0.35)]" style={{ borderColor: accent }}>
              <p className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>Direct answer · from your website</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                A custom business website typically launches in <span className="font-extrabold text-slate-950">2–3 weeks</span>.
                With <span className="font-extrabold text-slate-950">Your Business</span>, you own 100% of the code —
                no templates, no lock-in.
              </p>
              <p className="mt-2.5 font-mono text-[10px] text-slate-400">yourbusiness.in — answer shown before all other results</p>
            </motion.div>
            <div className="mt-3 space-y-2">
              {['How long does a CRM take to build?', 'Do I own my website code?'].map((q, i) => (
                <motion.p key={q} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.2, duration: 0.4, ease: EASING }} className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600">
                  {q} <span className="float-right" style={{ color: accent }}>Answered by you ↓</span>
                </motion.p>
              ))}
            </div>
          </div>
        )}
      </Scene>

      <StageChrome
        accent={accent}
        step={idx}
        steps={modes.length}
        captions={modes.map((m) => m.caption)}
        go={(s) => { setPlaying(false); setMode(modes[((s % 3) + 3) % 3].id); }}
        playing={playing}
        setPlaying={setPlaying}
      />
      <p className="sr-only">{active.caption}</p>
    </div>
  );
}

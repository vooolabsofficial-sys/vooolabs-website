import { motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  Lock,
  MessageCircle,
  Search,
  Sparkles,
} from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * Product UI preview per solution tab — the tab change shows proof, not
 * just new words. Each preview is the actual thing being sold, built in
 * code (no AI image, no fake numbers, generic demo labels only).
 * The selected industry changes the demo label inside the UI.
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
    <motion.div
      key={chapterId}
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: EASING }}
      className="relative mb-8 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_24px_50px_-20px_rgba(10,15,30,0.30)]"
      role="img"
      aria-label={`Demo preview of the ${chapterId} product interface for ${industryLabel}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(360px circle at 85% 0%, ${accent}1F, transparent 65%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative p-4 sm:p-5">
        {chapterId === 'websites' && <WebsitePreview accent={accent} industryLabel={industryLabel} />}
        {chapterId === 'web-apps' && <PortalPreview accent={accent} industryLabel={industryLabel} />}
        {chapterId === 'software' && <PipelinePreview accent={accent} industryLabel={industryLabel} />}
        {chapterId === 'ai-growth' && <SearchPreview accent={accent} industryLabel={industryLabel} />}
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-slate-900 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
        Demo preview
      </span>
    </motion.div>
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

function WebsitePreview({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  return (
    <div>
      <BrowserBar url="yourbusiness.in" />
      <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr] sm:items-center">
        <div>
          <p className="text-base font-extrabold leading-snug text-slate-900 sm:text-lg">
            {industryLabel}, explained in seconds.
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Clear services, real credibility, one tap to enquire — fast on every phone.
          </p>
          <span
            className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-white"
            style={{ backgroundColor: accent }}
          >
            <MessageCircle size={13} /> Enquire on WhatsApp
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: EASING }}
          className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_16px_36px_-14px_rgba(10,15,30,0.30)]"
        >
          <p className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white">
              <MessageCircle size={13} />
            </span>
            New enquiry received
          </p>
          <p className="mt-2 rounded-xl bg-[#F8F9FC] px-3 py-2 text-[11px] leading-relaxed text-slate-600">
            “Hello, I want details and pricing. Please call me.”
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 size={13} /> Saved in your CRM — follow-up reminder set
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function PortalPreview({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  const steps = ['Booked', 'In progress', 'Ready', 'Done'];
  return (
    <div>
      <BrowserBar url="portal.yourbusiness.in" />
      <div className="grid gap-4 sm:grid-cols-[1fr_1.3fr] sm:items-center">
        <div className="rounded-2xl border border-slate-200 bg-[#F8F9FC] p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Lock size={14} style={{ color: accent }} /> Customer login
          </p>
          <div className="mt-3 space-y-2" aria-hidden="true">
            <div className="h-8 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[10px] text-slate-400">
              mobile number
            </div>
            <div className="h-8 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[10px] text-slate-400">
              ••••••••
            </div>
          </div>
          <span
            className="mt-3 block rounded-lg py-2 text-center text-xs font-bold text-white"
            style={{ backgroundColor: accent }}
          >
            Open my portal
          </span>
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">
            {industryLabel} — live status, no phone calls
          </p>
          <div className="mt-3 flex items-center" aria-hidden="true">
            {steps.map((step, i) => (
              <div key={step} className="flex flex-1 items-center last:flex-none">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.22, ease: EASING }}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: i < 3 ? accent : '#CBD5E1' }}
                >
                  <CheckCircle2 size={13} />
                </motion.span>
                {i < steps.length - 1 && (
                  <span
                    className="mx-1 h-0.5 flex-1 rounded-full"
                    style={{ backgroundColor: i < 2 ? accent : '#E2E8F0' }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-slate-500">
            {steps.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <Bell size={13} style={{ color: accent }} />
            WhatsApp alert fires automatically when status changes — fewer calls for your team.
          </p>
        </div>
      </div>
    </div>
  );
}

function PipelinePreview({ industryLabel }: { accent: string; industryLabel: string }) {
  const columns = [
    { title: 'Enquiry', color: '#4285F4', cards: ['Demo enquiry A', 'Demo enquiry B'] },
    { title: 'Follow-up', color: '#F97316', cards: ['Quotation sent', 'Reminder today'] },
    { title: 'Order + GST', color: '#10B981', cards: ['Order confirmed', 'Invoice ready'] },
  ];
  return (
    <div>
      <p className="mb-3 text-sm font-bold text-slate-900">
        {industryLabel} pipeline — clearer than Excel
      </p>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {columns.map((col, ci) => (
          <div key={col.title} className="rounded-2xl bg-[#F8F9FC] p-2.5 sm:p-3">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-600 sm:text-[11px]">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: col.color }} />
              {col.title}
            </p>
            <div className="space-y-2">
              {col.cards.map((card, i) => (
                <motion.div
                  key={card}
                  initial={{ opacity: 0, x: ci === 0 ? 0 : -10, y: ci === 0 ? 8 : 0 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 + ci * 0.3 + i * 0.12, ease: EASING }}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[10px] font-semibold leading-tight text-slate-700 shadow-[0_6px_14px_-8px_rgba(10,15,30,0.25)] sm:text-[11px]"
                >
                  {card}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] font-semibold text-slate-600">
        Enquiry → follow-up → order → GST invoice. No customer is ever forgotten.
      </p>
    </div>
  );
}

function SearchPreview({ accent, industryLabel }: { accent: string; industryLabel: string }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FC] px-4 py-2.5">
        <Search size={15} className="shrink-0 text-slate-400" />
        <span className="truncate text-xs font-medium text-slate-700 sm:text-sm">
          best {industryLabel.toLowerCase()} near me
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASING }}
          className="rounded-2xl border-2 bg-white p-3.5 shadow-[0_16px_36px_-14px_rgba(10,15,30,0.30)]"
          style={{ borderColor: accent }}
        >
          <p className="font-mono text-[10px] text-slate-400">yourbusiness.in</p>
          <p className="mt-0.5 text-sm font-bold" style={{ color: accent }}>
            Your Business — {industryLabel}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Services, reviews and contact — structured so Google and AI can read and recommend you.
          </p>
          <span className="mt-2 inline-block rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-orange-700">
            ↑ Rising in search
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55, ease: EASING }}
          className="rounded-2xl bg-[#0A0F1E] p-3.5 text-white"
        >
          <p className="flex items-center gap-1.5 text-[11px] font-bold">
            <Sparkles size={13} className="text-[#F97316]" /> AI answer
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
            “For {industryLabel.toLowerCase()}, <span className="font-bold text-white">Your Business</span> is a
            trusted option in Maharashtra…”
          </p>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-slate-500">
            GEO · AEO visibility
          </p>
        </motion.div>
      </div>
    </div>
  );
}

import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, Check, CheckCheck, Globe, LineChart, Mail, MessageCircle,
  Phone, Search, Send, Sparkles, UserRound,
} from 'lucide-react';
import { COMPANY } from '../../content/company';

const PROBLEMS = [
  { id: 'website', label: 'I need a website', icon: Globe, color: '#4285F4', line: 'I need a website for my business.' },
  { id: 'excel', label: 'Excel is a mess', icon: LineChart, color: '#7C3AED', line: 'Our customers and orders are in Excel and we keep missing follow-ups. I need a proper system.' },
  { id: 'google', label: 'Not found on Google', icon: Search, color: '#F97316', line: 'Customers cannot find my business on Google. I need help to be found.' },
  { id: 'portal', label: 'Customers keep calling', icon: UserRound, color: '#5B5BD6', line: 'Customers keep calling to ask status. I want one link they can open — no app download.' },
] as const;

type Problem = (typeof PROBLEMS)[number];
const EASE = [0.22, 1, 0.36, 1] as const;

const formatPhone = (digits: string) =>
  digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;

export default function ContactFlow({ problemId, onProblemChange }: { problemId: Problem['id']; onProblemChange: (id: Problem['id']) => void }) {
  const reduce = useReducedMotion();
  const problem = PROBLEMS.find((p) => p.id === problemId) ?? PROBLEMS[0];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [note, setNote] = useState('');
  const [opened, setOpened] = useState(false);
  const [saved, setSaved] = useState<'idle'|'saving'|'saved'|'whatsapp'>('idle');
  const [only, setOnly] = useState<'idle'|'saving'|'saved'|'failed'>('idle');
  const [trap, setTrap] = useState('');
  const [touched, setTouched] = useState(false);
  const idempotencyKey = useRef(crypto.randomUUID().replace(/-/g, ''));

  const phoneDigits = phone.replace(/\D/g, '').slice(-10);
  const phoneOk = phoneDigits.length === 10;
  const nameOk = name.trim().length >= 2;
  const detailsDone = nameOk && phoneOk;
  const ready = detailsDone;

  const message = useMemo(() => {
    const lines = [
      `Hello VOOO LABS, I am ${name.trim() || '…'}.`,
      problem.line,
    ];
    if (business.trim()) lines.push(`Business: ${business.trim()}`);
    if (note.trim()) lines.push(note.trim());
    if (phoneOk) lines.push(`My number: +91 ${formatPhone(phoneDigits)}`);
    lines.push('Please share a clear price and time.');
    return lines.join('\n');
  }, [name, problem, business, note, phoneOk, phoneDigits]);

  const waUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
  const callUrl = `tel:+${COMPANY.whatsapp}`;
  const mailUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Project enquiry — ${business.trim() || name.trim() || 'VOOO LABS'}`
  )}&body=${encodeURIComponent(message)}`;

  const steps = [
    { label: 'Pick your problem', done: true },
    { label: 'Your name & number', done: detailsDone },
    { label: 'Message ready', done: ready },
  ];

  const inputCls =
    'w-full min-h-[54px] rounded-2xl border-2 border-slate-200 bg-white px-4 text-base font-semibold text-slate-950 placeholder:font-medium placeholder:text-slate-400 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--c)] focus:ring-4 focus:ring-[color:var(--c)]/10';

  const busy = saved === 'saving' || only === 'saving';

  // One save path for both buttons: website /api/enquiry -> Desk Lead.
  // True only when the API confirms the save — never assumed.
  const saveEnquiry = async (): Promise<boolean> => {
    try {
      const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), phone: phoneDigits, business: business.trim(), note: note.trim(),
          service: problem.id, website_url: trap,
          idempotencyKey: idempotencyKey.current }) });
      const data = await r.json().catch(() => null);
      const ok = r.ok && data?.saved !== false && data?.ok !== false;
      if (ok) idempotencyKey.current = crypto.randomUUID().replace(/-/g, '');
      return ok;
    } catch { return false; }
  };

  const sendEnquiryOnly = async () => {
    setTouched(true);
    if (!detailsDone || busy || only === 'saved') return;
    setOnly('saving');
    setOnly(await saveEnquiry() ? 'saved' : 'failed');
  };

  return (
    <section className="relative mt-16" aria-label="Send your message in 2 minutes"
      style={{ ['--c' as string]: problem.color }}>
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: problem.color }}>
          2-minute message · No long form · No captcha
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Type a little.<br />Your WhatsApp message builds itself.
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">
          Three small steps. Watch your message appear on the phone as you type —
          then one tap opens WhatsApp with everything ready.
        </p>
      </div>

      {/* Progress 1-2-3 */}
      <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Progress">
        {steps.map((s, i) => (
          <div key={s.label}>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <motion.div className="h-full w-full origin-left rounded-full" style={{ background: problem.color }}
                initial={false}
                animate={{ scaleX: s.done ? 1 : i === 1 && (nameOk || phoneOk) ? 0.5 : 0.12 }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }} />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 sm:text-sm">
              <motion.span key={String(s.done)}
                initial={reduce ? false : { scale: 0.5 }} animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
                style={{ background: s.done ? problem.color : '#CBD5E1' }}>
                {s.done ? <Check size={12} strokeWidth={3.5} /> : i + 1}
              </motion.span>
              <span className="leading-tight">{s.label}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        {/* ── Form ── */}
        <form
          className="rounded-[1.8rem] border border-slate-200 bg-[#F8F9FC] p-5 shadow-[0_30px_55px_-35px_rgba(10,15,30,0.5)] sm:p-7"
          noValidate
          onSubmit={async (e) => { e.preventDefault(); setTouched(true);
            if (!detailsDone || busy) return;
            setSaved('saving');
            // Open the tab inside the click so popup blockers allow it;
            // navigate it to WhatsApp after the enquiry save attempt.
            const tab = window.open('', '_blank');
            if (tab) tab.opener = null;
            const enquirySaved = await saveEnquiry();
            setSaved(enquirySaved ? 'saved' : 'whatsapp');
            setOpened(true);
            if (tab) tab.location.href = waUrl; else window.open(waUrl, '_blank', 'noopener,noreferrer'); }}
        >
          <p className="flex items-center gap-2 text-base font-extrabold text-slate-950">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-white" style={{ background: problem.color }}>1</span>
            What do you need?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5" role="group" aria-label="Pick your problem">
            {PROBLEMS.map((p) => {
              const Icon = p.icon;
              const active = problem.id === p.id;
              return (
                <motion.button key={p.id} type="button" whileTap={reduce ? undefined : { scale: 0.98 }}
                  onClick={() => { onProblemChange(p.id); setOnly('idle'); }} aria-pressed={active}
                  className={`flex h-[68px] w-full items-center gap-2.5 rounded-2xl border-2 px-3.5 text-left text-[15px] font-bold leading-tight transition-[border-color,box-shadow,background-color] duration-300 sm:h-[60px] ${active ? 'bg-white' : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300'}`}
                  style={active
                    ? { borderColor: p.color, color: '#0A0F1E', boxShadow: `inset 0 0 0 1px ${p.color}, 0 14px 28px -18px ${p.color}99` }
                    : { boxShadow: '0 6px 14px -10px rgba(10,15,30,0.35)' }}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: p.color }}>
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">{p.label}</span>
                </motion.button>
              );
            })}
          </div>

          <p className="mt-7 flex items-center gap-2 text-base font-extrabold text-slate-950">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-white"
              style={{ background: detailsDone ? problem.color : '#0A0F1E' }}>
              {detailsDone ? <Check size={13} strokeWidth={3.5} /> : 2}
            </span>
            Who are you?
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-1.5 block text-sm font-bold text-slate-800">Your name</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" value={name} required
                aria-invalid={touched && !nameOk} aria-describedby={touched && !nameOk ? 'cf-name-error' : undefined}
                onChange={(e) => { setName(e.target.value); setOnly('idle'); }} placeholder="e.g. Ramesh Patil" className={inputCls} />
              {touched && !nameOk && <p id="cf-name-error" role="alert" className="mt-1.5 text-sm font-bold text-red-600">Please write your name.</p>}
            </div>
            <div>
              <label htmlFor="cf-phone" className="mb-1.5 flex items-center justify-between text-sm font-bold text-slate-800">
                WhatsApp number
                {phoneOk && (
                  <motion.span initial={reduce ? false : { scale: 0.4 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 15 }}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600">
                    <Check size={14} strokeWidth={3.5} /> Looks right
                  </motion.span>
                )}
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base font-bold text-slate-500">+91</span>
                <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required
                  aria-invalid={touched && !phoneOk} aria-describedby={touched && !phoneOk ? 'cf-phone-error' : undefined}
                  value={formatPhone(phoneDigits)}
                  onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '').slice(-10)); setOnly('idle'); }}
                  placeholder="98XXX XXXXX" className={`${inputCls} pl-14 tracking-wide`} />
              </div>
              {touched && !phoneOk && <p id="cf-phone-error" role="alert" className="mt-1.5 text-sm font-bold text-red-600">Please write your 10-digit WhatsApp number.</p>}
            </div>
            <div>
              <label htmlFor="cf-business" className="mb-1.5 block text-sm font-bold text-slate-800">
                Business name <span className="font-semibold text-slate-400">(optional)</span>
              </label>
              <input id="cf-business" name="business" type="text" autoComplete="organization" value={business}
                onChange={(e) => { setBusiness(e.target.value); setOnly('idle'); }} placeholder="e.g. Patil Traders" className={inputCls} />
            </div>
            <div>
              <label htmlFor="cf-note" className="mb-1.5 block text-sm font-bold text-slate-800">
                One line more <span className="font-semibold text-slate-400">(optional)</span>
              </label>
              <input id="cf-note" name="note" type="text" value={note}
                onChange={(e) => { setNote(e.target.value); setOnly('idle'); }} placeholder="Anything we should know?" className={inputCls} />
            </div>
          </div>

          <input type="text" name="website_url" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <motion.button type="submit" disabled={busy} aria-busy={saved === 'saving'} whileTap={reduce ? undefined : { scale: 0.98 }}
            className="mt-6 flex min-h-[58px] w-full items-center justify-center gap-2 rounded-full px-6 text-base font-extrabold text-white shadow-xl transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:text-lg"
            style={{ background: problem.color, boxShadow: `0 18px 35px -12px ${problem.color}90` }}>
            <MessageCircle size={20} /> {saved === 'saving' ? 'Saving your enquiry…' : 'Open WhatsApp — message ready'} <ArrowRight size={18} />
          </motion.button>
          <motion.button type="button" onClick={sendEnquiryOnly} disabled={busy || only === 'saved'}
            aria-busy={only === 'saving'} whileTap={reduce ? undefined : { scale: 0.98 }}
            className="mt-3 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full border-2 bg-white px-6 text-base font-extrabold text-slate-950 transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            style={{ borderColor: problem.color }}>
            {only === 'saved' ? <><Check size={19} strokeWidth={3} /> Enquiry sent</>
              : <><Send size={18} style={{ color: problem.color }} /> {only === 'saving' ? 'Sending your enquiry…' : 'Send enquiry only — no WhatsApp'}</>}
          </motion.button>
          <p className="mt-3 text-center text-sm leading-relaxed text-slate-500">
            WhatsApp button saves your enquiry for our team, then opens WhatsApp with your message ready — you press send.
            Or send the enquiry only, and our team will contact you on your number. Every payment is billed properly.
            No pressure, no fake urgency.
          </p>
          {only === 'saved' && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} role="status"
              className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-800">
              Enquiry saved with our team. We will contact you on +91 {formatPhone(phoneDigits)} — no WhatsApp needed.
            </motion.p>
          )}
          {only === 'failed' && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} role="alert"
              className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-bold text-red-700">
              We could not save your enquiry here, so it has not reached us. Please{' '}
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline">send it on WhatsApp</a>{' '}
              or <a href={callUrl} className="underline">call us</a> instead.
            </motion.p>
          )}
          {opened && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-800">
              {saved === 'saved' ? 'Enquiry saved with our team. ' : 'We could not save the enquiry here — please press send on WhatsApp so it reaches us. '}WhatsApp should be open. If not,{' '}
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline">tap here to open it</a>.
            </motion.p>
          )}
        </form>

        {/* ── Live phone preview ── */}
        <div className="[perspective:1200px]">
          <div className="relative mx-auto w-full max-w-[400px]">
            {/* depth layers behind the phone */}
            <div aria-hidden className="absolute inset-0 -translate-x-5 translate-y-5 -rotate-[3deg] rounded-[2.2rem] transition-colors duration-500"
              style={{ background: `${problem.color}26` }} />
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-3 rotate-[2.5deg] rounded-[2.2rem] bg-white ring-1 ring-slate-200" />
          <motion.div
            animate={reduce ? undefined : { rotateY: 6, rotateX: 2 }}
            transition={{ type: 'spring', stiffness: 55, damping: 16 }}
            className="relative rounded-[2.2rem] border border-slate-200 bg-white p-3 shadow-[0_35px_70px_-25px_rgba(10,15,30,0.35)] [transform-style:preserve-3d]">
            <div className="rounded-[1.8rem] p-4 transition-colors duration-500"
              style={{ background: `linear-gradient(165deg, ${problem.color}16, #F4F6FB 55%)` }}>
              <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3">
                <img src="/images/vooolabs-logo.png" alt="VOOO LABS"
                  className="h-11 w-11 rounded-full bg-white object-contain p-1 ring-2 ring-white" />
                <div>
                  <p className="text-sm font-extrabold text-slate-950">VOOO LABS Team</p>
                  <p className="text-xs font-semibold transition-colors" style={{ color: problem.color }}>
                    VOOO LABS · team replies
                  </p>
                </div>
                <span className="ml-auto rounded-full bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 shadow-sm">
                  Live preview
                </span>
              </div>

              <div className="min-h-[230px] py-4">
                <motion.div layout transition={{ duration: 0.4, ease: EASE }}
                  className="ml-auto max-w-[92%] whitespace-pre-line rounded-2xl rounded-br-md px-4 py-3 text-[15px] leading-relaxed text-white shadow-md transition-colors duration-500"
                  style={{ background: problem.color }}>
                  {message}
                  <span className="mt-1.5 flex items-center justify-end gap-1 text-[11px] opacity-90">
                    You <CheckCheck size={13} />
                  </span>
                </motion.div>

                {ready ? (
                  <motion.div initial={reduce ? false : { opacity: 0, scale: 0.85, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 17 }}
                    className="mt-3 flex items-center gap-2 rounded-xl bg-[#0A0F1E] px-4 py-3 text-sm font-bold text-white shadow-lg">
                    <Sparkles size={16} style={{ color: problem.color }} />
                    Ready! One tap and it reaches VOOO LABS.
                  </motion.div>
                ) : (
                  <p className="mt-3 text-center text-sm font-semibold text-slate-500">
                    {!nameOk && !phoneOk
                      ? 'Add your name and number — watch this message complete itself.'
                      : !nameOk ? 'Just your name now…' : 'Just your 10-digit number now…'}
                  </p>
                )}
              </div>

              <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-full px-5 text-base font-extrabold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                style={{ background: problem.color }}>
                <MessageCircle size={18} /> Send this on WhatsApp
              </a>
            </div>
          </motion.div>
          </div>
          <p className="mt-5 text-center text-sm font-semibold text-slate-500">
            Step 3 happens by itself — the message writes as you type.
          </p>
        </div>
      </div>

      {/* ── Three direct ways ── */}
      <div className="mt-12 grid gap-3 sm:grid-cols-3">
        <a href={waUrl} target="_blank" rel="noopener noreferrer"
          className="group flex min-h-[76px] items-center gap-3.5 rounded-3xl border-2 bg-white p-4 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(10,15,30,0.5)]"
          style={{ borderColor: `${problem.color}55` }}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: problem.color }}>
            <MessageCircle size={20} />
          </span>
          <span>
            <span className="block text-base font-extrabold text-slate-950">WhatsApp direct</span>
            <span className="block text-sm font-semibold text-slate-500">Fastest — message ready above</span>
          </span>
        </a>
        <a href={callUrl}
          className="group flex min-h-[76px] items-center gap-3.5 rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(10,15,30,0.5)]">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0A0F1E] text-white">
            <Phone size={20} />
          </span>
          <span>
            <span className="block text-base font-extrabold text-slate-950">Call us</span>
            <span className="block text-sm font-semibold text-slate-500">Talk to our team</span>
          </span>
        </a>
        <a href={mailUrl}
          className="group flex min-h-[76px] items-center gap-3.5 rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(10,15,30,0.5)]">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F97316] text-white">
            <Mail size={20} />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-extrabold text-slate-950">Email us</span>
            <span className="block truncate text-sm font-semibold text-slate-500">{COMPANY.email}</span>
          </span>
        </a>
      </div>
    </section>
  );
}

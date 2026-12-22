import React from 'react';
import {
  motion,
  useTransform,
  useReducedMotion,
  motionValue,
  type MotionValue,
} from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  FileText,
  MessageCircle,
  Search,
  Users,
  ShoppingBag,
  Receipt,
  LayoutDashboard,
} from 'lucide-react';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * Code-built product mockup for the hero — no AI image, no fake numbers.
 * The motion tells the business story in order: an enquiry arrives
 * (WhatsApp card), it lands in the CRM customer list, a follow-up reminder
 * fires, the order is tracked, and the GST invoice is ready. The Google/AI
 * card is the "be found first" half of the same story.
 * Demo labels are generic on purpose — this is a preview, not client data.
 */
const ROWS = [
  {
    name: 'Demo Customer A',
    task: 'Quotation follow-up',
    status: 'Due today',
    statusClass: 'bg-orange-50 text-orange-700 border-orange-200/70',
    dot: '#F97316',
  },
  {
    name: 'Demo Customer B',
    task: 'New enquiry from website',
    status: 'New',
    statusClass: 'bg-blue-50 text-blue-700 border-blue-200/70',
    dot: '#4285F4',
  },
  {
    name: 'Demo Customer C',
    task: 'Order dispatched · GST invoice sent',
    status: 'Done',
    statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    dot: '#10B981',
  },
];

const SIDEBAR = [
  { icon: LayoutDashboard, label: 'Dashboard', active: false },
  { icon: Users, label: 'Customers', active: true },
  { icon: Bell, label: 'Follow-ups', active: false },
  { icon: ShoppingBag, label: 'Orders', active: false },
  { icon: Receipt, label: 'GST Billing', active: false },
];

function FloatingCard({
  className,
  delay,
  x,
  y,
  children,
}: {
  className: string;
  delay: number;
  /* Scroll parallax — each card travels at its own speed (front layer). */
  x?: MotionValue<number>;
  y?: MotionValue<number>;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div style={{ x, y }} className={`absolute z-20 will-change-transform ${className}`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay, ease: EASING }}
        className="flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-12px_rgba(10,15,30,0.28)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const stillProgress = motionValue(0);

export default function HeroProductMockup({
  progress,
}: {
  /* Hero scroll progress (0→1). Undefined = static (reduced motion). */
  progress?: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const still = progress === undefined;
  /* Layer speeds: glow slowest (back), frame straightens (middle),
     proof cards fastest and drift outward (front) — walking in. */
  const glowY = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, 44]);
  const glowScale = useTransform(progress ?? stillProgress, [0, 1], [1, 1.08]);
  const frameRotateX = useTransform(progress ?? stillProgress, [0, 0.12, 0.6], [5, 5, 0]);
  const enquiryX = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, -20]);
  const enquiryY = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, -58]);
  const googleX = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, 24]);
  const googleY = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, -98]);
  const invoiceX = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, 16]);
  const invoiceY = useTransform(progress ?? stillProgress, [0, 0.12, 1], [0, 0, -34]);

  return (
    <div
      className="relative mx-auto w-full max-w-2xl [perspective:1200px] xl:max-w-3xl"
      role="img"
      aria-label="Demo preview of a VOOO LABS customer follow-up dashboard: website enquiry, CRM customer list, follow-up reminder, order tracking and GST invoice"
    >
      {/* Gradient mesh glow behind the product — brand colours, soft depth */}
      <motion.div
        style={{
          ...(still ? {} : { y: glowY, scale: glowScale }),
          background:
            'radial-gradient(420px circle at 18% 20%, rgba(66,133,244,0.20), transparent 65%), radial-gradient(420px circle at 82% 15%, rgba(124,58,237,0.18), transparent 65%), radial-gradient(380px circle at 70% 90%, rgba(249,115,22,0.16), transparent 65%)',
        }}
        className="pointer-events-none absolute -inset-8 rounded-[48px] opacity-70 will-change-transform sm:-inset-12"
        aria-hidden="true"
      />

      {/* Back plate — the middle depth layer behind the browser frame. */}
      <div
        className="absolute inset-0 z-0 translate-x-3 translate-y-4 rotate-[0.6deg] rounded-[22px] border border-slate-200/70 bg-gradient-to-br from-blue-50 via-white to-orange-50 shadow-[0_24px_50px_-24px_rgba(10,15,30,0.25)] sm:translate-x-5 sm:translate-y-6"
        aria-hidden="true"
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: EASING }}
        style={still || reduce ? undefined : { rotateX: frameRotateX, transformStyle: 'preserve-3d' }}
        className="relative z-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white text-left shadow-[0_40px_90px_-24px_rgba(10,15,30,0.35),0_12px_28px_-12px_rgba(10,15,30,0.18)]"
      >
        {/* Browser frame */}
        <div className="flex items-center gap-3 border-b border-slate-200/90 bg-[#F8F9FC] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4285F4]" />
          </span>
          <span className="mx-auto flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[10px] sm:text-[11px] text-slate-500">
            app.yourbusiness.in
          </span>
          <span className="rounded-full bg-slate-900 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
            Demo preview
          </span>
        </div>

        <div className="flex">
          {/* Sidebar (desktop only — mobile keeps the story, drops the chrome) */}
          <div className="hidden w-44 shrink-0 flex-col gap-1 border-r border-slate-200/80 bg-[#FBFCFE] p-3 sm:flex">
            {SIDEBAR.map((item) => (
              <span
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium ${
                  item.active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-500'
                }`}
              >
                <item.icon size={14} />
                {item.label}
              </span>
            ))}
            <span className="mt-auto rounded-xl bg-[#0A0F1E] px-3 py-2.5 text-[11px] leading-snug text-slate-300">
              <span className="block font-bold text-white">Never lose a customer</span>
              Every follow-up, remembered.
            </span>
          </div>

          {/* Main panel: enquiry → follow-up → order, in that order */}
          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-900 sm:text-base">
                Today&apos;s follow-ups
              </p>
              <span className="flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700 sm:text-[11px]">
                <Bell size={11} /> Reminder on
              </span>
            </div>

            <div className="space-y-2">
              {ROWS.map((row, i) => (
                <motion.div
                  key={row.name}
                  initial={reduce ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.14, ease: EASING }}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 shadow-[0_6px_16px_-8px_rgba(10,15,30,0.18)]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: row.dot }}
                    aria-hidden="true"
                  >
                    {row.name.replace('Demo Customer ', '')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-slate-900 sm:text-sm">
                      {row.name}
                    </span>
                    <span className="block truncate text-[11px] text-slate-500 sm:text-xs">
                      {row.task}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${row.statusClass}`}
                  >
                    {row.status}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.78, ease: EASING }}
              className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-800"
            >
              <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
              Follow-up done — customer saved, order tracked, invoice sent.
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Floating proof cards — each one is a step of the same story */}
      <FloatingCard className="-top-9 left-2 sm:-top-12 lg:-left-40 lg:top-24" delay={0.25} x={still ? undefined : enquiryX} y={still ? undefined : enquiryY}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
          <MessageCircle size={15} />
        </span>
        <span className="text-left">
          <span className="block text-xs font-bold leading-tight text-slate-900">New enquiry</span>
          <span className="block text-[10px] leading-tight text-slate-500">Straight to WhatsApp</span>
        </span>
      </FloatingCard>

      <FloatingCard className="hidden lg:block lg:-right-44 lg:top-24" delay={0.3} x={still ? undefined : googleX} y={still ? undefined : googleY}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4285F4] text-white">
          <Search size={15} />
        </span>
        <span className="text-left">
          <span className="block text-xs font-bold leading-tight text-slate-900">Found on Google + AI</span>
          <span className="block text-[10px] leading-tight text-slate-500">SEO · GEO · AEO</span>
        </span>
      </FloatingCard>

      <FloatingCard className="-bottom-6 right-2 sm:-right-12 sm:bottom-4" delay={0.35} x={still ? undefined : invoiceX} y={still ? undefined : invoiceY}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316] text-white">
          <FileText size={15} />
        </span>
        <span className="text-left">
          <span className="block text-xs font-bold leading-tight text-slate-900">GST invoice ready</span>
          <span className="block text-[10px] leading-tight text-slate-500">No spreadsheet chaos</span>
        </span>
      </FloatingCard>
    </div>
  );
}

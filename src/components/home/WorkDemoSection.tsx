import { motion } from 'framer-motion';
import { ArrowRight, Boxes, Check, Globe, LayoutDashboard, MessageSquare, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * Honest "what we build" demos.
 *
 * There are no client screenshots or permissions yet, so this section must
 * never look like a portfolio. Every card is labelled "Demo preview" and the
 * closing line says client work is shown only with permission. When real
 * project screenshots arrive with permission, replace these cards.
 */

function WebsiteDemo() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
        <span className="h-2 w-2 rounded-full bg-[#F97316]" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500">yourbusiness.in</span>
      </div>
      <div className="pt-3">
        <div className="h-4 w-3/4 rounded bg-slate-900/85" />
        <div className="mt-2 h-2.5 w-1/2 rounded bg-slate-300" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {['#4285F4', '#5B5BD6', '#7C3AED'].map((c) => (
            <div key={c} className="rounded-lg p-2" style={{ backgroundColor: `${c}1A` }}>
              <div className="h-6 rounded" style={{ backgroundColor: `${c}55` }} />
              <div className="mt-1.5 h-1.5 rounded bg-slate-300" />
            </div>
          ))}
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white">
          <MessageSquare size={12} /> Enquire on WhatsApp
        </div>
      </div>
    </div>
  );
}

function PortalDemo() {
  const stages = ['Order placed', 'In production', 'Dispatched', 'Delivered'];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-900">Order #DEMO-1042</span>
        <span className="rounded-full bg-[#7C3AED]/10 px-2 py-0.5 text-[10px] font-bold text-[#7C3AED]">Live status</span>
      </div>
      <ol className="mt-3.5 space-y-2.5">
        {stages.map((stage, i) => (
          <li key={stage} className="flex items-center gap-2.5 text-xs">
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${i < 3 ? 'bg-[#7C3AED] text-white' : 'border-2 border-dashed border-slate-300 text-transparent'}`}>
              <Check size={11} strokeWidth={3.5} />
            </span>
            <span className={i < 3 ? 'font-semibold text-slate-800' : 'text-slate-400'}>{stage}</span>
            {i === 2 && <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700"><PackageCheck size={12} /> Customer notified</span>}
          </li>
        ))}
      </ol>
      <p className="mt-3.5 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">Customers track it themselves — fewer status calls.</p>
    </div>
  );
}

function InventoryDemo() {
  const rows = [
    { item: 'Demo Item A', stock: 'In stock', tone: 'text-emerald-700 bg-emerald-50' },
    { item: 'Demo Item B', stock: 'Low stock', tone: 'text-orange-700 bg-orange-50' },
    { item: 'Demo Item C', stock: 'GST ready', tone: 'text-blue-700 bg-blue-50' },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900"><Boxes size={14} className="text-[#F97316]" /> Stock &amp; billing</span>
        <span className="font-mono text-[10px] text-slate-400">ERP · GST</span>
      </div>
      <ul className="mt-3 divide-y divide-slate-100">
        {rows.map((row) => (
          <li key={row.item} className="flex items-center justify-between py-2 text-xs">
            <span className="font-medium text-slate-700">{row.item}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${row.tone}`}>{row.stock}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">One screen instead of scattered Excel files.</p>
    </div>
  );
}

const CARDS = [
  {
    icon: Globe,
    accent: '#4285F4',
    title: 'Business website demo',
    body: 'A fast custom site with your services, proof and one-tap WhatsApp enquiry — built to turn visitors into calls.',
    visual: <WebsiteDemo />,
    route: '/services/websites',
  },
  {
    icon: LayoutDashboard,
    accent: '#7C3AED',
    title: 'Client portal demo',
    body: 'Customers log in, track orders and download documents themselves, so your team stops answering status calls.',
    visual: <PortalDemo />,
    route: '/services/web-apps',
  },
  {
    icon: Boxes,
    accent: '#F97316',
    title: 'CRM & inventory demo',
    body: 'Customers, follow-ups, stock and GST billing in one system shaped around how your business actually runs.',
    visual: <InventoryDemo />,
    route: '/services/business-software',
  },
];

export default function WorkDemoSection() {
  return (
    <section aria-labelledby="homepage-what-we-build" className="relative overflow-hidden border-t border-slate-200/80 bg-white px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl text-left">
          <span className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-widest text-[#4285F4]">What we build</span>
          <h2 id="homepage-what-we-build" className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            See the kind of product <span className="text-[#5B5BD6]">your business gets.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            These are honest demo previews of the systems we build — not client work. We show real client projects only with their permission.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: EASING }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-3xl border border-slate-200/90 bg-[#F8F9FC] p-4 shadow-[0_16px_40px_-26px_rgba(10,15,30,0.35)] sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-950">
                  <card.icon size={17} style={{ color: card.accent }} /> {card.title}
                </span>
                <span className="rounded-full bg-slate-900 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">Demo preview</span>
              </div>
              {card.visual}
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{card.body}</p>
              <Link to={card.route} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold transition-colors" style={{ color: card.accent }}>
                Explore this service <ArrowRight size={15} />
              </Link>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm font-medium text-slate-500">
          Your project could be the next one here — shown only with your permission.
        </p>
      </div>
    </section>
  );
}

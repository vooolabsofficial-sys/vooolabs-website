import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MapPin, MessageCircle, Smartphone } from 'lucide-react';
import { whatsappLink } from '../content/company';

const uses = [
  ['Classes & institutes', 'Students and parents open fees, batches, notices and receipts from the home screen. Staff update once, everyone sees the same information.'],
  ['Clinics & service businesses', 'Appointments, visit status, reports and payment receipts in one installable link — no Play Store download before the first use.'],
  ['Shops, dealers & godowns', 'Catalogue, order, stock and dispatch status for dealers and staff, with role-wise screens so each person sees only their work.'],
  ['Field & delivery teams', 'Daily visits, photos, signatures and status updates from the phone, with draft protection when the network drops in between.'],
  ['Societies, gyms & clubs', 'Members check dues, bookings, notices and receipts themselves, so the office phone stops ringing for the same questions.'],
  ['Factories & workshops', 'Job cards, production stages, quality checks and dispatch in simple screens your team can use without computer training.'],
];

const included = [
  'Installable on the phone home screen from one link — no app-store download to start',
  'Login with roles: owner, staff, customer or dealer each see only their screens',
  'Your real workflow first: enquiry, order, booking, fees, stock or job status',
  'QR / barcode scan, photo upload, PDF receipts and Excel / CSV export where your work needs it',
  'WhatsApp alerts for status, payment and reminders through clear message links',
  'Offline-ready screens and draft protection, so weak network does not lose entered work',
  'Scheduled backup and data in your name, with a proper bill for every payment',
  'Updates reach every user at once — no waiting for app-store approval for a small fix',
];

const districts = [
  ['Pune', '/website-company-in-pune'], ['Mumbai', '/website-company-in-mumbai'],
  ['Nashik', '/website-company-in-nashik'], ['Kolhapur', '/website-company-in-kolhapur'],
  ['Satara', '/website-company-in-satara'], ['Sangli', '/website-company-in-sangli'],
  ['Solapur', '/website-company-in-solapur'],
];

const faqs = [
  ['What is PWA software in simple words?', 'A PWA is software that opens from one link and can be saved on the phone home screen like an app. Your staff or customers log in and do their daily work — orders, fees, booking, stock or status — without downloading from an app store first.'],
  ['PWA or Android app — which should my business choose?', 'Choose a PWA when one link for staff and customers, fast updates and lower starting effort matter most. Choose an Android app when you need deep phone features or a Play Store presence. Many Maharashtra businesses start with a PWA, prove the workflow, and add an Android app later only if needed.'],
  ['Does a PWA work without internet?', 'Screens you use often can open offline and entered work can be saved as a draft, then sync when the network returns. Live data like stock or payment status still needs internet to be correct, so we design each screen honestly for weak-network use.'],
  ['Can different staff see different screens?', 'Yes. Owner, manager, staff, customer and dealer roles are built in, so each person sees only their work and data. This is planned before building, from how your business actually runs.'],
  ['Will our Excel data come into the PWA?', 'Yes. Customer, student, stock or dealer lists from Excel are cleaned and imported, so your team starts with the same data instead of typing everything again.'],
  ['How are price and time decided?', 'After we see your workflow on one call. You get the scope, price and time in writing before work starts, with a proper bill. No fixed-time or result guarantee is made for every project.'],
];

export default function PwaServicePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[15vw] font-black leading-none text-[#5B5BD6]/[0.07] select-none pointer-events-none">PWA</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#5B5BD6]"><Smartphone size={14} /> PWA software for Maharashtra businesses</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Your business software, on every phone. No download first.</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">Staff, customers and dealers open one link, save it on the home screen, and do the daily work — orders, fees, booking, stock and status — in simple screens made around your business.</p>
          <p className="mt-5 text-slate-500 font-semibold">VOOO LABS · Online studio serving Maharashtra · Price and time decided after we see your workflow, in writing before work starts.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#5B5BD6] text-white font-bold px-7 py-4 rounded-full shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5 transition"><MessageCircle size={20} /> Tell us your daily work</a>
            <Link to="/services/web-apps" className="inline-flex items-center gap-2 bg-white border border-slate-200 font-bold px-7 py-4 rounded-full hover:border-[#5B5BD6] transition">Web apps &amp; portals <ArrowRight size={18} /></Link>
          </div>
        </motion.div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Excel and WhatsApp forwards have a limit</h2>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed">When fees, orders or stock live in five Excel files and fifty chats, nobody knows which copy is correct. A PWA puts one correct copy in everyone&apos;s pocket: the owner sees the full picture, staff update their part, and customers check their own status without calling.</p>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Where PWA software earns its keep</h2>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {uses.map(([title, text], i) => (
            <motion.article key={title} initial={{ opacity: 1, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: i * 0.06 }} className="rounded-[2rem] bg-white p-8 border border-slate-100 shadow-sm">
              <span className="text-sm font-black text-[#F97316]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-2xl font-black">{title}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Built around your work, not a template</h2>
            <ul className="mt-10 space-y-4">
              {included.map((x) => <li key={x} className="flex gap-3 text-lg font-semibold text-slate-700"><Check className="text-[#5B5BD6] shrink-0 mt-1" size={20} />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-[#0A0F1E] text-white p-8 sm:p-10 self-start">
            <MapPin className="text-[#F97316]" size={32} />
            <h2 className="mt-4 text-3xl sm:text-4xl font-black">Start with one workflow</h2>
            <p className="mt-5 text-slate-300 leading-relaxed">Do not build everything on day one. Pick the one daily headache — fees, orders, booking or stock — prove it with your real team, then grow screen by screen. VOOO LABS is an online studio serving Maharashtra, with a proper bill for every payment.</p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-white text-[#0A0F1E] font-bold px-7 py-4 rounded-full"><MessageCircle size={20} /> Start with one workflow</a>
          </div>
        </div>
        <p className="mt-16 text-lg text-slate-600">Need only customer login and status? See <Link to="/services/web-apps" className="font-bold text-[#5B5BD6] underline underline-offset-4">web apps &amp; portals</Link>. Need full office records? See <Link to="/services/business-software" className="font-bold text-[#7C3AED] underline underline-offset-4">business software</Link>. Serving businesses in {districts.map(([name, href], i) => <span key={name}>{i > 0 && (i === districts.length - 1 ? ' and ' : ', ')}<Link to={href} className="font-bold text-[#4285F4] underline underline-offset-4">{name}</Link></span>)} and across Maharashtra, online.</p>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">PWA questions, answered</h2>
          <div className="mt-10 divide-y divide-slate-200">
            {faqs.map(([q, a]) => (
              <article key={q} className="py-7">
                <h3 className="text-2xl font-black">{q}</h3>
                <p className="mt-3 text-lg text-slate-600 leading-relaxed">{a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

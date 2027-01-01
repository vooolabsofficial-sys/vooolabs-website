import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Factory, GraduationCap, MessageCircle, Search, Stethoscope, Store } from 'lucide-react';
import { whatsappLink } from '../content/company';

const services = [
  { title: 'Business Websites in Pune', text: 'A fast website that explains your work clearly and turns Google visitors into WhatsApp and call enquiries.', href: '/services/websites', color: '#4285F4' },
  { title: 'Web Apps & Customer Portals', text: 'Booking, live status, reports and receipts in one browser link — customers do not download an app.', href: '/services/web-apps', color: '#5B5BD6' },
  { title: 'Business Software, CRM & Billing', text: 'Customers, follow-ups, stock, orders and GST bills in one simple system, instead of scattered Excel files.', href: '/services/business-software', color: '#7C3AED' },
  { title: 'SEO, GEO & AEO for Pune Searches', text: 'Clear service pages and answers so Google and AI tools can understand and show your business correctly.', href: '/seo-ai', color: '#F97316' },
];

const puneNeeds = [
  { icon: Factory, title: 'PCMC & industrial suppliers', text: 'Product and capability pages that a purchase manager can understand in one minute, with enquiry buttons that reach your team.' },
  { icon: GraduationCap, title: 'Classes & training institutes', text: 'Course pages, admission enquiries, fee and batch information presented clearly for students and parents.' },
  { icon: Stethoscope, title: 'Clinics & local services', text: 'Services, timings and location information that helps nearby patients and customers call or message quickly.' },
  { icon: Store, title: 'Shops, restaurants & showrooms', text: 'Menus, collections and offers on a fast mobile page, connected to WhatsApp orders and Google Maps.' },
];

const faqs = [
  ['Do you have an office in Pune?', 'VOOO LABS is an online studio serving Pune and businesses across Maharashtra. We meet on call, video or WhatsApp, and you check every preview on your own phone before launch.'],
  ['Which Pune businesses do you build websites for?', 'We build for new and small businesses: industrial suppliers, classes, clinics, shops, restaurants, showrooms and service companies that need clear enquiries, not just a pretty page.'],
  ['How much does a website for a Pune business cost?', 'Price depends on your pages and features. First we understand your business, then we give a clear price and time in writing before work starts. There is no surprise charge later.'],
  ['Can you help my Pune business show on Google and AI search?', 'Yes. We set up clear service pages, Google information, structured answers and technical SEO, GEO and AEO. Ranking takes time and no honest company can promise a #1 rank.'],
  ['Who owns the website, domain and code?', 'You do. The domain, hosting and 100% of the source code stay in your name, with a proper bill for every payment and zero lock-in.'],
];

export default function PunePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[18vw] font-black leading-none text-[#4285F4]/[0.07] select-none pointer-events-none">PUNE</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#4285F4]"><Search size={14} /> Online studio serving Pune</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Website company for Pune businesses that need enquiries.</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">VOOO LABS builds custom websites, web apps, business software and Google &amp; AI visibility for Pune businesses — proper quality within budget, with a proper bill and 100% code in your name.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#4285F4] text-white font-bold px-7 py-4 rounded-full shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 transition"><MessageCircle size={20} /> Message on WhatsApp</a>
            <Link to="/services" className="inline-flex items-center gap-2 bg-white border border-slate-200 font-bold px-7 py-4 rounded-full hover:border-[#4285F4] transition">See services <ArrowRight size={18} /></Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 font-semibold text-slate-700">
            {['Zero templates', 'Time decided per project', 'Proper bill', 'Online, serving Maharashtra'].map((x) => <li key={x} className="flex items-center gap-2"><Check className="text-[#4285F4]" size={18} />{x}</li>)}
          </ul>
        </motion.div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">What Pune customers check before they call you.</h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl leading-relaxed">A customer in Baner, Hinjewadi, Kothrud, Pimpri-Chinchwad or Hadapsar usually compares two or three businesses on their phone. They look for clear services, honest information, easy contact and proof that the business is real. Your website must answer those questions in seconds.</p>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {puneNeeds.map((n, i) => (
              <motion.article key={n.title} initial={{ opacity: 1, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: i * 0.08 }} className="rounded-[2rem] bg-[#F5F6FE] p-8">
                <n.icon size={34} className="text-[#7C3AED]" />
                <h3 className="mt-5 text-2xl font-black">{n.title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{n.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Services for Pune businesses</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 1, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <Link to={s.href} className="block h-full bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition">
                <span className="block w-14 h-2 rounded-full" style={{ background: s.color }} />
                <h3 className="mt-6 text-3xl font-black">{s.title}</h3>
                <p className="mt-4 text-slate-600 leading-relaxed">{s.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold" style={{ color: s.color }}>Open service <ArrowRight size={18} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-5 sm:px-10 pb-20 max-w-7xl mx-auto"><p className="text-lg text-slate-600">Planning a website budget? Read our <Link to="/guides/small-business-website-cost-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">small business website cost guide for Maharashtra</Link>. Also read: <Link to="/guides/website-vs-instagram-google-profile-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">website vs Instagram vs Google profile</Link>. Daily work on phones? See <Link to="/services/pwa-software" className="font-bold text-[#5B5BD6] underline underline-offset-4">PWA software</Link> or <Link to="/services/android-apps" className="font-bold text-[#4285F4] underline underline-offset-4">Android apps on Google Play</Link>.</p></section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Questions Pune businesses ask us</h2>
          <div className="mt-10 divide-y divide-slate-200">
            {faqs.map(([q, a]) => (
              <article key={q} className="py-7">
                <h3 className="text-2xl font-black">{q}</h3>
                <p className="mt-3 text-lg text-slate-600 leading-relaxed">{a}</p>
              </article>
            ))}
          </div>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-[#0A0F1E] text-white font-bold px-7 py-4 rounded-full"><MessageCircle size={20} /> Tell us your problem</a>
        </div>
      </section>
    </div>
  );
}

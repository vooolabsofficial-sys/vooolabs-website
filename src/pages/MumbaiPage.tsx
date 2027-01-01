import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Check, MessageCircle, Scissors, Search, ShoppingBag, Stethoscope, UtensilsCrossed } from 'lucide-react';
import { whatsappLink } from '../content/company';

const services = [
  { title: 'Business Websites in Mumbai', text: 'A fast, clear website for customers searching on the train, at work or near your shop — services, prices where you choose to show them, and one-tap WhatsApp or call.', href: '/services/websites', color: '#4285F4' },
  { title: 'Booking & Customer Portals', text: 'Appointments, table or service booking, live status and receipts in one browser link. Your customer does not download another app.', href: '/services/web-apps', color: '#5B5BD6' },
  { title: 'CRM, Billing & Business Software', text: 'Enquiries, follow-ups, orders, stock and GST bills in one simple system for your team, instead of chats and Excel files scattered across phones.', href: '/services/business-software', color: '#7C3AED' },
  { title: 'SEO, GEO & AEO for Mumbai Searches', text: 'Clear local service pages and honest answers so Google, Maps and AI tools understand what you do and where you serve.', href: '/seo-ai', color: '#F97316' },
];

const mumbaiNeeds = [
  { icon: Stethoscope, title: 'Clinics, dentists & wellness', text: 'Doctor, treatment, timing and location information with appointment enquiry — the details a patient checks before choosing between two nearby clinics.' },
  { icon: UtensilsCrossed, title: 'Restaurants, cafés & cloud kitchens', text: 'Menu, photos, delivery areas and WhatsApp ordering on a page that loads fast on mobile data, even at peak lunch hour.' },
  { icon: Scissors, title: 'Salons, spas & local services', text: 'Service list, offers you control, and booking enquiries that reach your front desk without missed calls during busy hours.' },
  { icon: ShoppingBag, title: 'Boutiques, D2C & retail stores', text: 'Collections and product enquiry pages that support your Instagram and store footfall, instead of depending only on a social profile.' },
  { icon: Building2, title: 'Consultants, brokers & B2B services', text: 'A professional company website that explains your work in one minute, so a referral who searches your name finds a business they can trust.' },
];

const faqs = [
  ['Do you have an office in Mumbai?', 'VOOO LABS is an online studio serving Mumbai and businesses across Maharashtra. We do not claim a Mumbai office. We meet on call, video or WhatsApp, and you check every preview on your own phone before launch.'],
  ['Which Mumbai businesses do you build websites for?', 'New and small businesses: clinics, dentists, restaurants, cafés, salons, boutiques, consultants, brokers, retail stores and service companies that need clear enquiries from Google and WhatsApp.'],
  ['My customers are in Andheri, Bandra, Powai or Dadar. Can one website cover them?', 'Yes. We build clear service and area information for the places you actually serve, without fake branch pages. That helps customers and Google understand your real service area.'],
  ['How much does a website for a Mumbai business cost?', 'Price depends on your pages and features, not on your pin code. First we understand your business, then we give a clear price and time in writing before work starts.'],
  ['Can you help my Mumbai business show on Google, Maps and AI search?', 'Yes. We set up clear service pages, Google information, structured answers and technical SEO, GEO and AEO. Ranking takes time in a competitive city and no honest company can promise a #1 rank.'],
  ['Who owns the website, domain and code?', 'You do. The domain, hosting and 100% of the source code stay in your name, with a proper bill for every payment and zero lock-in.'],
];

export default function MumbaiPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[15vw] font-black leading-none text-[#F97316]/[0.08] select-none pointer-events-none">MUMBAI</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#F97316]"><Search size={14} /> Online studio serving Mumbai</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Website company for Mumbai businesses fighting for attention.</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">In Mumbai your customer compares you in seconds — on a train, between meetings, outside your competitor&apos;s shop. VOOO LABS builds custom websites, booking portals, business software and Google &amp; AI visibility that turn that quick search into a call or WhatsApp enquiry.</p>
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
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Rent is high. Your website must earn its place.</h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl leading-relaxed">A customer in Andheri, Bandra, Powai, Dadar, Borivali or Chembur rarely visits your shop first. They search &ldquo;near me&rdquo;, check timings and reviews, compare two or three options, then call the one that answered clearly. If your services, area and contact are hard to find, the enquiry goes to the next result.</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mumbaiNeeds.map((n, i) => (
              <motion.article key={n.title} initial={{ opacity: 1, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: i * 0.08 }} className="rounded-[2rem] bg-[#F5F6FE] p-8">
                <n.icon size={34} className="text-[#F97316]" />
                <h3 className="mt-5 text-2xl font-black">{n.title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{n.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Services for Mumbai businesses</h2>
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
        <p className="mt-10 text-lg text-slate-600">Also serving Pune businesses: <Link to="/website-company-in-pune" className="font-bold text-[#4285F4] underline underline-offset-4">Website company in Pune</Link></p>
      </section>

      <section className="px-5 sm:px-10 pb-20 max-w-7xl mx-auto"><p className="text-lg text-slate-600">Planning a website budget? Read our <Link to="/guides/small-business-website-cost-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">small business website cost guide for Maharashtra</Link>. Also read: <Link to="/guides/website-vs-instagram-google-profile-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">website vs Instagram vs Google profile</Link>. Daily work on phones? See <Link to="/services/pwa-software" className="font-bold text-[#5B5BD6] underline underline-offset-4">PWA software</Link> or <Link to="/services/android-apps" className="font-bold text-[#4285F4] underline underline-offset-4">Android apps on Google Play</Link>.</p></section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Questions Mumbai businesses ask us</h2>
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

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Factory, GraduationCap, Landmark, MessageCircle, Search, Sprout, Stethoscope, Wheat } from 'lucide-react';
import { whatsappLink } from '../content/company';

const services = [
  { title: 'Business Websites in Satara', text: 'A clear, fast website for customers searching from Powai Naka to Karad and Wai — your products, services, timings and one-tap WhatsApp or call, easy to read on any phone.', href: '/services/websites', color: '#4285F4' },
  { title: 'Enquiry, Order & Customer Portals', text: 'Rate, stock, order and dispatch enquiries with live status in one browser link, so buyers, dealers and farmers do not wait on calls for every update.', href: '/services/web-apps', color: '#5B5BD6' },
  { title: 'CRM, Billing & Business Software', text: 'Enquiries, orders, stock, weighment, dispatch and GST bills in one simple system for your team, instead of registers and Excel files on different phones.', href: '/services/business-software', color: '#7C3AED' },
  { title: 'SEO, GEO & AEO for Satara Searches', text: 'Clear local service pages and honest answers so Google, Maps and AI tools understand what you make or sell and which areas you actually serve.', href: '/seo-ai', color: '#F97316' },
];

const sataraNeeds = [
  { icon: Factory, title: 'MIDC engineering & manufacturing units', text: 'Satara MIDC suppliers sell to buyers who verify capability before they visit. A proper company website with products, machinery and enquiry form makes that check easy.' },
  { icon: Sprout, title: 'Sugar, dairy & agro businesses', text: 'Season businesses need pages that stay current: products, grades, packing, collection or dispatch areas and buyer enquiries from across Maharashtra.' },
  { icon: Landmark, title: 'Wai, Mahabaleshwar & Kaas travel stays', text: 'Rooms, packages and booking enquiries for weekend visitors who decide from search results, photos and reviews before they travel to the hills.' },
  { icon: Wheat, title: 'Strawberry, farm & food producers', text: 'Farm produce, processing and food brands need catalogue pages buyers can open on WhatsApp, with packing options and a direct rate enquiry route.' },
  { icon: GraduationCap, title: 'Classes, colleges & training institutes', text: 'Courses, batches, fees enquiry and admission forms in one place, so parents and students in Satara and Karad get clear answers without calling during class hours.' },
  { icon: Stethoscope, title: 'Clinics, hospitals & local services', text: 'Doctor, treatment, timing and location details with appointment enquiry — the information a patient checks before choosing between two nearby options.' },
];

const faqs = [
  ['Do you have an office in Satara?', 'VOOO LABS is an online studio serving Satara and businesses across Maharashtra. We do not claim a Satara office or address. We meet on call, video or WhatsApp, and you check every preview on your own phone before launch.'],
  ['Which Satara businesses do you build websites for?', 'New and small businesses: MIDC engineering and manufacturing units, sugar, dairy and agro businesses, hotels and farm stays, food producers, classes and institutes, clinics, shops and service companies that need clear enquiries from Google and WhatsApp.'],
  ['My customers are in Powai Naka, Sadar Bazar, Karad, Wai or Phaltan. Can one website cover them?', 'Yes. We build clear service and area information for the places you actually serve, without fake branch pages. That helps customers and Google understand your real service area.'],
  ['How much does a website for a Satara business cost?', 'Price depends on your pages and features, not on your pin code. First we understand your business, then we give a clear price and time in writing before work starts.'],
  ['Can you help my Satara business show on Google, Maps and AI search?', 'Yes. We set up clear service pages, Google information, structured answers and technical SEO, GEO and AEO. Ranking takes time and no honest company can promise a #1 rank.'],
  ['Who owns the website, domain and code?', 'You do. The domain, hosting and 100% of the source code stay in your name, with a proper bill for every payment and zero lock-in.'],
];

export default function SataraPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[15vw] font-black leading-none text-[#7C3AED]/[0.08] select-none pointer-events-none">SATARA</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#7C3AED]"><Search size={14} /> Online studio serving Satara</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Website company for Satara makers, farms and growing businesses.</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">From Satara MIDC units to sugar and dairy businesses, Wai and Mahabaleshwar stays, classes and clinics — Satara buyers and customers now search first and call later. VOOO LABS builds custom websites, enquiry portals, business software and Google &amp; AI visibility that turn that search into a call or WhatsApp enquiry.</p>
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
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Strong work still needs to be found first.</h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl leading-relaxed">A buyer, parent, patient or visitor in Satara rarely walks in first. They search, check products, timings and reviews, compare two or three options, then contact the one that answered clearly. If your services, area and contact are hard to find, the enquiry goes to the next result — even if your work is better.</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sataraNeeds.map((n, i) => (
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
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Services for Satara businesses</h2>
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
        <p className="mt-10 text-lg text-slate-600">Also serving <Link to="/website-company-in-pune" className="font-bold text-[#4285F4] underline underline-offset-4">Pune</Link>, <Link to="/website-company-in-mumbai" className="font-bold text-[#4285F4] underline underline-offset-4">Mumbai</Link>, <Link to="/website-company-in-nashik" className="font-bold text-[#4285F4] underline underline-offset-4">Nashik</Link> and <Link to="/website-company-in-kolhapur" className="font-bold text-[#4285F4] underline underline-offset-4">Kolhapur</Link> businesses.</p>
      </section>

      <section className="px-5 sm:px-10 pb-20 max-w-7xl mx-auto"><p className="text-lg text-slate-600">Planning a website budget? Read our <Link to="/guides/small-business-website-cost-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">small business website cost guide for Maharashtra</Link>. Also read: <Link to="/guides/website-vs-instagram-google-profile-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">website vs Instagram vs Google profile</Link>. Daily work on phones? See <Link to="/services/pwa-software" className="font-bold text-[#5B5BD6] underline underline-offset-4">PWA software</Link> or <Link to="/services/android-apps" className="font-bold text-[#4285F4] underline underline-offset-4">Android apps on Google Play</Link>.</p></section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Questions Satara businesses ask us</h2>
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

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Factory, GraduationCap, Grape, MessageCircle, Music, Search, Stethoscope, Wheat } from 'lucide-react';
import { whatsappLink } from '../content/company';

const services = [
  { title: 'Business Websites in Sangli', text: 'A clear, fast website for customers searching from Vishrambag to Miraj and Tasgaon — your products, rates enquiry, timings and one-tap WhatsApp or call, easy on any phone.', href: '/services/websites', color: '#4285F4' },
  { title: 'Rate, Order & Dealer Portals', text: 'Turmeric, raisin, sugar and goods enquiries with grade, packing, stock and dispatch status in one browser link, so buyers and dealers do not wait on calls.', href: '/services/web-apps', color: '#5B5BD6' },
  { title: 'CRM, Billing & Business Software', text: 'Enquiries, orders, stock, weighment, dispatch and GST bills in one simple system for your team, instead of registers and Excel files on different phones.', href: '/services/business-software', color: '#7C3AED' },
  { title: 'SEO, GEO & AEO for Sangli Searches', text: 'Clear local service pages and honest answers so Google, Maps and AI tools understand what you trade or make and which areas you actually serve.', href: '/seo-ai', color: '#F97316' },
];

const sangliNeeds = [
  { icon: Wheat, title: 'Turmeric traders & processors', text: 'Sangli turmeric buyers compare grade, polish, packing and rate before they call. A proper catalogue page with a direct rate enquiry makes that check easy from any state.' },
  { icon: Grape, title: 'Raisin, grape & agro exporters', text: 'Tasgaon raisins and grapes sell on quality and packing. Pages with varieties, sizes, season availability and buyer enquiry help traders reach beyond the local market.' },
  { icon: Factory, title: 'Kupwad MIDC & manufacturing units', text: 'Engineering and manufacturing suppliers are verified online before a visit. Products, capability and enquiry form on one website build that first trust.' },
  { icon: Music, title: 'Miraj musical instrument makers', text: 'Sitars, tanpuras and handmade instruments are searched by students and artists across India. Story, craft photos and enquiry route turn that search into an order.' },
  { icon: Stethoscope, title: 'Hospitals, clinics & local services', text: 'Miraj and Sangli patients check doctor, treatment, timing and location before choosing. Clear pages with appointment enquiry answer that in seconds.' },
  { icon: GraduationCap, title: 'Classes, colleges & institutes', text: 'Courses, batches, fees enquiry and admission forms in one place, so parents and students get clear answers without calling during class hours.' },
];

const faqs = [
  ['Do you have an office in Sangli?', 'VOOO LABS is an online studio serving Sangli and businesses across Maharashtra. We do not claim a Sangli office or address. We meet on call, video or WhatsApp, and you check every preview on your own phone before launch.'],
  ['Which Sangli businesses do you build websites for?', 'New and small businesses: turmeric traders and processors, raisin, grape and agro exporters, Kupwad MIDC manufacturing units, Miraj musical instrument makers, sugar and dairy businesses, hospitals and clinics, classes, shops and service companies that need clear enquiries from Google and WhatsApp.'],
  ['My customers are in Vishrambag, Miraj, Kupwad, Tasgaon or Vita. Can one website cover them?', 'Yes. We build clear service and area information for the places you actually serve, without fake branch pages. That helps customers and Google understand your real service area.'],
  ['How much does a website for a Sangli business cost?', 'Price depends on your pages and features, not on your pin code. First we understand your business, then we give a clear price and time in writing before work starts.'],
  ['Can you help my Sangli business show on Google, Maps and AI search?', 'Yes. We set up clear service pages, Google information, structured answers and technical SEO, GEO and AEO. Ranking takes time and no honest company can promise a #1 rank.'],
  ['Who owns the website, domain and code?', 'You do. The domain, hosting and 100% of the source code stay in your name, with a proper bill for every payment and zero lock-in.'],
];

export default function SangliPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[15vw] font-black leading-none text-[#F97316]/[0.08] select-none pointer-events-none">SANGLI</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#F97316]"><Search size={14} /> Online studio serving Sangli</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Website company for Sangli traders, makers and growing businesses.</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">From Sangli turmeric and Tasgaon raisins to Kupwad MIDC units, Miraj instruments, hospitals and classes — buyers and customers now search first and call later. VOOO LABS builds custom websites, enquiry portals, business software and Google &amp; AI visibility that turn that search into a call or WhatsApp enquiry.</p>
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
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Good produce still needs to be found first.</h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl leading-relaxed">A turmeric buyer, raisin trader, patient or parent in Sangli rarely walks in first. They search, check grade, products, timings and reviews, compare two or three options, then contact the one that answered clearly. If your products, area and contact are hard to find, the enquiry goes to the next result — even if your quality is better.</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sangliNeeds.map((n, i) => (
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
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Services for Sangli businesses</h2>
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
        <p className="mt-10 text-lg text-slate-600">Also serving <Link to="/website-company-in-pune" className="font-bold text-[#4285F4] underline underline-offset-4">Pune</Link>, <Link to="/website-company-in-mumbai" className="font-bold text-[#4285F4] underline underline-offset-4">Mumbai</Link>, <Link to="/website-company-in-nashik" className="font-bold text-[#4285F4] underline underline-offset-4">Nashik</Link>, <Link to="/website-company-in-kolhapur" className="font-bold text-[#4285F4] underline underline-offset-4">Kolhapur</Link> and <Link to="/website-company-in-satara" className="font-bold text-[#4285F4] underline underline-offset-4">Satara</Link> businesses.</p>
      </section>

      <section className="px-5 sm:px-10 pb-20 max-w-7xl mx-auto"><p className="text-lg text-slate-600">Planning a website budget? Read our <Link to="/guides/small-business-website-cost-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">small business website cost guide for Maharashtra</Link>. Also read: <Link to="/guides/website-vs-instagram-google-profile-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">website vs Instagram vs Google profile</Link>. Daily work on phones? See <Link to="/services/pwa-software" className="font-bold text-[#5B5BD6] underline underline-offset-4">PWA software</Link> or <Link to="/services/android-apps" className="font-bold text-[#4285F4] underline underline-offset-4">Android apps on Google Play</Link>.</p></section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Questions Sangli businesses ask us</h2>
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

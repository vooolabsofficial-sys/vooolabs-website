import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle, Search } from 'lucide-react';
import { whatsappLink } from '../content/company';

const costFactors = [
  ['Pages and content', 'A focused site with clear service pages costs less work than a large site with many products, locations or languages. Good photos, writing and product information also take time.'],
  ['Design quality', 'A copied template is quick. A design made around your business, your customers and your phone visitors needs more thought, testing and revision.'],
  ['Features', 'WhatsApp enquiry, maps and forms are simpler than online booking, payments, customer login, stock, reports or a full web app. Every feature should earn its place.'],
  ['Google and AI visibility', 'Clear headings, service pages, structured answers, speed and correct business information help Google and AI tools understand you. This is work, not a switch.'],
  ['Domain, hosting and tools', 'Domain, hosting, business email and paid tools are separate running costs. They should be in your name, at actual provider rates, so you are never locked in.'],
  ['Support after launch', 'Updates, backups, small changes and help when something breaks are real work. Ask what is included, what is charged, and how you will reach the team.'],
];

const websiteTypes = [
  ['Information website', 'Who you are, what you do, where you serve and how to contact you. Right for many new shops, clinics, classes and service businesses.'],
  ['Enquiry website', 'Service pages, proof of work, questions customers ask, WhatsApp and call buttons placed where a visitor is ready to act.'],
  ['Catalogue or booking website', 'Products, menus, courses, rooms or appointments presented clearly, with an enquiry or booking flow your team can actually handle.'],
  ['Web app or portal', 'Login, live status, receipts, reports or customer records. This is software, not just a website, and should be planned separately.'],
];

const checklist = [
  'What exactly is included: pages, features, writing, photos and revisions?',
  'Who owns the domain, hosting, code and business accounts?',
  'What will I pay every year, and to whom?',
  'Will I get a proper bill for every payment?',
  'How will customers contact me: call, WhatsApp, form or booking?',
  'What Google, Maps and AI-search setup is included?',
  'What support is included after launch, and what costs extra?',
  'Is the price and time confirmed in writing before work starts?',
];

const districts = [
  ['Pune', '/website-company-in-pune'], ['Mumbai', '/website-company-in-mumbai'],
  ['Nashik', '/website-company-in-nashik'], ['Kolhapur', '/website-company-in-kolhapur'],
  ['Satara', '/website-company-in-satara'], ['Sangli', '/website-company-in-sangli'],
  ['Solapur', '/website-company-in-solapur'],
];

const faqs = [
  ['How much does a small business website cost in Maharashtra?', 'There is no honest single price for every business. Cost depends on your pages, design, features, content and support. A clear quote should list what is included and confirm price and time in writing before work starts.'],
  ['Why do two website quotes differ so much?', 'They may not include the same work. One may be a copied template with no writing, Google setup or support. Another may include custom design, clear service pages, enquiry flow and handover. Compare the written scope, not only the final number.'],
  ['What yearly costs should I expect after launch?', 'Usually domain and hosting renewals, and business email or paid tools if you choose them. These should be in your name and charged at actual provider rates. Ask for the yearly list before you approve the project.'],
  ['Should a new business start with a big website?', 'Usually no. Start with the pages and enquiry flow your customers need today, done properly. Add booking, catalogue or software when real customer demand shows the need.'],
  ['Does a higher price guarantee Google ranking or enquiries?', 'No. Good structure, speed, clear services and correct business information improve your chance, but ranking and enquiries also depend on competition, reviews, demand and follow-up. No honest company can guarantee a #1 rank.'],
  ['What should I ask before paying an advance?', 'Ask for the written scope, price, time, yearly costs, ownership of domain and code, support terms and a proper bill. If these are unclear, pause and get them in writing first.'],
];

export default function WebsiteCostGuidePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[16vw] font-black leading-none text-[#F97316]/[0.07] select-none pointer-events-none">GUIDE</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#F97316]"><Search size={14} /> Guide for Maharashtra businesses</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">What does a small business website really cost?</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">A plain guide for shops, clinics, classes, suppliers and service businesses in Maharashtra: what you are paying for, what costs come every year, and the questions to ask before you pay anyone.</p>
          <p className="mt-5 text-slate-500 font-semibold">VOOO LABS · Updated 1 January 2027 · No price or ranking guarantee — only a clear way to compare quotes.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#4285F4] text-white font-bold px-7 py-4 rounded-full shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 transition"><MessageCircle size={20} /> Ask for a clear quote</a>
            <Link to="/services/websites" className="inline-flex items-center gap-2 bg-white border border-slate-200 font-bold px-7 py-4 rounded-full hover:border-[#4285F4] transition">Business websites <ArrowRight size={18} /></Link>
          </div>
        </motion.div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">The short answer</h2>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed">Your website price is the price of the work inside it: pages, design, features, content, Google setup and support. That is why a clinic in Nashik, a supplier in PCMC, a class in Kolhapur and a shop in Mumbai should not all receive the same copy-paste quote. First decide what your customer must do on the site — call, message, visit, book or buy — then pay only for what supports that action.</p>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Six things that decide the price</h2>
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {costFactors.map(([title, text], i) => (
            <motion.article key={title} initial={{ opacity: 1, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: i * 0.06 }} className="rounded-[2rem] bg-white p-8 border border-slate-100 shadow-sm">
              <span className="text-sm font-black text-[#F97316]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-2xl font-black">{title}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Start with the right size</h2>
          <div className="mt-12 divide-y divide-slate-200">
            {websiteTypes.map(([title, text]) => (
              <article key={title} className="py-7 grid md:grid-cols-[1fr_2fr] gap-3">
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-lg text-slate-600">Need login, billing or customer records? See <Link to="/services/web-apps" className="font-bold text-[#5B5BD6] underline underline-offset-4">web apps</Link> and <Link to="/services/business-software" className="font-bold text-[#7C3AED] underline underline-offset-4">business software</Link>. Need customers to find you first? See <Link to="/seo-ai" className="font-bold text-[#F97316] underline underline-offset-4">SEO, GEO &amp; AEO</Link>.</p>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Ask these before you pay</h2>
            <ul className="mt-10 space-y-4">
              {checklist.map((x) => <li key={x} className="flex gap-3 text-lg font-semibold text-slate-700"><Check className="text-[#4285F4] shrink-0 mt-1" size={20} />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-[#0A0F1E] text-white p-8 sm:p-10 self-start">
            <h2 className="text-3xl sm:text-4xl font-black">How VOOO LABS quotes</h2>
            <p className="mt-5 text-slate-300 leading-relaxed">We first understand your business, then share a clear price and time in writing before work starts. Proper bill for every payment, domain and 100% code in your name, and an online team serving Maharashtra. Timing is decided per project — never promised blindly.</p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-white text-[#0A0F1E] font-bold px-7 py-4 rounded-full"><MessageCircle size={20} /> Tell us your business</a>
          </div>
        </div>
        <p className="mt-16 text-lg text-slate-600">Not sure if you need a website at all? Read <Link to="/guides/website-vs-instagram-google-profile-maharashtra" className="font-bold text-[#4285F4] underline underline-offset-4">website vs Instagram vs Google profile</Link>. Serving businesses in {districts.map(([name, href], i) => <span key={name}>{i > 0 && (i === districts.length - 1 ? ' and ' : ', ')}<Link to={href} className="font-bold text-[#4285F4] underline underline-offset-4">{name}</Link></span>)} and across Maharashtra, online.</p>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Website cost questions, answered</h2>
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

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MapPin, MessageCircle, Search } from 'lucide-react';
import { whatsappLink } from '../content/company';

const comparison = [
  ['Instagram profile', 'Best for showing daily work, offers, reels and building familiarity. But reach depends on the platform, old posts get buried, and a customer who searches on Google may never see your services clearly.'],
  ['Google Business Profile', 'Best for “near me” searches, Maps, calls, directions and reviews. But space is limited, you cannot explain every service properly, and Google controls how your listing appears.'],
  ['Your own website', 'Your permanent address on the internet. Services, prices guidance, questions, proof, location served and enquiry buttons stay organised, searchable on Google and AI tools, and fully in your control.'],
];

const jobs = [
  ['Discovery', 'Instagram and Google help people notice you. Your website helps them understand and trust you before they call.'],
  ['Trust', 'Reviews on Google plus clear services, real information and a proper business presentation on your website answer doubts better than posts alone.'],
  ['Enquiries', 'WhatsApp, call and form buttons on the right service page catch customers when they are ready, not only when they see a reel.'],
  ['Control', 'A platform can change rules, reach or access. Your domain, website and customer enquiry flow remain yours when set up in your name.'],
  ['Search and AI', 'Clear service pages and answers help Google, Maps and AI assistants explain what you do, where you serve and how to contact you.'],
  ['Long term value', 'Posts fade in days. Useful website pages keep working, can be improved, and support every profile, visiting card and advertisement.'],
];

const order = [
  'First, claim and complete your Google Business Profile: correct name, category, hours, phone, photos and service area.',
  'Keep Instagram active with real work, clear bio, contact buttons and your website link.',
  'Build a focused website with service pages, questions customers ask, proof and WhatsApp enquiry.',
  'Connect all three: Google and Instagram point to the website, and the website points back to them.',
  'Ask happy customers for honest Google reviews and reply to every review politely.',
  'Check every month which calls, messages and searches actually came, then improve that page or profile.',
];

const districts = [
  ['Pune', '/website-company-in-pune'], ['Mumbai', '/website-company-in-mumbai'],
  ['Nashik', '/website-company-in-nashik'], ['Kolhapur', '/website-company-in-kolhapur'],
  ['Satara', '/website-company-in-satara'], ['Sangli', '/website-company-in-sangli'],
  ['Solapur', '/website-company-in-solapur'],
];

const faqs = [
  ['Is Instagram enough for a small business in Maharashtra?', 'For some very small or new businesses, Instagram is a good start. But it is weak for Google searches, detailed services and customers who want full information before calling. Most growing businesses need Instagram plus Google profile plus a website working together.'],
  ['Is a Google Business Profile enough without a website?', 'It helps local discovery, calls, directions and reviews. It does not replace service pages, detailed answers, catalogue, booking or enquiry flow. A website gives customers the full picture and gives Google and AI tools more correct information.'],
  ['What should a new business make first: website, Instagram or Google profile?', 'Start with a correct Google Business Profile and an active Instagram if your customers use it. Then build a focused website when you need trust, detailed services or steady enquiries. Do not spend on a big website before your basic information is correct everywhere.'],
  ['Can a website replace Instagram and Google Maps?', 'No. Each has a different job. Instagram shows daily activity, Google Maps helps nearby customers find and review you, and your website explains services and converts interest into enquiries. Together they work better than any one alone.'],
  ['Will a website guarantee more customers than Instagram?', 'No honest company can guarantee customers or a #1 rank. A clear website improves trust, search visibility and enquiry chances, but results also depend on your offer, reviews, competition, follow-up and consistency.'],
  ['What should I check before paying for a website?', 'Check the written scope, pages, enquiry flow, Google setup, yearly domain and hosting costs, ownership in your name, support and proper bill. Also read our website cost guide before comparing quotes.'],
];

export default function WebsiteVsSocialGuidePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[15vw] font-black leading-none text-[#4285F4]/[0.07] select-none pointer-events-none">GUIDE</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#4285F4]"><Search size={14} /> Guide for Maharashtra businesses</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Website vs Instagram vs Google profile: what does your business need?</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">A plain guide for shops, clinics, classes, salons, suppliers and service businesses in Maharashtra. The honest answer is not one or the other — each one does a different job.</p>
          <p className="mt-5 text-slate-500 font-semibold">VOOO LABS · Updated 1 January 2027 · No ranking or customer guarantee — only the right order to build in.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#4285F4] text-white font-bold px-7 py-4 rounded-full shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 transition"><MessageCircle size={20} /> Ask what fits your business</a>
            <Link to="/services/websites" className="inline-flex items-center gap-2 bg-white border border-slate-200 font-bold px-7 py-4 rounded-full hover:border-[#4285F4] transition">Business websites <ArrowRight size={18} /></Link>
          </div>
        </motion.div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">The short answer</h2>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed">Use Instagram to be seen daily, Google Business Profile to be found nearby, and your website to explain, build trust and receive enquiries. A clinic in Nashik, a salon in Pune, a supplier in Kolhapur or a class in Mumbai loses customers when only one of these is doing all the work.</p>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">What each one actually does</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {comparison.map(([title, text], i) => (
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
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Six jobs, divided properly</h2>
          <div className="mt-12 divide-y divide-slate-200">
            {jobs.map(([title, text]) => (
              <article key={title} className="py-7 grid md:grid-cols-[1fr_2fr] gap-3">
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-lg text-slate-600">Planning the budget? Read our <Link to="/guides/small-business-website-cost-maharashtra" className="font-bold text-[#F97316] underline underline-offset-4">small business website cost guide</Link>. Need customers to find you on Google and AI search? See <Link to="/seo-ai" className="font-bold text-[#4285F4] underline underline-offset-4">SEO, GEO &amp; AEO</Link> and <Link to="/seo-ai/google-maps" className="font-bold text-[#5B5BD6] underline underline-offset-4">Google Maps setup</Link>.</p>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Build in this order</h2>
            <ul className="mt-10 space-y-4">
              {order.map((x) => <li key={x} className="flex gap-3 text-lg font-semibold text-slate-700"><Check className="text-[#4285F4] shrink-0 mt-1" size={20} />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-[#0A0F1E] text-white p-8 sm:p-10 self-start">
            <MapPin className="text-[#F97316]" size={32} />
            <h2 className="mt-4 text-3xl sm:text-4xl font-black">One business, one clear identity</h2>
            <p className="mt-5 text-slate-300 leading-relaxed">Same business name, phone, services and service area on Google, Instagram and your website. That consistency helps customers and AI tools trust that all three belong to the same real business. VOOO LABS is an online studio serving Maharashtra, with a proper bill for every payment.</p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-white text-[#0A0F1E] font-bold px-7 py-4 rounded-full"><MessageCircle size={20} /> Tell us your business</a>
          </div>
        </div>
        <p className="mt-16 text-lg text-slate-600">Serving businesses in {districts.map(([name, href], i) => <span key={name}>{i > 0 && (i === districts.length - 1 ? ' and ' : ', ')}<Link to={href} className="font-bold text-[#4285F4] underline underline-offset-4">{name}</Link></span>)} and across Maharashtra, online.</p>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Website vs profile questions, answered</h2>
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

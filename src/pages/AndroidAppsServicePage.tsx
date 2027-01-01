import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MapPin, MessageCircle, Smartphone } from 'lucide-react';
import { whatsappLink } from '../content/company';

const uses = [
  ['Classes & institutes', 'Students and parents check batches, fees, notices and receipts in your own Android app, with push reminders before fee dates and class changes.'],
  ['Clinics & hospitals', 'Appointment booking, visit status, reports and receipts on the patient phone, so the front desk answers fewer repeat calls.'],
  ['Shops, dealers & distributors', 'Catalogue, ordering, stock and dispatch status for dealers and retailers, with role-wise screens for owner, staff and dealer.'],
  ['Field, sales & delivery teams', 'Visits, orders, photos, location check-in and signatures from the road, with offline cache when the network drops between stops.'],
  ['Gyms, societies & clubs', 'Members see dues, bookings, notices and receipts themselves, and get a push notification instead of a missed WhatsApp forward.'],
  ['Factories & service teams', 'Job cards, stage updates, quality photos and service visits in simple screens, with camera and QR/barcode scanning built in.'],
];

const included = [
  'Android app published on Google Play under your own developer account — the app stays in your name',
  'Push notifications for orders, fees, booking, payment and status updates',
  'Login with roles: owner, staff, customer or dealer each see only their screens',
  'Camera, QR / barcode scan, photo upload and PDF receipts where your work needs it',
  'Offline cache and draft protection, so weak network does not lose entered work',
  'Privacy policy and data-deletion pages prepared for the Play Store listing',
  'Excel / CSV export and scheduled backup, with data in your name and a proper bill',
  'Play Store submission support, including the testing steps Google asks for',
];

const districts = [
  ['Pune', '/website-company-in-pune'], ['Mumbai', '/website-company-in-mumbai'],
  ['Nashik', '/website-company-in-nashik'], ['Kolhapur', '/website-company-in-kolhapur'],
  ['Satara', '/website-company-in-satara'], ['Sangli', '/website-company-in-sangli'],
  ['Solapur', '/website-company-in-solapur'],
];

const faqs = [
  ['Do you build apps for every phone platform?', 'Our Android Apps service is for Android phones, published on Google Play. Other mobile platforms are not included in this service. If your customers mainly need one link without a download, ask us about PWA software instead.'],
  ['Android app or PWA — which should my business choose?', 'Choose an Android app when you want a Play Store presence, push notifications and deep phone features like camera and QR scanning. Choose a PWA when one link for staff and customers and faster updates matter most. We will tell you honestly which fits your work.'],
  ['Whose name is the Play Store account in?', 'Yours. The Google Play developer account is created in your business name, so the app, ratings and users stay with you. We guide the setup and prepare the listing, screenshots, privacy policy and data-deletion pages.'],
  ['How long does Google Play approval take?', 'Google reviews every new app, and personal developer accounts also need a closed test with testers before public release. We plan these steps into the schedule and tell you the expected time in writing before work starts. No approval date is guaranteed by Google or by us.'],
  ['Can the app work with weak internet?', 'Common screens can open from cache and entered work can be saved as a draft, then sync when the network returns. Live data like stock or payment status still needs internet to be correct, so each screen is designed honestly for weak-network use.'],
  ['How are price and time decided?', 'After we see your workflow and screens on one call. You get the scope, price and time in writing before work starts, with a proper bill. No fixed-time or download guarantee is made for every project.'],
];

export default function AndroidAppsServicePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#F5F6FE] min-h-screen text-[#0A0F1E] overflow-x-clip">
      <section className="relative px-5 sm:px-10 pt-32 sm:pt-40 pb-20 max-w-7xl mx-auto">
        <div aria-hidden className="absolute -top-10 right-0 text-[13vw] font-black leading-none text-[#4285F4]/[0.07] select-none pointer-events-none">ANDROID</div>
        <motion.div initial={{ opacity: 1, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#4285F4]"><Smartphone size={14} /> Android apps for Maharashtra businesses</span>
          <h1 className="mt-7 text-5xl sm:text-7xl font-black leading-[1.02] tracking-tight">Your business app on Google Play, in your name.</h1>
          <p className="mt-7 text-lg sm:text-2xl leading-relaxed text-slate-600 max-w-3xl">Customers, students, dealers and staff open your own Android app for orders, fees, booking and status — with push notifications that reach the phone, not a chat thread.</p>
          <p className="mt-5 text-slate-500 font-semibold">VOOO LABS · Online studio serving Maharashtra · Android and Google Play only · Price and time decided after we see your workflow, in writing before work starts.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#4285F4] text-white font-bold px-7 py-4 rounded-full shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 transition"><MessageCircle size={20} /> Tell us your app idea</a>
            <Link to="/services/pwa-software" className="inline-flex items-center gap-2 bg-white border border-slate-200 font-bold px-7 py-4 rounded-full hover:border-[#4285F4] transition">PWA software instead <ArrowRight size={18} /></Link>
          </div>
        </motion.div>
      </section>

      <section className="px-5 sm:px-10 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">When an app earns its place on the phone</h2>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed">An app is worth building when customers or staff come back every week: checking fees, placing repeat orders, booking visits or updating job status. Then your icon on their home screen and a timely push notification beat fifty WhatsApp forwards — and the Play Store listing itself builds trust before the first call.</p>
        </div>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Where Android apps earn their keep</h2>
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
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Built for Google Play, owned by you</h2>
            <ul className="mt-10 space-y-4">
              {included.map((x) => <li key={x} className="flex gap-3 text-lg font-semibold text-slate-700"><Check className="text-[#4285F4] shrink-0 mt-1" size={20} />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-[#0A0F1E] text-white p-8 sm:p-10 self-start">
            <MapPin className="text-[#F97316]" size={32} />
            <h2 className="mt-4 text-3xl sm:text-4xl font-black">Start with the core screens</h2>
            <p className="mt-5 text-slate-300 leading-relaxed">Do not build every feature on day one. Start with the screens your customers use weekly, publish on Google Play under your own account, learn from real users, then grow. VOOO LABS is an online studio serving Maharashtra, with a proper bill for every payment.</p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-white text-[#0A0F1E] font-bold px-7 py-4 rounded-full"><MessageCircle size={20} /> Start with core screens</a>
          </div>
        </div>
        <p className="mt-16 text-lg text-slate-600">No download needed for your users? See <Link to="/services/pwa-software" className="font-bold text-[#5B5BD6] underline underline-offset-4">PWA software</Link>. Need customer login in the browser? See <Link to="/services/web-apps" className="font-bold text-[#5B5BD6] underline underline-offset-4">web apps &amp; portals</Link>. Serving businesses in {districts.map(([name, href], i) => <span key={name}>{i > 0 && (i === districts.length - 1 ? ' and ' : ', ')}<Link to={href} className="font-bold text-[#4285F4] underline underline-offset-4">{name}</Link></span>)} and across Maharashtra, online.</p>
      </section>

      <section className="px-5 sm:px-10 py-20 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight">Android app questions, answered</h2>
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

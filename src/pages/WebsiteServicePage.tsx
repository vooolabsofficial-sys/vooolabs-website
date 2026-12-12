import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  Minus 
} from 'lucide-react';
import { COMPANY } from '../content/company';
import LiquidButton from '../components/shared/LiquidButton';
import { DuotoneCheckIcon } from '../components/shared/StudioIcons';
import WebsiteLeadSignalVisualizer from '../components/services/WebsiteLeadSignalVisualizer';
import ServiceMiniFaq from '../components/services/ServiceMiniFaq';

const EASING = [0.22, 1, 0.36, 1] as const;

const CAPABILITIES = [
  {
    num: '01',
    title: 'Custom, Production-Ready Architecture',
    desc: 'Engineered from scratch around your offerings and buyer journey—never cloned from heavy templates.',
  },
  {
    num: '02',
    title: 'Fast Mobile Performance',
    desc: 'Lightweight frontend code built to open smoothly even on slow 4G/5G mobile internet.',
  },
  {
    num: '03',
    title: 'Built-In Google SEO, GEO & AEO',
    desc: 'Semantic HTML, metadata, JSON-LD @graph, and llms.txt readiness baked in so Google, Maps, ChatGPT, and Perplexity find and cite you.',
  },
  {
    num: '04',
    title: 'Direct WhatsApp Lead Source Tracking',
    desc: 'See which Google search, map, or ad page brought every WhatsApp or phone inquiry—with zero long forms.',
  },
  {
    num: '05',
    title: 'WhatsApp, Maps & Rich Social Previews',
    desc: '1-tap department WhatsApp routing, Google Maps integration, and clean OpenGraph link cards.',
  },
  {
    num: '06',
    title: 'Self-Service Content & PDF Brochure Updates',
    desc: 'Update product catalogs, company profile PDFs, and notices cleanly without breaking the design.',
  },
  {
    num: '07',
    title: 'Complete Domain, DNS, SSL & Cloud Setup',
    desc: 'Domain configuration, secure DNS routing, HTTPS certificates, and 24/7 cloud hosting handled end-to-end.',
  },
  {
    num: '08',
    title: '24/7 Uptime & Full IP Transfer',
    desc: 'Continuous cloud uptime monitoring, 30-day post-launch support, and full GitHub source code in your company name.',
  },
];

const COMPARISONS = [
  {
    dimension: 'Code & Mobile Speed',
    traditional: 'Heavy page-builder themes and bloated plugins that lag on mobile connections.',
    vooo: 'Custom, lightweight code engineered for fast mobile loading speed.',
  },
  {
    dimension: 'Search & AI Discovery',
    traditional: 'Basic meta tags added as an afterthought; invisible to AI search.',
    vooo: 'Built-in Technical SEO and structured JSON-LD schema for Google, Maps & AI.',
  },
  {
    dimension: 'Lead Attribution',
    traditional: 'Generic "Contact Us" forms with no clue which page or campaign worked.',
    vooo: 'Form-free visitor source attribution routed directly to WhatsApp & direct phone calls.',
  },
  {
    dimension: 'Ownership & Continuity',
    traditional: 'Locked inside proprietary agency accounts or shared hosting traps.',
    vooo: '100% source code, GitHub repository, domain & cloud control in your name.',
  },
];

const SECTORS = [
  {
    title: 'Manufacturing & Industrial B2B',
    desc: 'Product specifications, downloadable PDF catalogs, and direct bulk-inquiry routing.',
  },
  {
    title: 'Hospitals, Clinics & Diagnostics',
    desc: 'Doctor schedules, department clarity, Google Maps authority, and instant patient WhatsApp booking.',
  },
  {
    title: 'Institutes, Colleges & Academies',
    desc: 'Program architecture, admission inquiries, brochure downloads, and parent/student trust.',
  },
  {
    title: 'Real Estate & Commercial Brands',
    desc: 'Project walkthroughs, floor-plan brochures, location advantages, and high-intent site-visit leads.',
  },
];

export default function WebsiteServicePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappMessage = encodeURIComponent(
    'Hello VOOO LABS, I want to discuss a custom Business Website for my company.'
  );

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      
      {/* ══════════════════════════════════════════════════════
          SECTION 1: ASYMMETRIC EDITORIAL HERO + GSAP VISUALIZER
         ══════════════════════════════════════════════════════ */}
      <section 
        className="pt-32 sm:pt-36 pb-16 bg-white border-b border-slate-200/80 relative overflow-hidden text-left"
        aria-label="01 Business Websites Overview"
      >
        {/* SUBTLE AMBIENT STUDIO GLOW */}
        <div 
          className="absolute top-0 left-1/3 w-[550px] h-[550px] rounded-full bg-blue-500/[0.04] blur-[140px] pointer-events-none z-0" 
          aria-hidden="true" 
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          
          {/* BREADCRUMB BACK LINK */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASING }}
            className="mb-6"
          >
            <Link 
              to="/services" 
              className="text-sm font-medium text-slate-500 hover:text-slate-950 inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft size={15} />
              <span>All Services</span>
            </Link>
          </motion.div>

          {/* 12-COLUMN ASYMMETRIC SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            
            {/* LEFT COLUMN (lg:col-span-6): EDITORIAL HEADLINE & VALUE */}
            <div className="lg:col-span-6">
              {/* STUDIO PHILOSOPHY TAG */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.04, ease: EASING }}
                className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-tight mb-3 select-none"
              >
                <span className="font-bold text-slate-950">Fast on mobile,</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" aria-hidden="true" />
                <span className="font-medium text-slate-600">built to</span>
                <span className="font-extrabold text-blue-600">convert.</span>
              </motion.div>

              {/* EYEBROW */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASING }}
              >
                <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
                  01 / BUSINESS WEBSITES
                </span>
              </motion.div>

              {/* H1 HEADLINE */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: EASING }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.12] max-w-2xl"
              >
                <span>Websites Engineered to</span> <br className="hidden sm:inline" />
                <span className="shimmer-text">Turn Visitors into Direct Inquiries.</span>
              </motion.h1>

              {/* TIGHT SCANNABLE SUBHEADLINE */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.20, ease: EASING }}
                className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-xl"
              >
                A custom business website is a fast, search-ready platform engineered from scratch around your buyers—never a bloated template. We build flagship sites with built-in Google SEO, GEO &amp; AEO visibility, direct WhatsApp tracking, and 2–3 week delivery.
              </motion.p>

              {/* ACTION ROW */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: EASING }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <LiquidButton
                  to="/contact?service=websites"
                  variant="primary"
                  rounded="pill"
                  size="lg"
                  magnetic={true}
                >
                  <span>Discuss Your Website</span>
                  <ArrowRight size={16} />
                </LiquidButton>

                <LiquidButton
                  href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  variant="whatsapp"
                  rounded="pill"
                  size="lg"
                  magnetic={true}
                >
                  <span>Discuss on WhatsApp</span>
                  <ArrowUpRight size={16} />
                </LiquidButton>
              </motion.div>
            </div>

            {/* RIGHT COLUMN (lg:col-span-6): GSAP VISITOR-TO-WHATSAPP VISUALIZER */}
            <div className="lg:col-span-6 w-full pt-4 lg:pt-0">
              <WebsiteLeadSignalVisualizer />
            </div>

          </div>

        </div>
      </section>


      {/* ══════════════════════════════════════════════════════
          SECTION 2: 8-POINT ARCHITECTURAL CAPABILITIES GRID
         ══════════════════════════════════════════════════════ */}
      <section 
        className="py-16 sm:py-20 bg-white text-left"
        aria-label="Everything Included in VOOO LABS Website Architecture"
      >
        <div className="max-w-6xl mx-auto px-6">
          <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
            EVERYTHING INCLUDED IN YOUR WEBSITE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight max-w-2xl">
            Built End-to-End—From Code Architecture to Domain, Cloud & Support.
          </h2>

          {/* 8-ITEM 2-COLUMN OPEN HAIRLINE GRID (1 BOLD TITLE + 1 CRISP SENTENCE) */}
          <div className="mt-10 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-2 divide-y divide-slate-200/80">
            {CAPABILITIES.map((item, idx) => (
              <div 
                key={item.num}
                className={`py-6 md:px-6 ${
                  idx % 2 === 0 ? 'md:pl-0' : 'md:pr-0 md:border-l md:border-slate-200/80'
                } flex flex-col justify-start`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs font-bold text-blue-600">
                    {item.num}
                  </span>
                  <DuotoneCheckIcon size={16} accentColor="#4285F4" />
                  <h3 className="text-base font-bold text-slate-950 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════
          SECTION 3: DARK CONTRAST COMPARISON BAND
         ══════════════════════════════════════════════════════ */}
      <section 
        className="bg-[#0A0F1E] text-white py-16 sm:py-20 relative overflow-hidden select-none border-t border-slate-800 text-left"
        aria-label="Why Serious Companies Move Beyond Template Websites"
      >
        {/* AMBIENT GLOW BACKDROP */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-widest block mb-2.5">
            THE ARCHITECTURAL DIFFERENCE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Why Serious Companies Move Beyond Template Websites.
          </h2>

          {/* 4 CRISP HAIRLINE COMPARISON ROWS */}
          <div className="mt-10 border-t border-white/15 divide-y divide-white/15">
            {/* TABLE HEADER */}
            <div className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <div className="md:col-span-3">Dimension</div>
              <div className="md:col-span-4">Typical Brochure Website</div>
              <div className="md:col-span-5 text-blue-400 font-bold">VOOO LABS Engineered System</div>
            </div>

            {/* ROWS */}
            {COMPARISONS.map((row, idx) => (
              <div 
                key={idx} 
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-white/[0.02] transition-colors"
              >
                <div className="md:col-span-3 font-bold text-sm sm:text-base text-white leading-snug">
                  {row.dimension}
                </div>
                <div className="md:col-span-4 text-xs sm:text-sm text-slate-400 leading-relaxed flex items-start gap-2">
                  <Minus size={15} className="text-slate-500 shrink-0 mt-0.5" />
                  <span>{row.traditional}</span>
                </div>
                <div className="md:col-span-5 text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-2 font-medium">
                  <Check size={16} className="text-blue-400 shrink-0 mt-0.5" />
                  <span>{row.vooo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════
          SECTION 4: HIGH-TRUST SECTORS + NEXT-SYSTEM BRIDGE
         ══════════════════════════════════════════════════════ */}
      <section 
        className="bg-[#F8F9FC] border-t border-slate-200/80 py-16 sm:py-20 select-none text-left relative overflow-hidden"
        aria-label="Built for High-Trust Commercial Sectors"
      >
        {/* TOP 2PX STUDIO BRAND PROGRESS LINE */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, ease: EASING }}
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 origin-left z-10"
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto px-6">
          <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
            BUILT FOR HIGH-TRUST SECTORS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
            Engineered for the Real Commercial Demands of Your Sector.
          </h2>

          {/* 4 OPEN COLUMNS */}
          <div className="mt-8 border-y border-slate-200/80 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 grid grid-cols-1 md:grid-cols-4">
            {SECTORS.map((sector, idx) => (
              <div 
                key={idx}
                className="py-6 md:py-7 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-start"
              >
                <span className="font-mono text-xs font-bold text-blue-600 mb-2 tracking-wider">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-slate-950 mb-2 leading-snug">
                  {sector.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {sector.desc}
                </p>
              </div>
            ))}
          </div>

          {/* NEXT-SYSTEM BRIDGE */}
          <div className="mt-10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200/80">
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Need client logins, student dashboards, or self-service bookings on top of your website?
            </p>
            <Link 
              to="/services/web-apps" 
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Explore 02 Custom Web Apps & Portals</span>
              <ArrowRight size={15} />
            </Link>
          </div>

        </div>
      </section>


      <ServiceMiniFaq routePath="/services/websites" />

      {/* ══════════════════════════════════════════════════════
          SECTION 5: CLOSING CONVERSION BAND
         ══════════════════════════════════════════════════════ */}
      <section 
        className="bg-[#0A0F1E] text-white py-16 sm:py-24 px-6 relative overflow-hidden select-none border-t border-slate-800 text-left"
        aria-label="Start Your Business Website Project"
      >
        {/* AMBIENT GLOW BACKDROP */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            {/* STUDIO PHILOSOPHY TAG */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-tight mb-3 select-none">
              <span className="font-bold text-white">Zero template bloat,</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" aria-hidden="true" />
              <span className="font-medium text-slate-300">100% code</span>
              <span className="font-extrabold text-blue-400">ownership.</span>
            </div>

            <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-widest block mb-2">
              NEXT STEPS FOR YOUR BUSINESS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight max-w-2xl">
              Ready to Build a Website That <br className="hidden sm:inline" />
              <span className="shimmer-text">Actively Brings Qualified Inquiries?</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <LiquidButton
              to="/contact?service=websites"
              variant="white"
              rounded="pill"
              size="lg"
              magnetic={true}
              className="whitespace-nowrap"
            >
              <span>Discuss Your Website</span>
              <ArrowRight size={16} />
            </LiquidButton>

            <Link
              to="/services"
              className="text-sm font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors px-2 py-2"
            >
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  Check,
  Copy,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { COMPANY, FOUNDER, LOCATION, RESPONSE_COPY } from '../content/company';
import LiquidButton from '../components/shared/LiquidButton';

type ServiceCategory =
  | 'Business Website'
  | 'Custom Web App'
  | 'Business Software'
  | 'Google SEO, GEO, AEO & Ads'
  | 'Other / Not Sure Yet';

const SERVICE_PILLS: ServiceCategory[] = [
  'Business Website',
  'Custom Web App',
  'Business Software',
  'Google SEO, GEO, AEO & Ads',
  'Other / Not Sure Yet',
];

const BUDGET_PILLS = [
  'Under ₹25k',
  '₹25k – ₹75k',
  '₹75k – ₹2L+',
  'Scope First / Not Sure',
] as const;

type BudgetRange = (typeof BUDGET_PILLS)[number];

const CONTACT_FAQS = [
  {
    q: "How does VOOO LABS' 40%-30%-30% milestone schedule work?",
    a: 'Every custom build starts with a 40% advance to design and deploy an interactive Live Frontend Prototype on private staging for UI/UX sign-off. Milestone 2 (30%) covers backend APIs and databases. Milestone 3 (30%) covers QA, production launch, and full private GitHub handover.',
  },
  {
    q: 'Who owns the source code, domain, and cloud hosting accounts?',
    a: 'You hold 100% legal ownership and copyright of all custom source code, database schemas, domains, and cloud infrastructure in your corporate name with zero recurring license lock-in.',
  },
  {
    q: 'Does VOOO LABS provide GEO and AEO along with Google SEO?',
    a: 'Yes. Alongside Technical Google SEO and Google Maps Local SEO, we engineer Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) with JSON-LD @graph schemas, llms.txt documentation, and structured answers so ChatGPT, Perplexity, Claude, and Google AI Overviews cite your business.',
  },
  {
    q: 'What are typical delivery timelines and post-launch support terms?',
    a: 'Business Websites typically take 2–3 weeks, Custom Web Apps take 4–6 weeks, and Custom Business Software takes 6–10 weeks in phased rollouts. Every launch includes a 30-day complimentary bug-fix support window so your team settles in smoothly.',
  },
  {
    q: 'Who will work directly on my project?',
    a: `You collaborate directly with ${FOUNDER.name} (${FOUNDER.role}) across ${LOCATION.hubs.join(', ')}—with zero sales middlemen and mutual NDA protection.`,
  },
];

export default function ContactPage() {
  const location = useLocation();

  const getInitialService = (): ServiceCategory => {
    const stateService = (location.state as { selectedService?: string })?.selectedService;
    if (stateService) {
      if (stateService.includes('Website')) return 'Business Website';
      if (stateService.includes('Web App') || stateService.includes('Portal')) return 'Custom Web App';
      if (stateService.includes('Software')) return 'Business Software';
      if (
        stateService.includes('SEO') ||
        stateService.includes('GEO') ||
        stateService.includes('AEO') ||
        stateService.includes('Search') ||
        stateService.includes('Ads')
      ) {
        return 'Google SEO, GEO, AEO & Ads';
      }
    }
    const params = new URLSearchParams(location.search);
    const query = params.get('service');
    if (query === 'websites') return 'Business Website';
    if (query === 'web-apps') return 'Custom Web App';
    if (query === 'software') return 'Business Software';
    if (query === 'seo-ai' || query === 'ai-growth' || query === 'seo') return 'Google SEO, GEO, AEO & Ads';
    return 'Business Website';
  };

  const [selectedService, setSelectedService] = useState<ServiceCategory>(getInitialService);
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange>('Scope First / Not Sure');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(COMPANY.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const directWhatsAppUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hello Vrushabh, I would like to discuss ${selectedService} for our business.`
  )}`;

  const formattedInquiryBody = `Hello Vrushabh (VOOO LABS),

I would like to discuss a project:
• Service: ${selectedService}
• Estimated Budget: ${selectedBudget}
• Name: ${name.trim()}
• Phone / WhatsApp: ${phone.trim()}
${email.trim() ? `• Work Email: ${email.trim()}\n` : ''}${company.trim() ? `• Business / Entity: ${company.trim()}\n` : ''}${details.trim() ? `• Project Details: ${details.trim()}\n` : ''}
Looking forward to discussing scope and next steps.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(formattedInquiryBody)}`;
    setLastWaUrl(waUrl);
    setIsSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${selectedService} — ${company.trim() || name.trim() || 'VOOO LABS'}`
  )}&body=${encodeURIComponent(formattedInquiryBody)}`;

  return (
    <div ref={pageRef} className="page-wrap min-h-screen bg-white text-slate-900 pt-32 sm:pt-40 pb-24 relative overflow-hidden">
      {/* 2PX STUDIO BRAND PROGRESS GRADIENT LINE */}
      <div
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 origin-left z-20"
        aria-hidden="true"
      />

      {/* SUBTLE AMBIENT STUDIO GLOW */}
      <div
        className="absolute top-0 left-1/3 w-[650px] h-[650px] rounded-full bg-blue-500/[0.03] blur-[150px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* ══════════════════════════════════════════════════════
            1. SIMPLE, WELCOMING HEADER
           ══════════════════════════════════════════════════════ */}
        <header className="contact-reveal max-w-3xl pb-12 border-b border-slate-200/80 text-left">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-tight mb-3">
            <span className="font-bold text-slate-950">Direct engineer access,</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" aria-hidden="true" />
            <span className="font-medium text-slate-600">transparent</span>
            <span className="font-extrabold text-blue-600">collaboration.</span>
          </div>

          <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2.5">
            CONTACT VOOO LABS · DIRECT STUDIO DESK
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.12]">
            <span>Let’s Talk About</span>{' '}
            <span className="shimmer-text">Your Project.</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {RESPONSE_COPY}
          </p>
        </header>

        {/* ══════════════════════════════════════════════════════
            2. CLEAN 12-COLUMN SPLIT
           ══════════════════════════════════════════════════════ */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
          {/* LEFT COLUMN: DIRECT CONTACT INFORMATION (lg:col-span-5) */}
          <aside className="contact-reveal lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-slate-200/90 bg-[#F8F9FC] p-6 space-y-4 shadow-2xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Direct WhatsApp Desk</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Prefer a quick conversation? Message us directly on WhatsApp and share what you want to build.
              </p>
              <div>
                <LiquidButton
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  rounded="pill"
                  size="md"
                  magnetic={true}
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight size={14} />
                </LiquidButton>
              </div>
            </div>

            <div className="divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
              <div className="py-4 space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  DIRECT EMAIL
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 font-semibold text-slate-950 hover:text-blue-600 transition-colors truncate"
                  >
                    {COMPANY.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-[34px] py-2 sm:py-1.5 rounded-md text-xs font-mono font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-900 hover:bg-slate-50 hover:text-slate-950 transition-colors cursor-pointer shrink-0"
                    title="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={12} className="text-emerald-600" />
                        <span className="text-emerald-700 font-bold">Copied ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-4 space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  STUDIO HUBS
                </span>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <MapPin size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">
                    Pune · Nashik · Satara · Kolhapur, Maharashtra
                  </span>
                </div>
              </div>

              <div className="py-4 space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  DESK HOURS
                </span>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <Clock size={16} className="text-purple-600 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">
                    Monday – Saturday · 10:00 AM – 7:00 PM IST
                  </span>
                </div>
              </div>

              <div className="py-4 space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  TRANSPARENCY COMMITMENT
                </span>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed text-xs">
                    Direct Founder Scoping · Milestone Delivery · 30-Day Launch Support
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: CONTACT FORM CARD (lg:col-span-7) */}
          <div className="contact-reveal lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. SERVICE SELECTION PILLS */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-slate-950 block">
                      What are you looking to build?
                    </label>
                    <span className="font-mono text-[11px] text-slate-600 uppercase tracking-wider font-medium">
                      Select One
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_PILLS.map((pill) => {
                      const isSelected = selectedService === pill;
                      return (
                        <button
                          key={pill}
                          type="button"
                          onClick={() => setSelectedService(pill)}
                          className={`px-3.5 py-2.5 min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer border ${
                            isSelected
                              ? 'bg-[#0A0F1E] text-white border-[#0A0F1E] shadow-sm'
                              : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900 hover:bg-[#F8F9FC] hover:text-slate-950 shadow-2xs'
                          }`}
                        >
                          {pill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. ESTIMATED BUDGET RANGE */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 block">
                      Estimated Budget Band <span className="text-slate-600 font-normal">(Optional)</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_PILLS.map((budget) => {
                      const isSelected = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setSelectedBudget(budget)}
                          className={`px-3 py-2 min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer border ${
                            isSelected
                              ? 'bg-[#0A0F1E] text-white border-[#0A0F1E] shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-900 hover:bg-[#F8F9FC]'
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. FORM FIELDS */}
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-bold text-slate-900 block">
                        Your Name <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-slate-950 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-xs font-bold text-slate-900 block">
                        Phone / WhatsApp Number <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-slate-950 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 focus:outline-none transition-all font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-bold text-slate-900 block">
                        Work Email <span className="text-slate-600 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-slate-950 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-company" className="text-xs font-bold text-slate-900 block">
                        Company / Business Name <span className="text-slate-600 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your business name"
                        className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-slate-950 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-details" className="text-xs font-bold text-slate-900 block">
                      Project Details <span className="text-slate-600 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us briefly about your website, web portal, software, or SEO/GEO/AEO goals..."
                      className="w-full rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-slate-950 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 focus:outline-none transition-all resize-y leading-relaxed"
                    />
                  </div>
                </div>

                {/* 4. SUBMIT ACTION & CONFIRMATION */}
                <div className="space-y-3 pt-2">
                  <LiquidButton
                    type="submit"
                    variant="primary"
                    rounded="pill"
                    size="lg"
                    magnetic={true}
                    className="w-full justify-center text-center"
                  >
                    <span>Send Message via WhatsApp</span>
                    <ArrowRight size={16} />
                  </LiquidButton>

                  <div className="text-center pt-1">
                    <a
                      href={mailtoUrl}
                      className="text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors inline-flex items-center justify-center min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-0"
                    >
                      Or send via Email instead →
                    </a>
                  </div>

                  {isSubmitted && (
                    <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                        <span className="font-medium">Message prepared — WhatsApp should open automatically.</span>
                      </div>
                      {lastWaUrl && (
                        <a
                          href={lastWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-emerald-700 hover:text-emerald-800 underline shrink-0"
                        >
                          Click to open WhatsApp →
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            3. COMMON QUESTIONS ACCORDION (MATCHES FAQPAGE SCHEMA)
           ══════════════════════════════════════════════════════ */}
        <section className="contact-reveal mt-16 pt-14 border-t border-slate-200/80 text-left" aria-label="Frequently Asked Questions">
          <div className="max-w-3xl mb-8">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Common Questions, Answered.
            </h2>
          </div>

          <div className="space-y-3">
            {CONTACT_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen ? 'border-slate-900 bg-white shadow-xs' : 'border-slate-200/90 bg-[#F8F9FC] hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="font-mono text-xs font-bold text-blue-600 mt-0.5">0{idx + 1}</span>
                      <h3 className="font-bold text-sm sm:text-base text-slate-950 leading-snug">{item.q}</h3>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-slate-950' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 border-t border-slate-100">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3.5">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

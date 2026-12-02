import { Link } from 'react-router-dom';
import { openStudioAi } from '../../content/studioAiData';
import { BRAND_LOGO } from '../../content/brandTokens';
import {
  COMPANY,
  LOCATION,
  SOCIALS,
  FOUNDER,
  whatsappLink,
  copyrightLine,
} from '../../content/company';

const STUDIO_EMAIL = COMPANY.email;

export default function Footer() {
  return (
    <footer 
      className="w-full bg-[#05070E] text-white border-t border-white/[0.08] relative overflow-hidden"
      role="contentinfo"
      aria-label="VOOO LABS Studio Footer"
    >
      {/* SUBTLE AMBIENT TOP RADIAL GLOW */}
      <div 
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(66,133,244,0.08),transparent_65%)] blur-[100px]" 
        aria-hidden="true" 
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 sm:pt-20 pb-4 z-10">
        
        {/* 12-COLUMN ARCHITECTURAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-10">
          
          {/* COLUMN 1: BRAND IDENTITY & STUDIO TELEMETRY (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center group" aria-label="VOOO LABS Home">
              <img
                src={BRAND_LOGO.webPath}
                alt={BRAND_LOGO.alt}
                width={BRAND_LOGO.width}
                height={BRAND_LOGO.height}
                loading="lazy"
                decoding="async"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>

            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              Custom business websites, portals, internal software, and Google SEO, GEO &amp; AEO—engineered to eliminate slow templates, manual work, and agency lock-in.
            </p>

            {/* LIVE OPERATIONAL STATUS PILL */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs text-slate-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Studio Operational · {LOCATION.region}, {LOCATION.country}</span>
              </div>

              <div className="font-mono text-[11px] text-slate-400 tracking-wider uppercase px-2 py-1">
                {LOCATION.hubs.join(' · ')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition-colors"
              >
                {STUDIO_EMAIL}
              </a>
              <span className="text-white/20 select-none" aria-hidden="true">·</span>
              <a
                href={`mailto:${COMPANY.supportEmail}`}
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition-colors"
              >
                {COMPANY.supportEmail}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-400">
              <span>Udyam Registered MSME</span>
              <span className="text-white/20 select-none" aria-hidden="true">·</span>
              <span>Digital Engineering Studio</span>
            </div>
          </div>

          {/* COLUMN 2: CORE SYSTEMS (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 font-bold">
              CORE SYSTEMS
            </p>
            <div className="flex flex-col space-y-0.5 sm:space-y-2.5 text-sm text-slate-300">
              <Link
                to="/services"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                All Systems Overview
              </Link>
              <Link
                to="/services/websites"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                01 · Business Websites
              </Link>
              <Link
                to="/services/web-apps"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                02 · Custom Web Apps & Portals
              </Link>
              <Link
                to="/services/business-software"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                03 · Custom Business Software
              </Link>
            </div>
          </div>

          {/* COLUMN 3: SEARCH & AI (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 font-bold">
              SEARCH & AI
            </p>
            <div className="flex flex-col space-y-0.5 sm:space-y-2.5 text-sm text-slate-300">
              <Link
                to="/seo-ai"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                SEO, GEO &amp; Ads Overview
              </Link>
              <Link
                to="/seo-ai/google-seo"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                Google Search SEO
              </Link>
              <Link
                to="/seo-ai/ai-search"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                ChatGPT, GEO &amp; AEO
              </Link>
              <Link
                to="/seo-ai/google-maps"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                Google Maps Local
              </Link>
              <Link
                to="/seo-ai/google-ads"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                Targeted Google Ads
              </Link>
            </div>
          </div>

          {/* COLUMN 4: STUDIO & DIRECT (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 font-bold">
              STUDIO & DIRECT
            </p>
            <div className="flex flex-col space-y-0.5 sm:space-y-2.5 text-sm text-slate-300">
              <Link
                to="/about"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit"
              >
                About VOOO LABS
              </Link>
              <Link
                to="/contact"
                className="min-h-[44px] sm:min-h-0 hover:text-blue-400 hover:translate-x-0.5 transition-all w-fit font-medium flex items-center gap-1.5"
              >
                <span>Request Scope &amp; Quote</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-emerald-400 hover:translate-x-0.5 transition-all w-fit"
              >
                Direct WhatsApp Inquiries
              </a>
              <Link
                to="/about"
                className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white hover:translate-x-0.5 transition-all w-fit text-xs text-slate-400 pt-1"
              >
                Lead Architect: Vrushabh Shinde
              </Link>
              <button
                type="button"
                onClick={openStudioAi}
                className="min-h-[44px] sm:min-h-0 hover:text-blue-400 hover:translate-x-0.5 transition-all w-fit font-mono text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer text-left pt-1"
                title="Open Studio AI Concierge (Cmd+K / Ctrl+K)"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span>Ask Studio AI</span>
                <span className="px-1.5 py-0.5 text-[10px] rounded border border-white/10 bg-white/5 text-slate-400 font-mono ml-0.5">⌘K</span>
              </button>
            </div>
          </div>

        </div>

        {/* ══════════════════════════════════════════════════════
            BALANCED SOCIAL & LEGAL ROW
            LEFT: Social Media Logos (WhatsApp, Insta, LinkedIn, GitHub, X, Email)
            RIGHT (OPPOSITE SIDE): Terms of Service · Privacy · Refunds · Code Ownership
           ══════════════════════════════════════════════════════ */}
        <div className="border-t border-white/[0.08] pt-6 pb-2 flex flex-col md:flex-row items-center justify-between gap-5">
          
          {/* LEFT: VERIFIED LIVE CHANNEL & PROFILE ICON BUTTONS */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* 1. WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.09] hover:border-emerald-400/50 text-slate-300 hover:text-emerald-400 flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Direct WhatsApp"
              title="Direct WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>

            {/* 2. STUDIO LINKEDIN */}
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.09] hover:border-[#4285F4]/50 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="VOOO LABS LinkedIn"
              title="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            {/* 3. FOUNDER PORTFOLIO */}
            <a
              href={FOUNDER.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.09] hover:border-[#4285F4]/50 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Founder Engineering Portfolio"
              title="Founder Portfolio"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </a>

            {/* 4. DIRECT EMAIL */}
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.09] hover:border-[#4285F4]/50 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Direct Email"
              title={`Email: ${STUDIO_EMAIL}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>

          </div>

          {/* RIGHT (OPPOSITE SIDE): CLEAN HORIZONTAL STANDARD LEGAL POLICY LINKS */}
          <nav 
            aria-label="Legal and Compliance"
            className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-1 text-xs font-medium text-slate-400"
          >
            <Link
              to="/legal/terms"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">·</span>
            <Link
              to="/legal/privacy"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">·</span>
            <Link
              to="/legal/refunds"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition-colors"
            >
              Refund Policy
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">·</span>
            <Link
              to="/legal/ip-ownership"
              className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-white transition-colors"
            >
              Code Ownership
            </Link>
          </nav>

        </div>

        {/* ══════════════════════════════════════════════════════
            SIGNATURE ARCHITECTURAL BRAND WATERMARK
            (Positioned lower down, directly above the bottom line, zero text clash)
           ══════════════════════════════════════════════════════ */}
        <div 
          className="relative w-full overflow-hidden select-none pointer-events-none pt-2 sm:pt-4 pb-1 sm:pb-2 flex justify-center items-center"
          aria-hidden="true"
        >
          <span 
            className="text-[13.5vw] sm:text-[14.5vw] font-crazyblocks tracking-[0.06em] leading-none select-none pointer-events-none text-center bg-gradient-to-b from-white/[0.09] via-white/[0.025] to-transparent bg-clip-text text-transparent blur-[1.2px] block"
          >
            VOOO LABS
          </span>
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════
          BOTTOM BAR: COPYRIGHT (LEFT) & TELEMETRY (RIGHT)
         ══════════════════════════════════════════════════════ */}
      <div className="border-t border-white/[0.08] relative z-10 bg-black/30 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          
          {/* LEFT SIDE: COPYRIGHT */}
          <div className="text-slate-300 font-normal text-center sm:text-left">
            {copyrightLine()}
          </div>

          {/* RIGHT SIDE: STUDIO HUBS & SERVICE REGION */}
          <div className="font-mono text-[11px] text-slate-400 flex items-center gap-1.5 text-center sm:text-right">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
            <span>Maharashtra · Satara · Pune · Nashik · Kolhapur</span>
          </div>

        </div>
      </div>

    </footer>
  );
}

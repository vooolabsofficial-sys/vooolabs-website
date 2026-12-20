import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Compass, Layers, Search, Building2 } from 'lucide-react';
import LiquidButton from '../components/shared/LiquidButton';
import { COMPANY } from '../content/company';

export default function NotFoundPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.notfound-reveal',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="page-wrap bg-white min-h-[85vh] text-slate-900 relative overflow-x-clip flex flex-col justify-between">
      
      {/* 2PX STUDIO ACCENT PROGRESS LINE */}
      <div 
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 origin-left z-20"
        aria-hidden="true" 
      />

      {/* ARCHITECTURAL 1PX GRID BACKDROP */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035] z-0"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(15,23,42,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.12) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* AMBIENT STUDIO GLOW */}
      <div
        className="absolute inset-x-0 top-0 h-[520px] pointer-events-none z-0"
        style={{ background: 'radial-gradient(560px circle at 50% 12%, rgba(66,133,244,0.08), transparent 70%)' }}
        aria-hidden="true"
      />

      <div
        ref={containerRef}
        className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-32 sm:pt-36 pb-20 sm:pb-28 text-left w-full my-auto"
      >
        {/* MOTHA VOOO LABS GHOST */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 select-none whitespace-nowrap text-[15vw] font-black leading-none tracking-tighter text-slate-900/[0.05] sm:top-10">
          VOOO LABS
        </div>

        {/* DEPTH CARD */}
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-[1.6deg] rounded-[2rem] bg-[#4285F4]/15" />
          <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-2 -rotate-[1.2deg] rounded-[2rem] bg-[#F97316]/10 ring-1 ring-slate-200/70" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_40px_75px_-35px_rgba(10,15,30,0.45)] sm:p-10">

        {/* EYEBROW & TELEMETRY */}
        <div className="notfound-reveal flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4285F4] font-bold">
            PAGE NOT FOUND · ERROR 404
          </span>
        </div>

        {/* HEADLINE */}
        <h1 className="notfound-reveal text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.12] mb-5 max-w-3xl">
          This page is not here.
        </h1>

        {/* SUBHEADLINE */}
        <p className="notfound-reveal text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-10 font-normal">
          The link may have moved or been typed wrong. Go to the home page, see our services, or message VOOO LABS on WhatsApp — our team will help.
        </p>

        {/* DUAL LIQUID CTAS */}
        <div className="notfound-reveal flex flex-wrap items-center gap-4 mb-14">
          <LiquidButton
            to="/"
            variant="primary"
            rounded="pill"
            size="lg"
            magnetic={true}
          >
            <span>Back to Home</span>
            <ArrowRight size={16} />
          </LiquidButton>

          <LiquidButton
            to="/contact"
            variant="secondary"
            rounded="pill"
            size="lg"
            magnetic={true}
          >
            <span>Contact VOOO LABS</span>
          </LiquidButton>
          <LiquidButton
            href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent('Hello VOOO LABS, I came to a page that is not working. I want to talk about my business.')}`}
            target="_blank"
            rel="noreferrer"
            variant="whatsapp"
            rounded="pill"
            size="lg"
            magnetic={true}
          >
            <span>Message on WhatsApp</span>
          </LiquidButton>
        </div>

        {/* 3 QUICK HAIRLINE NAVIGATION DESTINATIONS */}
        <div className="notfound-reveal border-t border-slate-200/90 pt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 font-semibold block mb-4">
            CORE ACTIVE DESTINATIONS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/services"
              className="group p-4 rounded-xl border border-slate-200/80 bg-[#F8F9FC] shadow-[0_14px_28px_-20px_rgba(10,15,30,0.5)] hover:bg-white hover:border-slate-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(10,15,30,0.55)] transition-[transform,box-shadow,background-color,border-color] duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-blue-600 font-semibold">01 · SERVICES</span>
                <Layers size={14} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">Services & Capabilities</h3>
                <p className="text-xs text-slate-500 font-normal">Websites, web apps, and internal custom software.</p>
              </div>
            </Link>

            <Link
              to="/seo-ai"
              className="group p-4 rounded-xl border border-slate-200/80 bg-[#F8F9FC] shadow-[0_14px_28px_-20px_rgba(10,15,30,0.5)] hover:bg-white hover:border-slate-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(10,15,30,0.55)] transition-[transform,box-shadow,background-color,border-color] duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-purple-600 font-semibold">02 · GOOGLE & AI</span>
                <Search size={14} className="text-slate-400 group-hover:text-purple-600 transition-colors" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">Google SEO & AI Search</h3>
                <p className="text-xs text-slate-500 font-normal">Google Search, Maps, Ads and AI answers.</p>
              </div>
            </Link>

            <Link
              to="/about"
              className="group p-4 rounded-xl border border-slate-200/80 bg-[#F8F9FC] shadow-[0_14px_28px_-20px_rgba(10,15,30,0.5)] hover:bg-white hover:border-slate-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-22px_rgba(10,15,30,0.55)] transition-[transform,box-shadow,background-color,border-color] duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-orange-600 font-semibold">03 · COMPANY</span>
                <Building2 size={14} className="text-slate-400 group-hover:text-orange-600 transition-colors" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">About VOOO LABS</h3>
                <p className="text-xs text-slate-500 font-normal">Our team, proper billing and full IP ownership.</p>
              </div>
            </Link>
          </div>
        </div>

        {/* BOTTOM TELEMETRY FOOTNOTE */}
        <div className="notfound-reveal mt-12 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <Compass size={13} className="text-blue-600" />
            <span>VOOO LABS · Online company, Maharashtra</span>
          </div>
          <span>Email: {COMPANY.email}</span>
        </div>

          </div>
        </div>
      </div>

    </div>
  );
}

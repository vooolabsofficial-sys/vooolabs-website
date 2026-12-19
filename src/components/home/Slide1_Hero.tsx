import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import LiquidButton from '../shared/LiquidButton';
import HeroProductMockup from './HeroProductMockup';

const EASING = [0.22, 1, 0.36, 1] as const;

const CAPABILITIES = [
  'Business Websites',
  'Custom Web Apps',
  'Business Software',
  'SEO, GEO & AEO',
];

function CleanTypewriter() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const currentWord = CAPABILITIES[currentIndex];

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentWord.slice(0, displayText.length + 1);
        setDisplayText(nextText);
        if (nextText.length === currentWord.length) {
          pauseTimerRef.current = window.setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        const nextText = currentWord.slice(0, displayText.length - 1);
        setDisplayText(nextText);
        if (nextText.length === 0) {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % CAPABILITIES.length);
        }
      }
    }, isDeleting ? 35 : 75);

    return () => {
      window.clearTimeout(timeout);
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = null;
      }
    };
  }, [displayText, isDeleting, currentIndex]);

  return (
    <span className="inline-flex items-center">
      <span className="g-text font-bold">{displayText}</span>
      <span className="typewriter-cursor ml-0.5 bg-blue-600" aria-hidden="true" />
    </span>
  );
}

export default function Slide1_Hero() {
  // Cursor-reactive ambient Studio Blue glow physics
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.35);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const bgGradient = useMotionTemplate`radial-gradient(750px circle at ${useTransform(smoothX, (v) => `${v * 100}%`)} ${useTransform(smoothY, (v) => `${v * 100}%`)}, rgba(66, 133, 244, 0.06), transparent 75%)`;

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="snap-section bg-white flex flex-col justify-between relative overflow-hidden border-b border-slate-200/80 pt-32 sm:pt-36"
      aria-label="Hero — VOOO LABS Introduction"
    >
      {/* CURSOR-REACTIVE STUDIO BLUE AMBIENT LIGHT GRADIENT */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: bgGradient }}
        aria-hidden="true"
      />

      {/* BRAND GRADIENT MESH — soft colour depth, no heavy blur on mobile */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(560px circle at 12% 8%, rgba(66,133,244,0.10), transparent 65%), radial-gradient(520px circle at 88% 12%, rgba(124,58,237,0.09), transparent 65%), radial-gradient(480px circle at 78% 88%, rgba(249,115,22,0.08), transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* SUBTLE CORNER AMBIENT LIGHTING */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-radial from-purple-500/[0.03] to-transparent blur-[80px] pointer-events-none z-0" aria-hidden="true" />

      {/* HERO EDITORIAL CONTENT */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-5xl mx-auto py-2 w-full">
        
        {/* LINE 1: PURE EDITORIAL TEXT (MATCHED SCALE, BOLD & BRAND ACCENT COLOR) */}
        <div className="w-full max-w-4xl text-left mb-4 px-1 sm:px-2 select-none">
          <div className="inline-flex items-center gap-2 text-sm sm:text-base md:text-lg tracking-tight">
            <span className="font-bold text-slate-950">
              First make it work,
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" aria-hidden="true" />
            <span className="font-medium text-slate-600">
              then make it
            </span>
            <span className="font-extrabold text-blue-600">
              beautiful.
            </span>
          </div>
        </div>

        {/* LINES 2 & 3: CRISP CENTERED HEADLINE (BOLD, EXECUTIVE SCALE, ZERO BLUR & INSTANT LCP PAINT) */}
        <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.12] mb-5 max-w-4xl mx-auto text-center w-full">
          <span className="text-slate-950">Better Software. Smarter Web.</span> <br />
          <span className="shimmer-text">Built Around Your Business.</span>
        </h1>

        {/* SUBHEADING WITH ROTATING TYPEWRITER + CONCISE LEAD SUMMARY */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: EASING }}
          className="mb-7"
        >
          <p className="font-normal text-base sm:text-lg md:text-xl text-slate-600 max-w-xl mx-auto leading-relaxed mb-2.5">
            <span className="font-light text-slate-500">We build high-performance</span> <CleanTypewriter />
          </p>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            VOOO LABS designs and builds custom business websites, browser web apps, and internal operations software. We also engineer Technical Google SEO, GEO, and AEO so buyers find you first.
          </p>
        </motion.div>

        {/* DUAL LIQUID CTAS WITH MAGNETIC ATTRACTION */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.40, ease: EASING }}
          className="flex flex-wrap gap-3.5 justify-center items-center"
        >
          <LiquidButton
            to="/contact"
            variant="primary"
            rounded="pill"
            size="lg"
            magnetic={true}
          >
            <span>Start a Project</span>
            <ArrowRight size={16} />
          </LiquidButton>

          <LiquidButton
            to="/services"
            variant="secondary"
            rounded="pill"
            size="lg"
            magnetic={true}
          >
            <span>Explore Services</span>
          </LiquidButton>
        </motion.div>
        {/* PRODUCT MOCKUP — enquiry → follow-up → order → GST invoice */}
        <div className="mt-12 sm:mt-14 w-full px-1 pb-10 sm:pb-12">
          <HeroProductMockup />
        </div>
      </div>

      {/* MARQUEE BAND — services in one glance, brand colours on navy.
          Motion meaning: the studio is active and the offer is wide;
          it pauses on hover so every word stays readable. */}
      <div className="relative z-10 w-full overflow-hidden bg-[#0A0F1E] py-3.5" aria-label="Services: Websites, Web Apps, CRM, ERP, Inventory, GST Billing, SEO, GEO, AEO">
        <div className="animate-marquee-left items-center gap-0" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[
                ['Websites', '#4285F4'],
                ['Web Apps & Portals', '#5B5BD6'],
                ['CRM', '#7C3AED'],
                ['ERP & Inventory', '#F97316'],
                ['GST Billing', '#4285F4'],
                ['Google SEO', '#5B5BD6'],
                ['GEO · AEO', '#7C3AED'],
                ['Zero Templates · Zero Lock-In', '#F97316'],
              ].map(([label, color]) => (
                <span key={`${copy}-${label}`} className="flex items-center whitespace-nowrap">
                  <span className="px-5 text-sm font-bold tracking-wide text-white sm:text-base">{label}</span>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM STUDIO COMMITMENT STRIP */}
      <div className="relative z-20 px-6 py-4 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-2 w-full max-w-6xl mx-auto">
        <div className="font-mono text-[11px] sm:text-xs text-slate-500 uppercase tracking-widest leading-relaxed flex items-center gap-2 text-center sm:text-left">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span>
            <span className="text-slate-700 font-semibold">Zero Templates or Lock-In</span>
            <span className="text-slate-500"> · Custom Workflows · Built-In SEO, GEO &amp; AEO</span>
          </span>
        </div>
        <div className="font-mono text-[11px] text-slate-500 text-center sm:text-right">
          Online Studio · Serving Maharashtra
        </div>
      </div>

    </section>
  );
}

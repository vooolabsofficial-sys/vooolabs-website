import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useMotionTemplate, useTransform } from 'framer-motion';
import { Globe, Laptop, Cpu, Smartphone, Search, ArrowRight } from 'lucide-react';
import LiquidButton from '../shared/LiquidButton';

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
      className="snap-section min-h-screen bg-white flex flex-col justify-between relative overflow-hidden border-b border-slate-200/80 pt-32 sm:pt-36 pb-8"
      aria-label="Hero — VOOO LABS Introduction"
    >
      {/* CURSOR-REACTIVE STUDIO BLUE AMBIENT LIGHT GRADIENT */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: bgGradient }}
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
      </div>

      {/* CAPABILITIES STRIP — OPEN ARCHITECTURAL (NO HEAVY BOXY BORDERS) */}
      <div className="relative z-10 w-full flex flex-col items-center justify-end mt-10 mb-2">
        <div className="w-full max-w-6xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: EASING }}
            className="py-3 border-y border-slate-200/70 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 items-center"
          >
            <Link 
              to="/services/web-apps" 
              className="group relative flex items-center gap-2.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 text-left transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Globe size={14} />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-xs text-slate-900 block truncate group-hover:text-blue-600 transition-colors">Web Apps</span>
                <span className="text-[10px] text-slate-500 block truncate font-normal">SaaS & Portals</span>
              </div>
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-blue-600 group-hover:w-full transition-all duration-200 rounded-full" />
            </Link>

            <Link 
              to="/services/websites" 
              className="group relative flex items-center gap-2.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 text-left transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Laptop size={14} />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-xs text-slate-900 block truncate group-hover:text-purple-600 transition-colors">Websites</span>
                <span className="text-[10px] text-slate-500 block truncate font-normal">Fast &amp; SEO Ready</span>
              </div>
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-purple-600 group-hover:w-full transition-all duration-200 rounded-full" />
            </Link>

            <Link 
              to="/services/business-software" 
              className="group relative flex items-center gap-2.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 text-left transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Cpu size={14} />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-xs text-slate-900 block truncate group-hover:text-emerald-700 transition-colors">Software</span>
                <span className="text-[10px] text-slate-500 block truncate font-normal">Workflows & GST</span>
              </div>
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-emerald-600 group-hover:w-full transition-all duration-200 rounded-full" />
            </Link>

            <Link 
              to="/services/web-apps" 
              className="group relative flex items-center gap-2.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 text-left transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-orange-50 text-orange-700 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Smartphone size={14} />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-xs text-slate-900 block truncate group-hover:text-orange-700 transition-colors">Mobile Ready</span>
                <span className="text-[10px] text-slate-500 block truncate font-normal">PWA & Responsive</span>
              </div>
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-orange-600 group-hover:w-full transition-all duration-200 rounded-full" />
            </Link>

            <Link 
              to="/seo-ai" 
              className="col-span-2 sm:col-span-1 group relative flex items-center gap-2.5 min-h-[44px] sm:min-h-0 py-2 sm:py-1 text-left transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Search size={14} />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-xs text-slate-900 block truncate group-hover:text-indigo-600 transition-colors">SEO, GEO &amp; AEO</span>
                <span className="text-[10px] text-slate-500 block truncate font-normal">Search, AI &amp; Ads</span>
              </div>
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-indigo-600 group-hover:w-full transition-all duration-200 rounded-full" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM STUDIO COMMITMENT STRIP — ZERO DUPLICATION */}
      <div className="relative z-20 px-6 pb-2 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-3 w-full max-w-6xl mx-auto border-t border-slate-100 pt-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="font-mono text-[11px] sm:text-xs text-slate-500 uppercase tracking-widest leading-relaxed flex items-center gap-2 text-center sm:text-left"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span>
            <span className="text-slate-700 font-semibold">Zero Templates or Lock-In</span>
            <span className="text-slate-500"> · </span>
            <span className="text-slate-500 font-normal">Custom Workflows · Built-In SEO, GEO &amp; AEO</span>
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="font-mono text-[11px] text-slate-500 text-center sm:text-right"
        >
          Independent Digital Engineering Studio · India
        </motion.div>
      </div>

    </section>
  );
}

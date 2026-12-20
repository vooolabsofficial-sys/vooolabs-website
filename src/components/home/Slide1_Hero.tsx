import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import LiquidButton from '../shared/LiquidButton';
import HeroProductMockup from './HeroProductMockup';

const EASING = [0.22, 1, 0.36, 1] as const;

/* One colour per service — the logo colours, nothing else. */
const CAPABILITIES: Array<[string, string]> = [
  ['Business Websites', '#4285F4'],
  ['Web Apps & Portals', '#5B5BD6'],
  ['Business Software', '#7C3AED'],
  ['SEO, GEO & AEO', '#F97316'],
];

const STRIP: Array<[string, string]> = [
  ['Websites', '#4285F4'],
  ['Web Apps & Portals', '#5B5BD6'],
  ['CRM · ERP · Inventory', '#7C3AED'],
  ['GST Billing', '#F97316'],
  ['Google SEO · GEO · AEO', '#4285F4'],
  ['Zero Templates · Zero Lock-In', '#F97316'],
];

/**
 * Hero — "scroll kela ki dukaan ughadte".
 * Headline + CTA sit fully inside the first screen (1366×768 and mobile).
 * Below them a 3-layer product scene: colour glow (back), browser frame
 * (middle), floating proof cards (front). As the user scrolls, the layers
 * move at different speeds and the frame straightens + grows — the feeling
 * of walking into the product. The first stretch of scroll is a hold, so
 * everything is seen before anything moves. Transform/opacity only, no
 * blur filters, no auto-play, no marquee.
 */
export default function Slide1_Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.4,
  });

  /* Hold first (0 → 0.12), then the words drift up and fade as you enter. */
  const textY = useTransform(progress, [0, 0.12, 1], [0, 0, -72]);
  const textOpacity = useTransform(progress, [0, 0.12, 0.75], [1, 1, 0.12]);
  /* Scene grows toward the viewer. */
  const sceneScale = useTransform(progress, [0, 0.12, 1], [0.97, 0.97, 1.04]);
  const sceneY = useTransform(progress, [0, 0.12, 1], [0, 0, -36]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-[100px] sm:pt-[108px]"
      aria-label="Hero — VOOO LABS Introduction"
    >
      {/* Brand colour depth — radial gradients only, no blur filter paint. */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(560px circle at 12% 6%, rgba(66,133,244,0.10), transparent 65%), radial-gradient(520px circle at 88% 10%, rgba(124,58,237,0.09), transparent 65%), radial-gradient(520px circle at 78% 92%, rgba(249,115,22,0.08), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* WORDS — fully visible in the first screen before any scroll. */}
        <motion.div
          style={reduce ? undefined : { y: textY, opacity: textOpacity }}
          className="mx-auto max-w-6xl text-center will-change-transform"
        >
          <p className="mb-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm tracking-tight sm:text-base md:text-lg">
            <span className="font-bold text-slate-950">First make it work,</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4285F4]" aria-hidden="true" />
            <span className="font-medium text-slate-600">then make it</span>
            <span className="font-extrabold text-[#4285F4]">beautiful.</span>
          </p>

          <h1 className="mx-auto mb-4 w-full max-w-5xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-6xl lg:text-[3.55rem] xl:text-[4.35rem]">
            <span className="text-slate-950">Better Software. Smarter Web.</span>
            <br />
            <span className="shimmer-text">Built Around Your Business.</span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASING }}
          >
            <p className="mx-auto mb-2.5 flex max-w-2xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-base leading-relaxed text-slate-600 sm:text-lg md:text-xl">
              <span className="font-light text-slate-500">We build</span>
              {CAPABILITIES.map(([label, color]) => (
                <span key={label} className="inline-flex items-center gap-1.5 font-bold text-slate-800">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                  {label}
                </span>
              ))}
            </p>
            <p className="mx-auto max-w-xl text-xs leading-relaxed text-slate-500 sm:text-sm">
              VOOO LABS designs and builds custom business websites, browser web
              apps, and internal operations software. We also engineer Technical
              Google SEO, GEO, and AEO so buyers find you first.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: EASING }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3.5"
          >
            <LiquidButton to="/contact" variant="primary" rounded="pill" size="lg" magnetic={true}>
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </LiquidButton>
            <LiquidButton to="/services" variant="secondary" rounded="pill" size="lg" magnetic={true}>
              <span>Explore Services</span>
            </LiquidButton>
          </motion.div>
        </motion.div>

        {/* PRODUCT SCENE — 3 layers, scroll parallax, demo labelled. */}
        <motion.div
          style={reduce ? undefined : { scale: sceneScale, y: sceneY }}
          className="relative z-10 mt-14 pb-12 will-change-transform sm:mt-12 sm:pb-14"
        >
          <HeroProductMockup progress={reduce ? undefined : progress} />
        </motion.div>
      </div>

      {/* STATIC SERVICE LINE — marquee removed; one calm line, always readable. */}
      <div className="relative z-10 border-t border-slate-200/80 bg-[#F8F9FC]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-4 py-3.5 sm:px-6">
          <p
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[13px] font-bold text-slate-800 sm:text-sm"
            aria-label="Services: Websites, Web Apps and Portals, CRM, ERP, Inventory, GST Billing, Google SEO, GEO, AEO. Zero templates, zero lock-in."
          >
            {STRIP.map(([label, color], i) => (
              <React.Fragment key={label}>
                {i > 0 && (
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                )}
                <span>{label}</span>
              </React.Fragment>
            ))}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
            Online Studio · Serving Maharashtra · Custom Workflows
          </p>
        </div>
      </div>
    </section>
  );
}

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Check, Play, WifiOff, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { CATEGORY_LABEL, FEATURED_PRODUCT, PLATFORM_LABEL, PRODUCTS, STATUS_LABEL, type Product } from '../content/products';
import type { Product3DVariant } from '../components/products/Product3D';

/**
 * Products — big-company 3D showcase.
 * Real three.js scenes: glossy chess pieces on a reflective board, glass
 * classroom, pipeline pillars, arcade objects. Scroll moves the camera and
 * the hero object. Light stage, huge type, very few words.
 */

const Product3D = lazy(() => import('../components/products/Product3D'));

const BLUE = '#4285F4';
const INDIGO = '#5B5BD6';
const PURPLE = '#7C3AED';
const ORANGE = '#F97316';

function Scene({
  height = '260dvh',
  label,
  children,
}: {
  height?: string;
  label: string;
  children: (p: MotionValue<number>) => React.ReactNode;
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const still = useMotionValue(0.55);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.07, 0.93, 1], [0, 0, 1, 1]);

  if (reduce) {
    return (
      <section aria-label={label} className="relative h-[100dvh] overflow-hidden bg-[#FBFBFD]">
        {children(still)}
      </section>
    );
  }
  return (
    <section ref={ref} aria-label={label} className="relative bg-[#FBFBFD]" style={{ height }}>
      <div className="sticky top-0 h-[100dvh] overflow-hidden">{children(progress)}</div>
    </section>
  );
}

function Eyebrow({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.42em] sm:text-[12px]" style={{ color }}>
      {children}
    </p>
  );
}

function Canvas3D({ variant, p, className }: { variant: Product3DVariant; p: MotionValue<number>; className: string }) {
  return (
    <Suspense fallback={<div aria-hidden="true" className={className} />}>
      <Product3D variant={variant} progress={p} className={className} />
    </Suspense>
  );
}

/* Premium phone — layered thickness, glossy screen, real 3D tilt on scroll. */
function PremiumPhone({ p }: { p: MotionValue<number> }) {
  const rotateY = useTransform(p, [0, 0.5, 1], [-24, -13, -19]);
  const rotateX = useTransform(p, [0, 0.5, 1], [10, 4, 7]);
  const y = useTransform(p, [0, 1], [26, -30]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[7%] right-[3%] z-20 hidden w-[198px] xl:block"
      style={{ y, perspective: 1200 }}
    >
      <motion.div className="relative" style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}>
        {/* Thickness layers */}
        {[10, 7, 4].map((z) => (
          <span
            key={z}
            className="absolute inset-0 rounded-[36px] bg-[#232a45]"
            style={{ transform: `translateZ(${-z}px)` }}
          />
        ))}
        <div
          className="relative rounded-[36px] bg-[#0A0F1E] p-[9px]"
          style={{ boxShadow: '0 54px 90px -30px rgba(10,15,30,0.65), inset 0 1px 1px rgba(255,255,255,0.35)' }}
        >
          <div className="relative overflow-hidden rounded-[29px] bg-gradient-to-b from-white to-[#EEF0FC] px-3 pb-3.5 pt-3">
            {/* Screen gloss sweep */}
            <span
              className="pointer-events-none absolute inset-0 z-10"
              style={{ background: 'linear-gradient(115deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 42%)' }}
            />
            <div className="mx-auto mb-2.5 h-[5px] w-14 rounded-full bg-slate-900/15" />
            <div className="mb-2.5 flex items-center justify-between">
              <p className="whitespace-nowrap text-[12.5px] font-extrabold leading-tight text-slate-900">Vooo Chess 3D</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED]/10 px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wide text-[#7C3AED]">
                <WifiOff size={10} strokeWidth={2.75} /> Offline
              </span>
            </div>
            <div className="relative overflow-hidden rounded-[10px] shadow-[inset_0_0_0_1px_rgba(10,15,30,0.14)]">
              <div className="grid grid-cols-8">
                {Array.from({ length: 64 }, (_, i) => {
                  const dark = (Math.floor(i / 8) + i) % 2 === 1;
                  return (
                    <span
                      key={i}
                      className="flex aspect-square items-center justify-center text-[13px] leading-none"
                      style={{
                        background: dark
                          ? 'linear-gradient(145deg,#4A368F,#2B1A63)'
                          : 'linear-gradient(145deg,#FFFFFF,#E9E4F8)',
                        color: i === 27 ? ORANGE : i < 16 ? '#0A0F1E' : '#FFFFFF',
                        textShadow: '0 1px 2px rgba(10,15,30,0.55)',
                      }}
                    >
                      {i === 27 ? '♞' : i === 3 ? '♛' : i === 4 ? '♚' : i === 59 ? '♔' : i === 10 || i === 53 ? '♟' : ''}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-extrabold text-slate-900">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" /> Your move
              </span>
              <span className="rounded-full bg-[#0A0F1E] px-2.5 py-1 text-[10px] font-bold text-white">New game</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ───────────────────────── 1 · CHESS — 3D hero ───────────────────────── */

function ChessWorld(p: MotionValue<number>, onOpen: () => void) {
  const titleY = useTransform(p, [0, 1], [0, -46]);
  const fade = useTransform(p, [0.82, 1], [1, 0.25]);

  return (
    <div className="relative h-full w-full">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(85% 60% at 72% 8%, rgba(124,58,237,0.16), transparent 62%), radial-gradient(60% 50% at 12% 88%, rgba(249,115,22,0.10), transparent 60%), linear-gradient(180deg,#FFFFFF 0%,#F5F3FD 62%,#ECE8F9 100%)',
        }}
      />
      <Canvas3D variant="chess" p={p} className="absolute inset-0 h-full w-full" />
      {/* Readability veil behind the words */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.66) 0%, rgba(255,255,255,0.18) 38%, rgba(255,255,255,0) 60%)' }}
      />
      <PremiumPhone p={p} />

      <motion.div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-[104px] sm:px-8 sm:pt-[120px]" style={{ y: titleY, opacity: fade }}>
        <Eyebrow color={PURPLE}>VOOO LABS Products · 01</Eyebrow>
        <h1 className="mt-3 text-[20vw] font-black leading-[0.82] tracking-[-0.055em] text-[#0A0F1E] sm:text-[10rem] lg:text-[12.5rem]" style={{ textShadow: '0 18px 50px rgba(124,58,237,0.14)' }}>
          CHESS<span style={{ color: ORANGE }}>.</span>
        </h1>
        <p className="mt-3 max-w-md text-[20px] font-semibold leading-[1.28] tracking-[-0.018em] text-slate-700 sm:text-[25px]">
          Beautiful 3D chess on your phone.
          <span className="block text-slate-500">No internet? Still plays.</span>
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={FEATURED_PRODUCT.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#0A0F1E] py-3 pl-5 pr-6 text-white outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            style={{ boxShadow: '0 24px 46px -18px rgba(10,15,30,0.7), inset 0 1px 0 rgba(255,255,255,0.25)' }}
          >
            <Play size={20} fill="currentColor" aria-hidden="true" />
            <span className="text-left leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">Get it on</span>
              <span className="block text-[17px] font-extrabold">Google Play</span>
            </span>
            <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <p className="rounded-full bg-white/80 px-4 py-2 text-[14px] font-bold text-slate-600 shadow-sm ring-1 ring-slate-900/[0.06] backdrop-blur">
            ● Live now on Google Play
          </p>
          <button type="button" onClick={onOpen} className="inline-flex items-center gap-2 rounded-full bg-white/85 px-5 py-3 text-[15px] font-extrabold text-slate-900 shadow-sm ring-1 ring-slate-900/10 backdrop-blur transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]">
            View product <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </motion.div>

      <p aria-hidden="true" className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.32em] text-slate-500">
        Scroll — the knight moves
      </p>
    </div>
  );
}

/* ───────────────────────── Coming-soon worlds ───────────────────────── */

function WorldScene({
  p, variant, number, title, accent, line1, line2, bg, ghost, onOpen,
}: {
  p: MotionValue<number>;
  variant: Product3DVariant;
  number: string;
  title: string;
  accent: string;
  line1: string;
  line2: string;
  bg: string;
  ghost: string;
  onOpen: () => void;
}) {
  const ghostX = useTransform(p, [0, 1], ['2%', '-6%']);
  const textY = useTransform(p, [0, 1], [30, -20]);

  return (
    <div className="relative h-full w-full" style={{ background: bg }}>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-[15%] select-none whitespace-nowrap text-[24vw] font-black leading-none tracking-tight lg:text-[15rem]"
        style={{ x: ghostX, color: 'transparent', WebkitTextStroke: `1.5px ${accent}22` }}
      >
        {ghost}
      </motion.span>
      <Canvas3D
        variant={variant}
        p={p}
        className="absolute inset-x-0 bottom-0 h-[68%] w-full sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:w-[64%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.25) 40%, rgba(255,255,255,0) 64%)' }}
      />
      <motion.div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-[104px] sm:px-8 sm:pt-[120px]" style={{ y: textY }}>
        <Eyebrow color={accent}>Coming soon · {number}</Eyebrow>
        <h2 className="mt-3 text-[15vw] font-black leading-[0.84] tracking-[-0.055em] text-[#0A0F1E] sm:text-[7.8rem] lg:text-[9.6rem]" style={{ textShadow: '0 18px 50px rgba(10,15,30,0.10)' }}>
          {title}<span style={{ color: accent }}>.</span>
        </h2>
        <p className="mt-4 max-w-md text-[20px] font-semibold leading-[1.28] tracking-[-0.018em] text-slate-700 sm:text-[25px]">
          {line1}
          <span className="block text-slate-500">{line2}</span>
        </p>
        <button type="button" onClick={onOpen} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0A0F1E] px-6 py-3.5 text-[15px] font-extrabold text-white shadow-xl transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2" style={{ ['--tw-ring-color' as string]: accent }}>
          View product <ArrowRight size={16} aria-hidden="true" />
        </button>
      </motion.div>
    </div>
  );
}


const VARIANT_BY_SLUG: Record<string, Product3DVariant> = {
  'vooo-chess-3d': 'chess',
  'classes-management': 'classes',
  'vooo-crm': 'crm',
  'more-games': 'games',
};

function ProductWindow({ product, onClose }: { product: Product; onClose: () => void }) {
  const progress = useMotionValue(0.62);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[1100] flex items-end justify-center bg-[#0A0F1E]/55 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog" aria-modal="true" aria-label={`${product.name} details`}
    >
      <motion.div
        initial={{ y: 64, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 48, scale: 0.98, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="relative grid h-[100dvh] w-full max-w-6xl overflow-y-auto bg-white shadow-2xl sm:h-auto sm:max-h-[92dvh] sm:rounded-[36px] lg:grid-cols-[1.08fr_0.92fr] lg:overflow-hidden"
      >
        <button
          ref={closeRef} type="button" onClick={onClose} aria-label="Close product details"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg ring-1 ring-slate-900/10 backdrop-blur transition hover:rotate-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="relative min-h-[42dvh] overflow-hidden lg:min-h-[680px]" style={{ background: `radial-gradient(80% 70% at 70% 10%, ${product.accent}2e, transparent 62%), linear-gradient(180deg,#FFFFFF,#F3F1FC)` }}>
          <Canvas3D variant={VARIANT_BY_SLUG[product.slug] ?? 'games'} p={progress} className="absolute inset-0 h-full w-full" />
          <span className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.18em] shadow-sm ring-1 ring-slate-900/[0.06] backdrop-blur" style={{ color: product.accent }}>
            {STATUS_LABEL[product.status]}
          </span>
        </div>

        <div className="relative px-6 pb-10 pt-8 sm:px-10 sm:py-12 lg:overflow-y-auto">
          <Eyebrow color={product.accent}>{CATEGORY_LABEL[product.category]} · {product.platforms.map((x) => PLATFORM_LABEL[x]).join(' · ')}</Eyebrow>
          <h2 className="mt-3 text-[15vw] font-black leading-[0.86] tracking-[-0.05em] text-[#0A0F1E] sm:text-7xl">
            {product.name}<span style={{ color: product.accent }}>.</span>
          </h2>
          <p className="mt-5 text-[21px] font-semibold leading-[1.3] tracking-[-0.018em] text-slate-800">{product.tagline}</p>
          <p className="mt-4 text-[17px] font-medium leading-relaxed text-slate-600">{product.description}</p>

          <ul className="mt-8 space-y-3">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[17px] font-bold text-slate-800">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white" style={{ background: product.accent }}>
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          {product.facts && (
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.facts.map((f) => (
                <div key={f.label} className="rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-900/[0.05]">
                  <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">{f.label}</dt>
                  <dd className="mt-0.5 text-[16px] font-extrabold text-slate-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {product.gallery && product.gallery.length > 0 && (
            <div className="mt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-slate-400">Screenshots</p>
              <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {product.gallery.map((src, i) => (
                  <img key={src} src={src} alt={`${product.name} screenshot ${i + 1}`} loading="lazy"
                    className="aspect-[9/16] w-40 shrink-0 snap-start rounded-3xl object-cover shadow-lg ring-1 ring-slate-900/10 sm:w-48" />
                ))}
              </div>
            </div>
          )}

          <p className="mt-8 rounded-3xl bg-slate-50 p-5 text-[15px] font-semibold leading-relaxed text-slate-600 ring-1 ring-slate-900/[0.05]">
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.22em] text-slate-400">Made for</span>
            <span className="mt-1 block text-[16px] text-slate-800">{product.audience}</span>
          </p>

          {product.storeUrl ? (
            <div className="mt-8">
              <a href={product.storeUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-[#0A0F1E] py-3.5 pl-6 pr-7 text-white shadow-xl transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]">
                <Play size={20} fill="currentColor" aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">Get it on</span>
                  <span className="block text-[17px] font-extrabold">Google Play</span>
                </span>
                <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <p className="mt-3 text-[14px] font-semibold text-slate-500">Live on Google Play — free, 24 MB, no ads. Android 7.0 and up.</p>
            </div>
          ) : (
            <p className="mt-8 inline-flex rounded-full px-5 py-3 text-[15px] font-extrabold text-white shadow-lg" style={{ background: product.accent }}>
              Coming soon
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function ProductsPage() {
  const [selected, setSelected] = useState<Product | null>(() => {
    const slug = new URLSearchParams(window.location.search).get('product');
    return PRODUCTS.find((x) => x.slug === slug) ?? null;
  });
  const open = (slug: string) => setSelected(PRODUCTS.find((x) => x.slug === slug) ?? null);
  return (
    <div className="page-wrap bg-[#FBFBFD]">
      <div className="sr-only">
        <p>
          VOOO LABS Products: software and games built by VOOO LABS itself.
          Vooo Chess 3D is an offline 3D and 2D chess game for Android, live
          now on Google Play — 500 computer levels, 6 board themes, 100+
          puzzles, 2-player local and online friend rooms, no ads, 24 MB,
          Android 7.0 and up. Classes Management software, VOOO CRM and more games
          are coming soon.
        </p>
        <ul>
          {PRODUCTS.map((prod) => (
            <li key={prod.slug}>
              {prod.name} — {prod.tagline} {prod.description} Status: {STATUS_LABEL[prod.status]}.
            </li>
          ))}
        </ul>
      </div>

      <Scene label="Vooo Chess 3D" height="320dvh">{(p) => ChessWorld(p, () => open('vooo-chess-3d'))}</Scene>
      <Scene label="Classes Management — coming soon">
        {(p) => (
          <WorldScene
            p={p} variant="classes" number="02" title="CLASSES" accent={BLUE}
            line1="Fees, batches, attendance." line2="One screen. No register book."
            bg="linear-gradient(180deg,#FFFFFF 0%,#EEF4FF 62%,#DFEAFC 100%)" ghost="CLASS CLASS" onOpen={() => open('classes-management')}
          />
        )}
      </Scene>
      <Scene label="VOOO CRM — coming soon">
        {(p) => (
          <WorldScene
            p={p} variant="crm" number="03" title="VOOO CRM" accent={INDIGO}
            line1="Every customer remembered." line2="Every follow-up on time."
            bg="linear-gradient(180deg,#FFFFFF 0%,#F0EFFF 60%,#E1DFFA 100%)" ghost="CRM CRM" onOpen={() => open('vooo-crm')}
          />
        )}
      </Scene>
      <Scene label="More Games — coming soon">
        {(p) => (
          <WorldScene
            p={p} variant="games" number="04" title="MORE GAMES" accent={ORANGE}
            line1="Small games. Big care." line2="Chess was only the first."
            bg="linear-gradient(180deg,#FFFFFF 0%,#FFF3E8 62%,#FFE4CC 100%)" ghost="PLAY PLAY" onOpen={() => open('more-games')}
          />
        )}
      </Scene>

      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 90% at 15% 0%, rgba(66,133,244,0.13), transparent 60%), radial-gradient(70% 90% at 88% 100%, rgba(249,115,22,0.13), transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-5 py-24 text-center sm:px-6 sm:py-32">
          <h2 className="text-[11vw] font-black leading-[0.95] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Your product
            <span className="block" style={{ color: PURPLE }}>could be next.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] font-medium leading-relaxed text-slate-600 sm:text-lg">
            The same team builds yours — website, app or software.
            Proper bill. Code in your name.
          </p>
          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#0A0F1E] px-8 py-4 text-[17px] font-extrabold text-white outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            style={{ boxShadow: '0 24px 44px -20px rgba(10,15,30,0.65)' }}
          >
            Start a Project
            <ArrowRight size={19} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {selected && <ProductWindow product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}

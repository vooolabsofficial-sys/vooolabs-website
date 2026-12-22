import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { CATEGORY_LABEL, PLATFORM_LABEL, PRODUCTS, STATUS_LABEL, type Product } from '../content/products';
import type { Product3DVariant } from '../components/products/Product3D';

/**
 * Products — VOOO WORLDS. No cards anywhere.
 * Four full-screen colour worlds you scroll through like places:
 * Games (orange checker floor + real 3D chess), Tech (indigo blueprint),
 * Business (blue pillars), Education (purple notebook).
 * Click a world → it zooms open and its products stand inside it as giant
 * type. Click a product → its detail window.
 */

const Product3D = lazy(() => import('../components/products/Product3D'));

const BLUE = '#4285F4';
const INDIGO = '#5B5BD6';
const PURPLE = '#7C3AED';
const ORANGE = '#F97316';
const NAVY = '#0A0F1E';
const INK = '#101A33';
/* Premium pairing: Sora display + Inter body + JetBrains Mono labels. */
const DISPLAY: React.CSSProperties = { fontFamily: "'Sora', 'Inter', system-ui, sans-serif", fontWeight: 800 };
/* Each field/product speaks in its own voice — font is part of the design. */
const FONT_BY_WORLD: Record<WorldId, React.CSSProperties> = {
  games: { fontFamily: "'Baloo 2', 'Sora', system-ui, sans-serif", fontWeight: 800, letterSpacing: '-0.01em' },
  tech: { fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, letterSpacing: '-0.04em' },
  business: { fontFamily: "'Sora', 'Inter', system-ui, sans-serif", fontWeight: 800, letterSpacing: '-0.045em' },
  education: { fontFamily: "'Fraunces', Georgia, serif", fontWeight: 900, letterSpacing: '-0.02em' },
};
const FONT_BY_PRODUCT: Record<string, React.CSSProperties> = {
  'vooo-chess-3d': { fontFamily: "'Fraunces', Georgia, serif", fontWeight: 900, letterSpacing: '-0.02em' },
  'more-games': { fontFamily: "'Baloo 2', 'Sora', system-ui, sans-serif", fontWeight: 800 },
  'vooo-crm': { fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, letterSpacing: '-0.05em' },
  'classes-management': { fontFamily: "'Fraunces', Georgia, serif", fontWeight: 900, letterSpacing: '-0.02em' },
};
const HAND: React.CSSProperties = { fontFamily: "'Caveat', cursive", fontWeight: 700 };
const DEEP_BY_ACCENT: Record<string, string> = {
  '#F97316': '#C2410C', '#4285F4': '#1D4ED8', '#5B5BD6': '#3730A3', '#7C3AED': '#5B21B6',
};
const deepAccent = (accent: string) => DEEP_BY_ACCENT[accent] ?? NAVY;

function Scene({
  height = '195dvh',
  label,
  id,
  children,
}: {
  height?: string;
  label: string;
  id?: string;
  children: (p: MotionValue<number>) => React.ReactNode;
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const still = useMotionValue(0.55);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 0.06, 0.94, 1], [0, 0, 1, 1]);

  if (reduce) {
    return (
      <section id={id} aria-label={label} className="relative h-[100dvh] overflow-hidden">
        {children(still)}
      </section>
    );
  }
  return (
    <section ref={ref} id={id} aria-label={label} className="relative" style={{ height }}>
      <div className="sticky top-0 h-[100dvh] overflow-hidden">{children(progress)}</div>
    </section>
  );
}

function Eyebrow({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.34em] sm:text-[12px]" style={{ color }}>
      {children}
    </p>
  );
}

class CanvasBoundary extends React.Component<{ className: string; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div aria-hidden="true" className={this.props.className} />;
    return this.props.children;
  }
}

function Canvas3D({ variant, p, className }: { variant: Product3DVariant; p: MotionValue<number>; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) setNear(true); },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {near && (
        <CanvasBoundary className="h-full w-full">
          <Suspense fallback={null}>
            <Product3D variant={variant} progress={p} className="h-full w-full" />
          </Suspense>
        </CanvasBoundary>
      )}
    </div>
  );
}

/* ───────────────────────── The four worlds ───────────────────────── */

type WorldId = 'games' | 'tech' | 'business' | 'education';
interface World {
  id: WorldId;
  label: string;
  line: string;
  inside: string;
  color: string;
  deep: string;
  ghost: string;
  slugs: string[];
  variant?: Product3DVariant;
}

const WORLDS: World[] = [
  {
    id: 'games', label: 'Games', line: 'Play anywhere.', inside: 'Vooo Chess 3D · More Games',
    color: ORANGE, deep: '#9A3412', ghost: 'PLAY', slugs: ['vooo-chess-3d', 'more-games'], variant: 'games',
  },
  {
    id: 'tech', label: 'Tech', line: 'Tools we build.', inside: 'VOOO CRM · Classes Management',
    color: INDIGO, deep: '#312E81', ghost: 'BUILD', slugs: ['vooo-crm', 'classes-management'], variant: 'crm',
  },
  {
    id: 'business', label: 'Business', line: 'For growing work.', inside: 'VOOO CRM',
    color: BLUE, deep: '#1E40AF', ghost: 'GROW', slugs: ['vooo-crm'],
  },
  {
    id: 'education', label: 'Education', line: 'For classes.', inside: 'Classes Management',
    color: PURPLE, deep: '#4C1D95', ghost: 'LEARN', slugs: ['classes-management'], variant: 'classes',
  },
];


/* Living figures — each world has its own person/vehicle in motion. */
function RacingCar({className=''}:{className?:string}){return(<svg viewBox="0 0 80 140" className={className} aria-hidden="true"><rect x="14" y="8" width="52" height="124" rx="24" fill="#F97316"/><rect x="24" y="34" width="32" height="42" rx="12" fill="#101A33"/><rect x="24" y="84" width="32" height="22" rx="8" fill="#7C3AED"/><rect x="36" y="8" width="8" height="124" fill="#fff" opacity=".85"/><rect x="4" y="28" width="12" height="30" rx="6" fill="#0A0F1E"/><rect x="64" y="28" width="12" height="30" rx="6" fill="#0A0F1E"/><rect x="4" y="92" width="12" height="30" rx="6" fill="#0A0F1E"/><rect x="64" y="92" width="12" height="30" rx="6" fill="#0A0F1E"/><circle cx="28" cy="18" r="5" fill="#FFE7A8"/><circle cx="52" cy="18" r="5" fill="#FFE7A8"/></svg>)}
function DeveloperFigure({className=''}:{className?:string}){return(<svg viewBox="0 0 180 180" className={className} aria-hidden="true"><circle cx="90" cy="42" r="24" fill="#F2B183"/><path d="M66 40a24 24 0 0 1 48 0l-4-18H70z" fill="#101A33"/><path d="M52 150v-34c0-22 16-34 38-34s38 12 38 34v34z" fill="#312E81"/><rect x="48" y="112" width="84" height="52" rx="8" fill="#101A33"/><rect x="56" y="120" width="68" height="36" rx="4" fill="#EEF2FF"/><path d="M66 130l-8 8 8 8M114 130l8 8-8 8M96 126l-12 24" stroke="#5B5BD6" strokeWidth="5" fill="none" strokeLinecap="round"/><path d="M40 164h100" stroke="#101A33" strokeWidth="8" strokeLinecap="round"/></svg>)}
function BusinessFigure({className=''}:{className?:string}){return(<svg viewBox="0 0 180 180" className={className} aria-hidden="true"><circle cx="82" cy="34" r="21" fill="#F2B183"/><path d="M61 32a21 21 0 0 1 42 0l-3-15H64z" fill="#101A33"/><path d="M58 112V76c0-16 10-26 24-26s24 10 24 26v36l-14 34h-13l-6-30-8 30H52z" fill="#1E40AF"/><path d="M82 52l-7 12 7 28 7-28z" fill="#F97316"/><path d="M104 70l34-28M138 42h-22M138 42v22" stroke="#F97316" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/><rect x="112" y="104" width="46" height="34" rx="6" fill="#101A33"/><path d="M126 104v-8a9 9 0 0 1 18 0v8" stroke="#101A33" strokeWidth="6" fill="none"/></svg>)}
function StudentFigure({className=''}:{className?:string}){return(<svg viewBox="0 0 180 180" className={className} aria-hidden="true"><circle cx="90" cy="48" r="23" fill="#F2B183"/><path d="M67 46a23 23 0 0 1 46 0l-4-17H71z" fill="#101A33"/><path d="M52 42l38-16 38 16-38 16z" fill="#0A0F1E"/><path d="M128 42v24" stroke="#F97316" strokeWidth="6" strokeLinecap="round"/><circle cx="128" cy="70" r="6" fill="#F97316"/><path d="M54 152v-30c0-20 15-32 36-32s36 12 36 32v30z" fill="#4C1D95"/><path d="M90 112c-16-10-34-12-48-6v48c14-6 32-4 48 6 16-10 34-12 48-6v-48c-14-6-32-4-48 6z" fill="#fff" stroke="#7C3AED" strokeWidth="5"/><path d="M90 112v48" stroke="#7C3AED" strokeWidth="4"/><path d="M54 118c10-3 20-2 28 3M98 121c8-5 18-6 28-3" stroke="#C4B5FD" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>)}

/** Scene inside each opening door strip — hover/scroll brings it alive. */
function DoorScene({id}:{id:WorldId}){
  const reduce=useReducedMotion()??false;
  if(id==='games')return(<span aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#0B0B10]">
    <span className="absolute inset-y-0 left-[8%] w-[5px] bg-[#F97316]"/><span className="absolute inset-y-0 right-[8%] w-[5px] bg-[#F97316]"/>
    <span className="absolute inset-y-0 left-1/2 w-[7px] -translate-x-1/2 opacity-90 transition-transform duration-700 group-hover:-translate-y-10" style={{background:'repeating-linear-gradient(180deg,#fff 0 34px,transparent 34px 62px)'}}/>
    <span className="absolute bottom-[7%] left-1/2 w-[58%] max-w-[92px] -translate-x-1/2 transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-[52dvh]"><RacingCar className="w-full drop-shadow-[0_18px_24px_rgba(249,115,22,.45)]"/></span>
    <span className="absolute left-1/2 top-[16%] z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[.25em] text-white ring-1 ring-white/40 sm:top-[38%]">START ↑</span></span>);
  if(id==='tech')return(<span aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{background:'linear-gradient(180deg,#312E81,#5B5BD6)'}}>
    <span className="absolute inset-0 opacity-25" style={{backgroundImage:'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',backgroundSize:'28px 28px'}}/>
    {['</>','{ }',';'].map((t,i)=>(<motion.span key={t} className="absolute font-mono font-bold text-white/85" style={{left:`${[8,64,16][i]}%`,top:`${34+i*10}%`,fontSize:22-i*2}} animate={reduce?undefined:{y:[0,-12,0],opacity:[.55,1,.55]}} transition={{duration:2.4+i*.5,repeat:Infinity}}>{t}</motion.span>))}
    <motion.span className="absolute bottom-[15%] left-1/2 w-[82%] max-w-[150px] -translate-x-1/2" animate={reduce?{x:'-50%'}:{x:'-50%',y:[0,-8,0]}} transition={{duration:2.8,repeat:Infinity,ease:'easeInOut'}}><DeveloperFigure className="w-full drop-shadow-2xl"/></motion.span></span>);
  if(id==='business')return(<span aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{background:'linear-gradient(180deg,#1E40AF,#4285F4)'}}>
    {[22,42,62,82].map((h,i)=>(<motion.span key={h} className="absolute bottom-0 bg-white/22" style={{left:`${4+i*24}%`,width:'20%',height:`${h}%`,transformOrigin:'bottom'}} animate={reduce?undefined:{scaleY:[.72,1,.72]}} transition={{duration:3+i*.35,repeat:Infinity,ease:'easeInOut',delay:i*.2}}/>))}
    <motion.span className="absolute bottom-[30%] left-1/2 w-[82%] max-w-[150px] -translate-x-1/2" animate={reduce?{x:'-50%'}:{x:['-54%','-46%','-54%'],y:[0,-16,0]}} transition={{duration:3.2,repeat:Infinity,ease:'easeInOut'}}><BusinessFigure className="w-full drop-shadow-2xl"/></motion.span></span>);
  return(<span aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{background:'linear-gradient(180deg,#4C1D95,#7C3AED)'}}>
    <span className="absolute inset-0 opacity-25" style={{backgroundImage:'repeating-linear-gradient(180deg,transparent 0 34px,#fff 34px 36px)'}}/>
    {['★','A+','✓'].map((t,i)=>(<motion.span key={t} className="absolute font-extrabold text-white/90" style={{left:`${10+i*32}%`,top:`${13+i*8}%`,fontSize:24}} animate={reduce?undefined:{y:[0,-13,0],rotate:[0,10,0]}} transition={{duration:2.6+i*.4,repeat:Infinity}}>{t}</motion.span>))}
    <motion.span className="absolute bottom-[15%] left-1/2 w-[84%] max-w-[155px] -translate-x-1/2" animate={reduce?{x:'-50%'}:{x:'-50%',y:[0,-9,0],rotate:[-1.5,1.5,-1.5]}} transition={{duration:3,repeat:Infinity,ease:'easeInOut'}}><StudentFigure className="w-full drop-shadow-2xl"/></motion.span></span>);
}

/** Scroll-driven figure inside each full world scene. */
function WorldFigure({world,p}:{world:World;p:MotionValue<number>}){
  const reduce=useReducedMotion()??false;
  const carY=useTransform(p,[0,1],['58dvh','-8dvh']);
  const rise=useTransform(p,[0,1],[90,-70]);
  const climbX=useTransform(p,[0,1],[-70,80]);
  const climbY=useTransform(p,[0,1],[70,-90]);
  const bob=useTransform(p,[0,.5,1],[50,-35,10]);
  const stripeY=useTransform(p,[0,1],[0,180]);
  if(world.id==='games')return(<div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[74px] overflow-hidden bg-[#0B0B10] shadow-[-18px_0_40px_rgba(0,0,0,.18)] sm:w-[112px]">
    <span className="absolute inset-y-0 left-[7%] w-[4px] bg-[#F97316]"/><span className="absolute inset-y-0 right-[7%] w-[4px] bg-[#F97316]"/>
    <motion.span className="absolute inset-y-[-20%] left-1/2 w-[6px] -translate-x-1/2" style={{y:stripeY,background:'repeating-linear-gradient(180deg,#fff 0 38px,transparent 38px 70px)'}}/>
    <motion.span className="absolute left-1/2 top-[18%] w-[64%] -translate-x-1/2" style={{x:'-50%',y:reduce?0:carY}}><RacingCar className="w-full"/></motion.span>
    <span className="absolute left-1/2 top-3 -translate-x-1/2 font-mono text-[9px] font-bold tracking-[.2em] text-white/70">RACE</span></div>);
  if(world.id==='tech')return(<motion.div aria-hidden="true" className="pointer-events-none absolute bottom-[7%] right-[5%] z-[6] w-[150px] sm:w-[210px]" style={{y:reduce?0:rise}}>
    <motion.div animate={reduce?{x:'-50%'}:{x:'-50%',y:[0,-8,0]}} transition={{duration:2.6,repeat:Infinity,ease:'easeInOut'}}><DeveloperFigure className="w-full drop-shadow-2xl"/></motion.div>
    <span className="mt-1 block text-center font-mono text-[11px] font-bold tracking-[.25em]" style={{color:world.deep}}>{'</> BUILDING'}</span></motion.div>);
  if(world.id==='business')return(<motion.div aria-hidden="true" className="pointer-events-none absolute bottom-[9%] left-[42%] z-[6] hidden w-[170px] sm:block" style={{x:reduce?0:climbX,y:reduce?0:climbY}}>
    <BusinessFigure className="w-full drop-shadow-2xl"/></motion.div>);
  return(<motion.div aria-hidden="true" className="pointer-events-none absolute bottom-[6%] right-[6%] z-[6] w-[150px] sm:w-[215px]" style={{y:reduce?0:bob}}>
    <motion.div animate={reduce?undefined:{rotate:[-2,2,-2]}} transition={{duration:3.4,repeat:Infinity,ease:'easeInOut'}}><StudentFigure className="w-full drop-shadow-2xl"/></motion.div></motion.div>);
}

/** Each world's own ground / air — the feel of the place, no boxes. */
function WorldDecor({ world, p }: { world: World; p: MotionValue<number> }) {
  const reduce = useReducedMotion() ?? false;
  const drift = useTransform(p, [0, 1], [26, -26]);
  const floorY = useTransform(p, [0, 1], [40, 0]);

  if (world.id === 'games') {
    return (
      <>
        {/* Arcade floor — dotted playfield running to the horizon, no chess here */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[25%] bottom-[-16%] h-[52%]"
          style={{
            y: floorY,
            backgroundImage: `radial-gradient(circle, ${ORANGE}66 5px, transparent 6px), radial-gradient(circle, ${PURPLE}44 4px, transparent 5px)`,
            backgroundSize: '72px 72px, 72px 72px',
            backgroundPosition: '0 0, 36px 36px',
            transform: 'perspective(640px) rotateX(63deg)',
            transformOrigin: 'bottom',
            maskImage: 'linear-gradient(180deg, transparent, black 42%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent, black 42%)',
          }}
        />
        {['12%','38%','64%'].map((l,i)=>(
          <motion.span key={l} aria-hidden="true" className="pointer-events-none absolute select-none text-[44px] leading-none"
            style={{ left:l, top:`${12+i*7}%`, color:[ORANGE,PURPLE,BLUE][i] }}
            animate={reduce?undefined:{y:[0,-14,0],rotate:[0,20,0],scale:[1,1.15,1]}} transition={{duration:3+i,repeat:Infinity,ease:'easeInOut'}}>★</motion.span>
        ))}
        {/* Generic arcade play shapes — More Games has its own motion, not chess again */}
        <motion.span aria-hidden="true" className="pointer-events-none absolute right-[7%] top-[15%] block h-24 w-24 rounded-full border-[16px] sm:h-36 sm:w-36 sm:border-[22px]"
          style={{ borderColor: `${PURPLE}55` }}
          animate={reduce ? undefined : { y: [0, -18, 0], rotate: [0, 24, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.span aria-hidden="true" className="pointer-events-none absolute bottom-[34%] left-[46%] hidden h-14 w-14 rounded-[16px] lg:block"
          style={{ background: `linear-gradient(145deg, ${BLUE}, ${INDIGO})`, boxShadow: `0 24px 36px -18px ${BLUE}` }}
          animate={reduce ? undefined : { y: [0, -26, 0], rotate: [8, 52, 8] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.span aria-hidden="true" className="pointer-events-none absolute right-[24%] top-[24%] hidden h-9 w-9 rounded-full sm:block"
          style={{ background: ORANGE, boxShadow: `0 18px 28px -12px ${ORANGE}` }}
          animate={reduce ? undefined : { y: [0, 34, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-[13%] right-[8%] hidden font-mono text-[12px] font-bold tracking-[0.3em] sm:block" style={{ color: '#9A3412' }}>PLAY · BOUNCE · WIN</span>
      </>
    );
  }

  if (world.id === 'tech') {
    return (
      <>
        {/* Blueprint sheet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${INDIGO}2b 1px, transparent 1px), linear-gradient(90deg, ${INDIGO}2b 1px, transparent 1px), linear-gradient(${INDIGO}14 1px, transparent 1px), linear-gradient(90deg, ${INDIGO}14 1px, transparent 1px)`,
            backgroundSize: '170px 170px, 170px 170px, 34px 34px, 34px 34px',
            maskImage: 'radial-gradient(90% 90% at 70% 40%, black, transparent 92%)',
            WebkitMaskImage: 'radial-gradient(90% 90% at 70% 40%, black, transparent 92%)',
          }}
        />
        <motion.div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[14%] h-[340px] w-[340px] rounded-full border-2 border-dashed sm:h-[480px] sm:w-[480px]" style={{ y: drift, borderColor: `${INDIGO}66` }}
          animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 46, repeat: Infinity, ease: 'linear' }} />
        <motion.span aria-hidden="true" className="pointer-events-none absolute left-[52%] top-[12%] hidden h-[68%] w-[2px] lg:block"
          style={{ background: `linear-gradient(180deg, transparent, ${INDIGO}, transparent)` }}
          animate={reduce ? undefined : { x: [0, 320, 0], opacity: [0.25, 0.9, 0.25] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
        <span aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[14%] hidden h-[340px] w-[340px] items-center justify-center font-mono text-[13px] font-bold tracking-[0.3em] sm:flex sm:h-[480px] sm:w-[480px]" style={{ color: `${INDIGO}aa` }}>Ø 480</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-[12%] left-[6%] font-mono text-[12px] font-bold tracking-[0.3em]" style={{ color: `${INDIGO}99` }}>SCALE 1 : 1 — VOOO LABS</span>
      </>
    );
  }

  if (world.id === 'business') {
    return (
      <>
        {/* Pillars rising as you scroll */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[4%] flex items-end gap-3 sm:gap-5">
          {[0.34, 0.52, 0.72, 0.94].map((h, i) => (
            <Pillar key={h} p={p} at={0.12 + i * 0.14} height={`${h * 72}dvh`} color={BLUE} />
          ))}
        </div>
        <motion.span aria-hidden="true" className="pointer-events-none absolute right-[7%] top-[13%] select-none text-[90px] font-extrabold leading-none sm:text-[130px]" style={{ ...DISPLAY, y: drift, color: 'transparent', WebkitTextStroke: `2px ${BLUE}80` }}>↗</motion.span>
        {[0, 1, 2].map((i) => (
          <motion.span key={i} aria-hidden="true" className="pointer-events-none absolute hidden h-4 w-4 rounded-full sm:block"
            style={{ right: `${18 + i * 13}%`, bottom: `${30 + i * 14}%`, background: i === 2 ? ORANGE : BLUE, boxShadow: `0 14px 24px -10px ${BLUE}` }}
            animate={reduce ? undefined : { y: [0, -16, 0], scale: [1, 1.18, 1] }} transition={{ duration: 2.6 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }} />
        ))}
      </>
    );
  }

  /* education — notebook page */
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(180deg, transparent 0 55px, ${PURPLE}30 55px 57px)`,
          maskImage: 'linear-gradient(180deg, transparent, black 18%, black 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent, black 18%, black 88%, transparent)',
        }}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[7%] w-[3px]" style={{ background: `${ORANGE}66` }} />
      <span aria-hidden="true" className="pointer-events-none absolute left-[2.2%] top-[24%] space-y-16">
        {[0, 1, 2].map((i) => <span key={i} className="block h-5 w-5 rounded-full bg-white shadow-inner ring-2" style={{ ['--tw-ring-color' as string]: `${PURPLE}40` }} />)}
      </span>
      <motion.span aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[15%] select-none text-[80px] leading-none sm:text-[120px]" style={{ y: drift, color: `${PURPLE}66` }}
        animate={reduce ? undefined : { rotate: [8, 20, 8], scale: [1, 1.08, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>★</motion.span>
      <motion.span aria-hidden="true" className="pointer-events-none absolute bottom-[10%] right-[10%] text-[30px]" style={{ ...HAND, color: '#4C1D95' }}
        animate={reduce ? undefined : { rotate: [-4, -1, -4], scale: [1, 1.05, 1] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>A+ · fees done ✓</motion.span>
    </>
  );
}

function Pillar({ p, at, height, color }: { p: MotionValue<number>; at: number; height: string; color: string }) {
  const scaleY = useTransform(p, [at, at + 0.4], [0.25, 1]);
  return (
    <motion.span
      className="block w-12 rounded-t-[14px] sm:w-20"
      style={{
        height, scaleY, transformOrigin: 'bottom',
        background: `linear-gradient(90deg, ${color}30, ${color}85 45%, ${color}40)`,
        boxShadow: `inset 0 2px 0 rgba(255,255,255,0.7)`,
      }}
    />
  );
}

/** Small living visual per product inside a world — each product looks like itself. */
function ProductMark({ slug, accent }: { slug: string; accent: string }) {
  const reduce = useReducedMotion() ?? false;
  const float = reduce ? undefined : { y: [0, -7, 0] };
  const trans = { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const };
  if (slug === 'vooo-chess-3d') {
    return (
      <motion.span aria-hidden="true" className="relative hidden h-24 w-24 shrink-0 overflow-hidden rounded-[22px] shadow-xl ring-1 ring-slate-900/10 md:block"
        style={{ background: 'repeating-conic-gradient(#21104F 0% 25%, #F1E7D3 0% 50%)', backgroundSize: '32px 32px' }}
        animate={float} transition={trans}>
        <span className="absolute inset-0 flex items-center justify-center text-[52px] leading-none text-white drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">♞</span>
      </motion.span>
    );
  }
  if (slug === 'more-games') {
    return (
      <span aria-hidden="true" className="relative hidden h-24 w-24 shrink-0 md:block">
        <motion.span className="absolute left-1 top-2 block h-14 w-14 rounded-full border-[11px]" style={{ borderColor: PURPLE }}
          animate={reduce ? undefined : { y: [0, -9, 0], rotate: [0, 30, 0] }} transition={trans} />
        <motion.span className="absolute bottom-1 right-1 block h-11 w-11 rounded-[13px]" style={{ background: `linear-gradient(145deg, ${BLUE}, ${INDIGO})` }}
          animate={reduce ? undefined : { y: [0, -12, 0], rotate: [10, 48, 10] }} transition={{ ...trans, duration: 2.7 }} />
        <motion.span className="absolute bottom-3 left-3 block h-6 w-6 rounded-full" style={{ background: ORANGE }}
          animate={reduce ? undefined : { y: [0, -16, 0] }} transition={{ ...trans, duration: 1.7 }} />
      </span>
    );
  }
  if (slug === 'vooo-crm') {
    return (
      <span aria-hidden="true" className="hidden h-24 w-24 shrink-0 items-end justify-center gap-2 md:flex">
        {[34, 54, 76, 96].map((h, i) => (
          <motion.span key={h} className="block w-4 rounded-t-lg" style={{ height: h, background: [INDIGO, PURPLE, BLUE, ORANGE][i], transformOrigin: 'bottom' }}
            animate={reduce ? undefined : { scaleY: [0.72, 1, 0.72] }} transition={{ ...trans, duration: 3 + i * 0.4, delay: i * 0.22 }} />
        ))}
      </span>
    );
  }
  return (
    <motion.span aria-hidden="true" className="relative hidden h-24 w-24 shrink-0 overflow-hidden rounded-[18px] bg-white shadow-xl ring-1 ring-slate-900/10 md:block"
      style={{ backgroundImage: `repeating-linear-gradient(180deg, transparent 0 17px, ${PURPLE}45 17px 19px)` }}
      animate={float} transition={trans}>
      <span className="absolute inset-y-0 left-4 w-[3px]" style={{ background: `${ORANGE}99` }} />
      <span className="absolute right-2.5 top-2 text-[30px] leading-none" style={{ color: accent }}>★</span>
      <span className="absolute bottom-2.5 left-6 font-mono text-[11px] font-bold tracking-[0.14em]" style={{ color: '#5B21B6' }}>A+ ✓</span>
    </motion.span>
  );
}

/** Products standing inside the opened world — giant type, hairlines, no cards. */
function WorldInside({ world, onOpen, onClose }: { world: World; onOpen: (slug: string) => void; onClose: () => void }) {
  const reduce = useReducedMotion() ?? false;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="absolute inset-0 z-40 overflow-y-auto"
      style={{
        backgroundColor: '#FFFFFF',
        backgroundImage: `radial-gradient(85% 70% at 82% 0%, ${world.color}38, transparent 60%), linear-gradient(180deg, rgba(255,255,255,0) 0%, ${world.color}1c 70%, ${world.color}2e 100%)`,
      }}
      initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 50% 62%)' }}
      animate={reduce ? { opacity: 1 } : { clipPath: 'circle(150% at 50% 62%)' }}
      exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 50% 62%)' }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      role="region"
      aria-label={`${world.label} products`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-[8%] select-none text-[26vw] font-extrabold leading-none lg:text-[17rem]"
        style={{ ...DISPLAY, color: 'transparent', WebkitTextStroke: `1.5px ${world.color}38` }}
      >
        {world.ghost}
      </span>
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-[104px] sm:px-8 sm:pt-[118px]">
        <button
          type="button" onClick={onClose}
          className="inline-flex items-center gap-2 text-[15px] font-extrabold text-[#2B3A55] transition hover:-translate-x-1 focus-visible:outline-none focus-visible:ring-2"
          style={{ ['--tw-ring-color' as string]: world.color }}
        >
          <ArrowLeft size={17} aria-hidden="true" /> All worlds
        </button>
        <Eyebrow color={world.deep}><span className="mt-6 block">Inside the {world.label} world</span></Eyebrow>
        <h3 className="mt-2 text-[16vw] leading-[0.9] sm:text-8xl lg:text-9xl" style={{ ...FONT_BY_WORLD[world.id], color: INK }}>
          {world.label}<span style={{ color: world.color }}>.</span>
        </h3>

        <div className="mt-10 sm:mt-14">
          {world.slugs.map((slug, i) => {
            const product = PRODUCTS.find((x) => x.slug === slug)!;
            return (
              <motion.button
                key={slug} type="button" onClick={() => onOpen(slug)}
                initial={reduce ? false : { opacity: 0, y: 44 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group flex w-full items-center gap-5 border-t-2 py-7 text-left focus-visible:outline-none sm:py-9"
                style={{ borderColor: `${world.color}40` }}
              >
                <span className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-2">
                  <span className="flex items-center gap-2.5 text-[12px] font-extrabold uppercase tracking-[0.2em]" style={{ color: deepAccent(product.accent) }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: product.accent }} />
                    {STATUS_LABEL[product.status]} · {product.platforms.map((x) => PLATFORM_LABEL[x]).join(' · ')}
                  </span>
                  <span className="mt-2 block text-[11.5vw] leading-[0.95] transition-colors sm:text-7xl lg:text-8xl" style={{ ...(FONT_BY_PRODUCT[slug] ?? DISPLAY), color: INK }}>
                    {product.name}
                  </span>
                  <span className="mt-2.5 block max-w-xl text-[17px] font-semibold leading-snug text-[#3F4E68] sm:text-[19px]">{product.tagline}</span>
                </span>
                <ProductMark slug={slug} accent={product.accent} />
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white shadow-xl transition-transform duration-300 group-hover:rotate-45 sm:h-[72px] sm:w-[72px]"
                  style={{ background: `linear-gradient(145deg, ${world.deep}, ${product.accent})`, boxShadow: `0 22px 40px -16px ${product.accent}` }}
                  aria-hidden="true"
                >
                  <ArrowUpRight size={26} />
                </span>
              </motion.button>
            );
          })}
          <div className="border-t-2" style={{ borderColor: `${world.color}40` }} />
        </div>
        <p className="mt-7 text-[15px] font-semibold text-[#52627A]">Tap a product to see it up close.</p>
      </div>
    </motion.div>
  );
}

function WorldInner({ world, index, p, onOpen }: { world: World; index: number; p: MotionValue<number>; onOpen: (slug: string) => void }) {
  const [inside, setInside] = useState(
    () => new URLSearchParams(window.location.search).get('world') === world.id,
  );
  const reduce = useReducedMotion() ?? false;

  /* Doors slide apart as you scroll into the world. */
  const doorL = useTransform(p, [0, 0.5], ['0%', '-88%']);
  const doorR = useTransform(p, [0, 0.5], ['0%', '88%']);
  const seam = useTransform(p, [0, 0.3], [1, 0]);
  const titleY = useTransform(p, [0, 1], [36, -30]);
  const titleScale = useTransform(p, [0, 0.5, 1], [0.96, 1, 0.94]);
  const ghostX = useTransform(p, [0, 1], ['3%', '-7%']);

  const doorStyle = (side: 'left' | 'right'): React.CSSProperties => ({
    background:
      side === 'left'
        ? `linear-gradient(100deg, ${world.color}30, ${world.color}14 70%, transparent)`
        : `linear-gradient(260deg, ${world.color}30, ${world.color}14 70%, transparent)`,
  });

  return (
    <div
      className="relative h-full w-full"
      style={{ background: `radial-gradient(85% 65% at 75% 6%, ${world.color}26, transparent 62%), linear-gradient(180deg, #FFFFFF 0%, ${world.color}14 68%, ${world.color}22 100%)` }}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-[13%] select-none whitespace-nowrap text-[30vw] font-extrabold leading-none tracking-tight lg:text-[19rem]"
        style={{ ...DISPLAY, x: ghostX, color: 'transparent', WebkitTextStroke: `1.5px ${world.color}26` }}
      >
        {world.ghost} {world.ghost}
      </motion.span>

      {world.variant && (
        <Canvas3D
          variant={world.variant} p={p}
          className="absolute inset-x-0 bottom-0 h-[62%] w-full sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:w-[66%]"
        />
      )}
      <WorldDecor world={world} p={p} />
      <WorldFigure world={world} p={p} />

      {/* The doors */}
      {!reduce && (
        <>
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2" style={{ x: doorL, ...doorStyle('left') }} />
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2" style={{ x: doorR, ...doorStyle('right') }} />
          <motion.span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[3px] -translate-x-1/2" style={{ opacity: seam, background: `linear-gradient(180deg, transparent, ${world.color}, transparent)` }} />
        </>
      )}

      <motion.div
        className="relative z-20 mx-auto w-full max-w-7xl px-5 pt-[108px] sm:px-8 sm:pt-[128px]"
        style={{ y: titleY, scale: titleScale, transformOrigin: 'left center' }}
      >
        <Eyebrow color={world.deep}>World 0{index + 1} · VOOO LABS Products</Eyebrow>
        <h2
          className="mt-3 text-[19vw] leading-[0.88] sm:text-[10rem] lg:text-[13rem]"
          style={{ ...FONT_BY_WORLD[world.id], color: INK, textShadow: `0 22px 56px ${world.color}30` }}
        >
          {world.label}<span style={{ color: world.color }}>.</span>
        </h2>
        <p className="mt-4 max-w-md text-[21px] font-semibold leading-[1.28] tracking-[-0.018em] text-[#2B3A55] sm:text-[26px]">
          {world.line}
          <span className="block text-[#52627A]">Inside: {world.inside}</span>
        </p>
        <button
          type="button" onClick={() => setInside(true)}
          className="group mt-8 inline-flex items-center gap-3 rounded-full py-4 pl-7 pr-6 text-[17px] font-extrabold text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{ background: `linear-gradient(145deg, ${world.deep}, ${world.deep} 62%, ${world.color})`, boxShadow: `0 26px 48px -18px ${world.color}`, ['--tw-ring-color' as string]: world.color }}
        >
          Enter {world.label} world
          <ArrowRight size={19} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </button>
      </motion.div>

      <p aria-hidden="true" className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.32em] text-[#52627A]">
        Scroll — next world
      </p>

      <AnimatePresence>
        {inside && <WorldInside world={world} onOpen={onOpen} onClose={() => setInside(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────── Opening — four doors ───────────────────────── */

function Opening() {
  const reduce = useReducedMotion() ?? false;
  return (
    <section aria-label="VOOO LABS Products — four worlds" className="relative h-[100dvh] overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(60% 70% at 12% 0%, rgba(66,133,244,0.12), transparent 60%), radial-gradient(50% 60% at 30% 100%, rgba(249,115,22,0.10), transparent 60%)' }}
      />
      {/* Four tall doors — hover and one leans open; tap to travel there */}
      <nav aria-label="Product worlds" className="absolute inset-x-0 bottom-0 flex h-48 sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:w-[42%] lg:w-[44%]">
        {WORLDS.map((w, i) => (
          <motion.a
            key={w.id}
            href={`#world-${w.id}`}
            initial={reduce ? false : { y: '100%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.15 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex-1 overflow-hidden transition-[flex] duration-500 ease-out hover:flex-[2.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset"
            style={{ background: `linear-gradient(180deg, ${w.color}24, ${w.color}52 78%, ${w.color}73)`, ['--tw-ring-color' as string]: w.color }}
          >
            <DoorScene id={w.id} /><span aria-hidden="true" className="absolute inset-y-0 left-0 z-10 w-[3px] bg-white/80" />
            <span
              className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/92 px-2 py-3 text-[16px] font-extrabold uppercase tracking-[0.3em] shadow-lg backdrop-blur sm:bottom-auto sm:top-24 sm:text-[19px]"
              style={{ color: w.deep, writingMode: 'vertical-rl' }}
            >
              {w.label}
            </span>
            <span aria-hidden="true" className="absolute bottom-6 left-1/2 z-20 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white/92 text-[22px] font-extrabold shadow-lg transition-transform duration-300 group-hover:translate-y-1.5 sm:flex" style={{ color: w.deep }}>↓</span>
          </motion.a>
        ))}
      </nav>

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-5 pt-[112px] sm:px-8 sm:pt-[140px]">
        <Eyebrow color={PURPLE}>VOOO LABS · Our own products</Eyebrow>
        <h1 aria-label="VOOO Worlds" className="pointer-events-auto mt-3 w-fit text-[17vw] font-extrabold leading-[0.86] tracking-[-0.04em] sm:text-[5.75rem] lg:text-[8.5rem] xl:text-[10rem]" style={{ ...DISPLAY, color: INK }}>
          <span aria-hidden="true" className="flex">
            {[['V',BLUE],['O',INDIGO],['O',PURPLE],['O',ORANGE]].map(([ch,c],i)=>(
              <motion.span key={i} className="inline-block cursor-default" style={{color:c}}
                initial={reduce?false:{y:90,rotate:i%2?7:-7,opacity:0}}
                animate={{y:0,rotate:0,opacity:1}}
                transition={{delay:0.08*i,type:'spring',stiffness:210,damping:15}}
                whileHover={reduce?undefined:{y:-16,rotate:i%2?-6:6,scale:1.08}}>{ch}</motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="flex overflow-hidden pb-[0.08em]">
            {'Worlds'.split('').map((ch,i)=>(
              <motion.span key={i} className="inline-block"
                initial={reduce?false:{y:'110%'}}
                animate={reduce?undefined:{y:[ '110%','0%','0%','-6%','0%']}}
                transition={{delay:0.35+0.07*i,duration:1.15,times:[0,0.45,0.72,0.86,1],ease:[0.22,1,0.36,1]}}
                whileHover={reduce?undefined:{y:-12,color:[BLUE,INDIGO,PURPLE,ORANGE][i%4]}}>{ch}</motion.span>
            ))}
            <motion.span className="inline-block" style={{color:ORANGE}}
              initial={reduce?false:{scale:0}} animate={{scale:1}}
              transition={{delay:0.95,type:'spring',stiffness:300,damping:12}}>.</motion.span>
          </span>
        </h1>
        {/* Kinetic marquee — the four worlds in motion */}
        <div aria-hidden="true" className="mt-6 w-[min(620px,88vw)] sm:w-[min(460px,52vw)] lg:w-[min(620px,52vw)] overflow-hidden border-y-2 border-[#101A33]/10 py-2.5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <motion.div className="flex w-max whitespace-nowrap text-[15px] font-extrabold uppercase tracking-[0.24em]"
            animate={reduce?undefined:{x:['0%','-50%']}} transition={{duration:16,repeat:Infinity,ease:'linear'}}>
            {[0,1].map(k=>(
              <span key={k} className="flex gap-8 pr-8">
                <span style={{...FONT_BY_WORLD.games,color:'#9A3412'}}>Play ★</span>
                <span style={{...FONT_BY_WORLD.tech,color:'#312E81'}}>Build_</span>
                <span style={{...FONT_BY_WORLD.business,color:'#1E40AF'}}>Grow ↗</span>
                <span style={{...FONT_BY_WORLD.education,color:'#4C1D95'}}>Learn</span>
                <span style={{...FONT_BY_WORLD.games,color:'#9A3412'}}>Play ★</span>
                <span style={{...FONT_BY_WORLD.tech,color:'#312E81'}}>Build_</span>
                <span style={{...FONT_BY_WORLD.business,color:'#1E40AF'}}>Grow ↗</span>
                <span style={{...FONT_BY_WORLD.education,color:'#4C1D95'}}>Learn</span>
              </span>
            ))}
          </motion.div>
        </div>
        <p className="mt-5 max-w-md sm:max-w-[52vw] lg:max-w-md text-[20px] font-semibold leading-[1.3] tracking-[-0.018em] text-[#2B3A55] sm:text-[25px]">
          Games, software and tools we built ourselves.
          <span className="block text-[#52627A]">Scroll to travel. Tap a world to go inside.</span>
        </p>
        <p className="mt-7 inline-flex items-center gap-2.5 text-[15px] font-extrabold text-[#2B3A55]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F97316]" />
          </span>
          Vooo Chess 3D is live on Google Play
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── Product window ───────────────────────── */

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
          <span className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.18em] shadow-sm ring-1 ring-slate-900/[0.06] backdrop-blur" style={{ color: deepAccent(product.accent) }}>
            {STATUS_LABEL[product.status]}
          </span>
        </div>

        <div className="relative px-6 pb-10 pt-8 sm:px-10 sm:py-12 lg:overflow-y-auto">
          <Eyebrow color={deepAccent(product.accent)}>{CATEGORY_LABEL[product.category]} · {product.platforms.map((x) => PLATFORM_LABEL[x]).join(' · ')}</Eyebrow>
          <h2 className="mt-3 text-[15vw] leading-[0.92] text-[#101A33] sm:text-7xl" style={FONT_BY_PRODUCT[product.slug] ?? DISPLAY}>
            {product.name}<span style={{ color: product.accent }}>.</span>
          </h2>
          <p className="mt-5 text-[21px] font-semibold leading-[1.3] tracking-[-0.018em] text-[#1E2B45]">{product.tagline}</p>
          <p className="mt-4 text-[17px] font-medium leading-relaxed text-[#3F4E68]">{product.description}</p>

          <ul className="mt-8 space-y-3">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[17px] font-bold text-[#1E2B45]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white" style={{ background: deepAccent(product.accent) }}>
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          {product.facts && (
            <dl className="mt-9 grid grid-cols-2 gap-x-6 sm:grid-cols-4">
              {product.facts.map((f) => (
                <div key={f.label} className="border-t-2 py-3" style={{ borderColor: `${product.accent}45` }}>
                  <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#64748B]">{f.label}</dt>
                  <dd className="mt-0.5 text-[16px] font-extrabold text-slate-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {product.gallery && product.gallery.length > 0 && (
            <div className="mt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#64748B]">Screenshots</p>
              <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {product.gallery.map((src, i) => (
                  <img key={src} src={src} alt={`${product.name} screenshot ${i + 1}`} loading="lazy"
                    className="aspect-[9/16] w-40 shrink-0 snap-start rounded-3xl object-cover shadow-lg ring-1 ring-slate-900/10 sm:w-48" />
                ))}
              </div>
            </div>
          )}

          <p className="mt-9 border-t-2 pt-5 text-[15px] font-semibold leading-relaxed text-[#3F4E68]" style={{ borderColor: `${product.accent}45` }}>
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#64748B]">Made for</span>
            <span className="mt-1 block text-[16px] text-[#1E2B45]">{product.audience}</span>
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
              <p className="mt-3 text-[14px] font-semibold text-[#52627A]">Live on Google Play — free, 24 MB, no ads. Android 7.0 and up.</p>
            </div>
          ) : (
            <p className="mt-8 inline-flex rounded-full px-5 py-3 text-[15px] font-extrabold text-white shadow-lg" style={{ background: deepAccent(product.accent) }}>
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
  /* Products-only display fonts — loaded here so other pages stay light. */
  useEffect(() => {
    if (document.getElementById('products-fonts')) return;
    const link = document.createElement('link');
    link.id = 'products-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Baloo+2:wght@600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,900&family=Caveat:wght@600;700&display=swap';
    document.head.appendChild(link);
  }, []);

  const [selected, setSelected] = useState<Product | null>(() => {
    const slug = new URLSearchParams(window.location.search).get('product');
    return PRODUCTS.find((x) => x.slug === slug) ?? null;
  });
  const open = (slug: string) => setSelected(PRODUCTS.find((x) => x.slug === slug) ?? null);

  /* Deep link: /products?world=games travels to that world and opens it. */
  useEffect(() => {
    const world = new URLSearchParams(window.location.search).get('world');
    if (!world) return;
    const t = window.setTimeout(() => {
      document.getElementById(`world-${world}`)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    }, 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="page-wrap bg-[#FBFBFD]">
      <div className="sr-only">
        <p>
          VOOO LABS Products: software and games built by VOOO LABS itself, in four worlds —
          Games, Tech, Business and Education.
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

      <Opening />
      {WORLDS.map((world, i) => (
        <Scene key={world.id} id={`world-${world.id}`} label={`${world.label} world — VOOO LABS products`}>
          {(p) => <WorldInner world={world} index={i} p={p} onOpen={open} />}
        </Scene>
      ))}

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
          <h2 className="text-[11vw] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#101A33] sm:text-6xl lg:text-7xl" style={DISPLAY}>
            Your product
            <span className="block" style={{ color: PURPLE }}>could be next.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] font-medium leading-relaxed text-[#3F4E68] sm:text-lg">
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

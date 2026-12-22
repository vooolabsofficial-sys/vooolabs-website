import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import { whatsappLink } from '../../content/company';
import { useScrollChoreography } from '../../hooks/useScrollChoreography';
import VoooolabsLogo from './VoooolabsLogo';

/* Logo colours — one colour per lane, never green. */
const C = {
  blue: '#4285F4',
  indigo: '#5B5BD6',
  purple: '#7C3AED',
  orange: '#F97316',
  navy: '#0A0F1E',
};

const navLinks = [
  { path: '/', label: 'Home', color: C.blue },
  { path: '/services', label: 'Services', color: C.purple, mega: 'services' as const },
  { path: '/seo-ai', label: 'Google & AI', color: C.orange, mega: 'seo' as const },
  { path: '/products', label: 'Products', color: C.purple },
  { path: '/about', label: 'About', color: C.indigo },
  { path: '/contact', label: 'Contact', color: C.navy },
];

type MegaKey = 'services' | 'seo';

const megaPanels: Record<
  MegaKey,
  { items: { path: string; label: string; line: string; color: string }[] }
> = {
  services: {
    items: [
      { path: '/services/websites', label: 'Business Websites', line: 'A website that brings enquiries', color: C.blue },
      { path: '/services/web-apps', label: 'Web Apps & Portals', line: 'Customers open it in one tap', color: C.indigo },
      { path: '/services/business-software', label: 'Business Software', line: 'Stop losing customers in Excel', color: C.purple },
      { path: '/seo-ai', label: 'Google & AI', line: 'SEO, GEO & AEO — be found, be chosen.', color: C.orange },
    ],
  },
  seo: {
    items: [
      { path: '/seo-ai/google-seo', label: 'Google SEO', line: 'Climb to the first call', color: C.orange },
      { path: '/seo-ai/ai-search', label: 'AI Search · GEO/AEO', line: 'When customers ask AI, hear your name', color: C.purple },
      { path: '/seo-ai/google-maps', label: 'Google Maps', line: 'Nearby customers find you first', color: C.indigo },
      { path: '/seo-ai/google-ads', label: 'Google Ads', line: 'Budget in your hands', color: C.navy },
    ],
  },
};

/* Liquid glass — transparent, blur + saturate, aat chamak. Fakt pill/panel var.
   'solid' = Products page sathi: dark world strips var pan links vachata yavet
   mhanun backing jast pandhra, pan glass chamak/glow tasach. */
const glass = (level: 'soft' | 'strong' | 'solid'): React.CSSProperties => ({
  background:
    level === 'solid'
      ? 'linear-gradient(180deg, rgba(255,255,255,0.97), rgba(255,255,255,0.93) 55%, rgba(255,255,255,0.96))'
      : level === 'strong'
        ? 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.78) 55%, rgba(255,255,255,0.86))'
        : 'linear-gradient(180deg, rgba(255,255,255,0.82), rgba(255,255,255,0.62) 55%, rgba(255,255,255,0.74))',
  backdropFilter: 'blur(16px) saturate(1.55)',
  WebkitBackdropFilter: 'blur(16px) saturate(1.55)',
  boxShadow:
    level === 'soft'
      ? 'inset 0 1px 0 rgba(255,255,255,0.98), inset 0 0 0 1px rgba(10,15,30,0.07), 0 14px 34px -18px rgba(10,15,30,0.3)'
      : 'inset 0 1px 0 rgba(255,255,255,1), inset 0 0 0 1px rgba(10,15,30,0.08), 0 22px 44px -20px rgba(10,15,30,0.38)',
});

/* Pill chya khali 4-rang resha — scroll barobar ek-ek rang bharato. */
function ProgressSegment({
  progress,
  index,
  color,
}: {
  progress: ReturnType<typeof useSpring>;
  index: number;
  color: string;
}) {
  const scaleX = useTransform(progress, [index / 4, (index + 1) / 4], [0, 1]);
  return (
    <span className="relative h-full flex-1 overflow-hidden" style={{ background: `${color}22` }}>
      <motion.span className="absolute inset-0 origin-left" style={{ scaleX, background: color }} />
    </span>
  );
}

export default function Navbar() {
  const location = useLocation();
  const { scrolled } = useScrollChoreography();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mega, setMega] = useState<MegaKey | null>(null);
  // Click nantar pointer tyach link var asla tari panel parat ughadu naye —
  // pointer baher jaun parat aalyavarach hover panel chalu hoto.
  const [megaSuppressed, setMegaSuppressed] = useState(false);
  const closeMega = () => {
    setMega(null);
    setMegaSuppressed(true);
  };
  const [prevPathname, setPrevPathname] = useState(location.pathname);


  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    if (menuOpen) setMenuOpen(false);
    if (mega) setMega(null);
  }

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const checkIsActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/services') return location.pathname.startsWith('/services');
    if (path === '/seo-ai') return location.pathname.startsWith('/seo-ai');
    return location.pathname === path;
  };

  const panel = mega ? megaPanels[mega] : null;
  const spring = reduce
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 320, damping: 32 };

  return (
    /* Baher extra bar kahich nahi — fakt center var floating pill. */
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[1000] select-none px-3 pt-3 sm:px-5">
      <motion.div
        initial={reduce ? false : { y: -70, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={spring}
        className="pointer-events-auto relative mx-auto w-full max-w-[1160px]"
        onMouseLeave={() => {
          setMega(null);
          setHovered(null);
          setMegaSuppressed(false);
        }}
      >
        {/* Floating liquid-glass pill */}
        <motion.nav
          role="navigation"
          aria-label="Main navigation"
className="relative overflow-hidden rounded-full"
          style={glass(
            location.pathname.startsWith('/products')
              ? 'solid'
              : scrolled || !!panel || menuOpen
                ? 'strong'
                : 'soft',
          )}
        >
          {/* Aat chamak + rang glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/60 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(360px 70px at 10% 0%, rgba(66,133,244,0.16), transparent 70%), radial-gradient(360px 70px at 90% 0%, rgba(249,115,22,0.15), transparent 70%)',
            }}
          />
          <div
className="relative flex h-[60px] items-center justify-between gap-2 pl-4 pr-2 sm:h-[64px] sm:pl-6 sm:pr-2.5 lg:gap-4"
          >
            <Link
              to="/"
              onClick={closeMega}
              className="flex min-h-[48px] shrink-0 items-center rounded-full outline-none transition-transform duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#4285F4]"
              aria-label="VOOO LABS Home"
            >
              <VoooolabsLogo surface="light" className="h-[27px] w-auto sm:h-[30px]" />
            </Link>

            {/* Desktop links — proper, vachayla sopa font */}
            <div
              className="relative hidden items-center gap-0.5 lg:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {navLinks.map((link) => {
                const isActive = checkIsActive(link.path);
                const isHovered = hovered === link.path;
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onMouseEnter={() => {
                      setHovered(link.path);
                      setMega(megaSuppressed ? null : link.mega ?? null);
                    }}
                    onFocus={() => {
                      setHovered(link.path);
                      if (link.mega && !megaSuppressed) setMega(link.mega);
                    }}
                    onClick={closeMega}
                    aria-haspopup={link.mega ? 'true' : undefined}
                    aria-expanded={link.mega ? mega === link.mega : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className="relative z-10 flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[15.5px] font-semibold tracking-[-0.01em] outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] xl:px-4"
                    style={{ color: isActive || isHovered ? link.color : '#1E293B' }}
                  >
                    {(isHovered || isActive) && (
                      <motion.span
                        layoutId={isHovered ? 'nav-hover-pill' : undefined}
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{
                          background: `${link.color}${isHovered ? '1F' : '14'}`,
                          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.85), inset 0 0 0 1px ${link.color}33`,
                        }}
                        transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      />
                    )}
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: link.color }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                    {link.mega && (
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${
                          mega === link.mega ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </NavLink>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                to="/contact"
                onClick={closeMega}
                className="group relative hidden h-11 items-center gap-2 overflow-hidden rounded-full px-5 text-[15px] font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] sm:flex"
                style={{
                  background: `linear-gradient(120deg, ${C.navy} 30%, ${C.indigo} 75%, ${C.purple})`,
                  boxShadow: '0 12px 28px -10px rgba(10,15,30,0.55), inset 0 1px 0 rgba(255,255,255,0.35)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
                />
                <span className="relative">Start a Project</span>
                <ArrowRight
                  size={16}
                  className="relative transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              {/* Mobile menu button — pill madhech */}
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] lg:hidden"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.85), rgba(255,255,255,0.45))',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.95), inset 0 0 0 1px rgba(255,255,255,0.7), 0 8px 20px -8px rgba(10,15,30,0.35)',
                }}
              >
                {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Pill chya aat 4-colour scroll progress — rounded ends, pill curve shi julte */}
          <div aria-hidden="true" className="absolute inset-x-14 bottom-[3px] flex h-[3px] overflow-hidden rounded-full">
            <ProgressSegment progress={progress} index={0} color={C.blue} />
            <ProgressSegment progress={progress} index={1} color={C.indigo} />
            <ProgressSegment progress={progress} index={2} color={C.purple} />
            <ProgressSegment progress={progress} index={3} color={C.orange} />
          </div>
        </motion.nav>

        {/* Mega glass panel — pill khali tarangto */}
        <AnimatePresence initial={false}>
          {panel && (
            <motion.div
              key={mega}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99, transition: { duration: 0.15 } }}
              transition={spring}
              className="absolute right-0 top-[calc(100%+10px)] hidden w-[min(940px,100%)] overflow-hidden rounded-[26px] lg:block"
              style={glass('strong')}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-16 rounded-full bg-gradient-to-b from-white/55 to-transparent"
              />
              <div className="relative grid grid-cols-4 gap-2.5 p-3">
                {panel.items.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={reduce ? false : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 340, damping: 28 }}
                  >
                    <Link
                      to={item.path}
                      onClick={closeMega}
                      className="group relative block h-full min-h-[104px] overflow-hidden rounded-2xl p-4 outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2"
                      style={{
                        background:
                          'linear-gradient(160deg, rgba(255,255,255,0.88), rgba(255,255,255,0.52))',
                        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.95), inset 0 0 0 1px rgba(255,255,255,0.7), 0 14px 30px -16px ${item.color}66`,
                        ['--tw-ring-color' as string]: item.color,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1.5"
                        style={{ background: item.color }}
                      />
                      <span className="block text-[16px] font-bold leading-snug text-slate-900">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block text-[14px] leading-snug text-slate-500">
                        {item.line}
                      </span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="mt-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        style={{ color: item.color }}
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile glass menu — pill khali tarangto */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99 }}
              transition={spring}
              className="absolute inset-x-0 top-[calc(100%+10px)] max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain rounded-[26px] lg:hidden"
              style={glass('strong')}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-16 rounded-full bg-gradient-to-b from-white/55 to-transparent"
              />
              <div className="relative px-4 pb-5 pt-3">
                <nav aria-label="Mobile menu">
                  {navLinks.map((link, i) => {
                    const isActive = checkIsActive(link.path);
                    return (
                      <motion.span
                        key={link.path}
                        initial={reduce ? false : { x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.04 + i * 0.05, type: 'spring', stiffness: 360, damping: 28 }}
                        className="block"
                      >
                        <Link
                          to={link.path}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className="flex min-h-[52px] items-center gap-3.5 rounded-2xl px-4 text-[18px] font-bold text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] active:bg-slate-900/[0.06]"
                          style={
                            isActive
                              ? { color: link.color, background: `${link.color}14` }
                              : undefined
                          }
                        >
                          <span
                            className="h-3 w-3 shrink-0 rounded-full"
                            style={{ background: link.color }}
                            aria-hidden="true"
                          />
                          {link.label}
                          {isActive && (
                            <span
                              className="ml-auto rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white"
                              style={{ background: link.color }}
                            >
                              You are here
                            </span>
                          )}
                        </Link>
                      </motion.span>
                    );
                  })}
                </nav>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {megaPanels.services.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[48px] items-center gap-2.5 rounded-xl px-3 text-[13.5px] font-semibold leading-tight text-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]"
                      style={{
                        background: 'rgba(255,255,255,0.65)',
                        boxShadow: `inset 0 0 0 1px ${item.color}33`,
                      }}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ background: item.color }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-4 flex gap-2.5">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[54px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#0A0F1E] px-2 text-[15px] font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] active:scale-[0.98]"
                  >
                    <MessageSquare size={17} className="shrink-0" aria-hidden="true" /> WhatsApp team
                  </a>
                  <Link
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl text-[16px] font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] active:scale-[0.98]"
                    style={{
                      background: `linear-gradient(120deg, ${C.indigo}, ${C.purple} 60%, ${C.orange})`,
                    }}
                  >
                    Start a Project <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
                <p className="pt-4 text-center text-[12px] text-slate-500">
                  Online studio · Serving Maharashtra · Proper billing
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}

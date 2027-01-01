import React, { Suspense, startTransition, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import FixedBottomBar from './components/shared/FixedBottomBar';
import RouteSeo from './components/shared/RouteSeo';
const StudioAiModal = React.lazy(() => import('./components/shared/StudioAiModal'));
import NetworkStatusGuard from './components/shared/NetworkStatusGuard';
import AppErrorBoundary from './components/shared/AppErrorBoundary';
import VoooolabsLogo from './components/shared/VoooolabsLogo';

// Eagerly imported primary landing page for zero-CLS and instant First Paint
import HomePage from './pages/HomePage';

// Route-level code splitting for secondary routes. Each loader is kept so a
// link hover/focus/touch can preload that page's chunk before the click —
// the page then opens instantly instead of flashing the loading splash.
const routeLoaders: Record<string, () => Promise<{ default: React.ComponentType<Record<string, unknown>> }>> = {
  '/products': () => import('./pages/ProductsPage'),
  '/services': () => import('./pages/ServicesPage'),
  '/services/websites': () => import('./pages/WebsiteServicePage'),
  '/services/web-apps': () => import('./pages/WebAppsServicePage'),
  '/services/pwa-software': () => import('./pages/PwaServicePage'),
  '/services/android-apps': () => import('./pages/AndroidAppsServicePage'),
  '/services/business-software': () => import('./pages/BusinessSoftwareServicePage'),
  '/seo-ai': () => import('./pages/SeoAiPage'),
  '/seo-ai/google-seo': () => import('./pages/GoogleSeoPage'),
  '/seo-ai/ai-search': () => import('./pages/AiSearchPage'),
  '/seo-ai/google-maps': () => import('./pages/GoogleMapsPage'),
  '/seo-ai/google-ads': () => import('./pages/GoogleAdsPage'),
  '/about': () => import('./pages/AboutPage'),
  '/about/vrushabh-shinde': () => import('./pages/FounderPage'),
  '/about/co-founders': () => import('./pages/CoFoundersPage'),
  '/website-company-in-pune': () => import('./pages/PunePage'),
  '/website-company-in-mumbai': () => import('./pages/MumbaiPage'),
  '/website-company-in-nashik': () => import('./pages/NashikPage'),
  '/website-company-in-kolhapur': () => import('./pages/KolhapurPage'),
  '/website-company-in-satara': () => import('./pages/SataraPage'),
  '/website-company-in-sangli': () => import('./pages/SangliPage'),
  '/website-company-in-solapur': () => import('./pages/SolapurPage'),
  '/guides/small-business-website-cost-maharashtra': () => import('./pages/WebsiteCostGuidePage'),
  '/guides/website-vs-instagram-google-profile-maharashtra': () => import('./pages/WebsiteVsSocialGuidePage'),
  '/contact': () => import('./pages/ContactPage'),
  '/legal': () => import('./pages/LegalPolicyPage'),
  '/legal/terms': () => import('./pages/LegalPolicyPage'),
  '/legal/refunds': () => import('./pages/LegalPolicyPage'),
  '/legal/ip-ownership': () => import('./pages/LegalPolicyPage'),
  '/legal/privacy': () => import('./pages/LegalPolicyPage'),
};
const ProductsPage = React.lazy(routeLoaders['/products']);
const ServicesPage = React.lazy(routeLoaders['/services']);
const WebsiteServicePage = React.lazy(routeLoaders['/services/websites']);
const WebAppsServicePage = React.lazy(routeLoaders['/services/web-apps']);
const PwaServicePage = React.lazy(routeLoaders['/services/pwa-software']);
const AndroidAppsServicePage = React.lazy(routeLoaders['/services/android-apps']);
const BusinessSoftwareServicePage = React.lazy(routeLoaders['/services/business-software']);
const SeoAiPage = React.lazy(routeLoaders['/seo-ai']);
const GoogleSeoPage = React.lazy(routeLoaders['/seo-ai/google-seo']);
const AiSearchPage = React.lazy(routeLoaders['/seo-ai/ai-search']);
const GoogleMapsPage = React.lazy(routeLoaders['/seo-ai/google-maps']);
const GoogleAdsPage = React.lazy(routeLoaders['/seo-ai/google-ads']);
const AboutPage = React.lazy(routeLoaders['/about']);
const FounderPage = React.lazy(routeLoaders['/about/vrushabh-shinde']);
const CoFoundersPage = React.lazy(routeLoaders['/about/co-founders']);
const PunePage = React.lazy(routeLoaders['/website-company-in-pune']);
const MumbaiPage = React.lazy(routeLoaders['/website-company-in-mumbai']);
const NashikPage = React.lazy(routeLoaders['/website-company-in-nashik']);
const KolhapurPage = React.lazy(routeLoaders['/website-company-in-kolhapur']);
const SataraPage = React.lazy(routeLoaders['/website-company-in-satara']);
const SangliPage = React.lazy(routeLoaders['/website-company-in-sangli']);
const SolapurPage = React.lazy(routeLoaders['/website-company-in-solapur']);
const WebsiteCostGuidePage = React.lazy(routeLoaders['/guides/small-business-website-cost-maharashtra']);
const WebsiteVsSocialGuidePage = React.lazy(routeLoaders['/guides/website-vs-instagram-google-profile-maharashtra']);
const ContactPage = React.lazy(routeLoaders['/contact']);
const LegalPolicyPage = React.lazy(routeLoaders['/legal']);
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

const preloadedRoutes = new Set<string>();
function preloadRoute(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const loader = routeLoaders[path];
  if (!loader || preloadedRoutes.has(path)) return;
  preloadedRoutes.add(path);
  // A failed preload is not fatal: forget it so the real navigation retries.
  loader().catch(() => preloadedRoutes.delete(path));
}

import type { Variants } from 'framer-motion';

// Enter-only: the old page stays until the new one is ready (transition
// navigation below), then the new page appears solid instantly with only a
// tiny y-settle — opacity never drops, so there is no white/faded flash.
const pageVariants: Variants = {
  initial: { opacity: 1, y: 6 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }
};
const reducedPageVariants: Variants = {
  initial: { opacity: 1, y: 0 },
  animate: { opacity: 1, y: 0, transition: { duration: 0 } }
};

// Loading fallback with reserved viewport height to eliminate CLS. The
// logo/dots appear only if the page is genuinely slow (>300ms) — a fast
// load never flashes the splash.
function MinimalLoadingFallback() {
  const [showSplash, setShowSplash] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(true), 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden select-none"
      role="status"
      aria-label="Loading page"
      aria-busy="true"
    >
      {showSplash && (
        <>
          <div className="flex items-center justify-center mb-4">
            <VoooolabsLogo
              surface="light"
              className="h-8 sm:h-10 w-auto"
              decorative={false}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" style={{ animationDelay: '300ms' }} />
          </div>
        </>
      )}
    </div>
  );
}

// The very first page appears as-is; only later page changes get the
// tiny y-settle (never an opacity fade).
let hasEnteredOnce = false;

function PageWrapper({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const animateEnter = hasEnteredOnce;
  useEffect(() => { hasEnteredOnce = true; }, []);
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      variants={reduceMotion ? reducedPageVariants : pageVariants}
      initial={animateEnter ? 'initial' : false}
      animate="animate"
      className="min-h-screen pb-24 overflow-x-clip w-full outline-none focus:outline-none"
    >
      {children}
    </motion.main>
  );
}

function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();

  // Navigate inside a React transition: the current page stays on screen
  // until the next page is ready, so there is no blank white gap or splash
  // flash between pages. Capture phase + preventDefault stops React
  // Router's own click handling; the link's own onClick (e.g. closing the
  // mobile menu) still runs.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.origin !== window.location.origin) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      // Same-page links (skip link, hash jumps, query-only changes) keep
      // their normal behaviour.
      if (anchor.pathname === window.location.pathname) return;
      const next = anchor.pathname + anchor.search + anchor.hash;
      event.preventDefault();
      preloadRoute(anchor.pathname);
      startTransition(() => navigate(next));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  // Scroll to top cleanly on route navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Suspense fallback={<MinimalLoadingFallback />}>
      <Routes location={location}>
        <Route path="/" element={<PageWrapper key={location.pathname}><HomePage /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper key={location.pathname}><ServicesPage /></PageWrapper>} />
        <Route path="/services/websites" element={<PageWrapper key={location.pathname}><WebsiteServicePage /></PageWrapper>} />
        <Route path="/services/web-apps" element={<PageWrapper key={location.pathname}><WebAppsServicePage /></PageWrapper>} />
        <Route path="/services/pwa-software" element={<PageWrapper key={location.pathname}><PwaServicePage /></PageWrapper>} />
        <Route path="/services/android-apps" element={<PageWrapper key={location.pathname}><AndroidAppsServicePage /></PageWrapper>} />
        <Route path="/services/business-software" element={<PageWrapper key={location.pathname}><BusinessSoftwareServicePage /></PageWrapper>} />
        <Route path="/seo-ai" element={<PageWrapper key={location.pathname}><SeoAiPage /></PageWrapper>} />
        <Route path="/seo-ai/google-seo" element={<PageWrapper key={location.pathname}><GoogleSeoPage /></PageWrapper>} />
        <Route path="/seo-ai/ai-search" element={<PageWrapper key={location.pathname}><AiSearchPage /></PageWrapper>} />
        <Route path="/seo-ai/google-maps" element={<PageWrapper key={location.pathname}><GoogleMapsPage /></PageWrapper>} />
        <Route path="/seo-ai/google-ads" element={<PageWrapper key={location.pathname}><GoogleAdsPage /></PageWrapper>} />
        <Route path="/products" element={<PageWrapper key={location.pathname}><ProductsPage /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper key={location.pathname}><AboutPage /></PageWrapper>} />
        <Route path="/about/vrushabh-shinde" element={<PageWrapper key={location.pathname}><FounderPage /></PageWrapper>} />
        <Route path="/about/co-founders" element={<PageWrapper key={location.pathname}><CoFoundersPage /></PageWrapper>} />
        <Route path="/website-company-in-pune" element={<PageWrapper key={location.pathname}><PunePage /></PageWrapper>} />
        <Route path="/website-company-in-mumbai" element={<PageWrapper key={location.pathname}><MumbaiPage /></PageWrapper>} />
        <Route path="/website-company-in-nashik" element={<PageWrapper key={location.pathname}><NashikPage /></PageWrapper>} />
        <Route path="/website-company-in-kolhapur" element={<PageWrapper key={location.pathname}><KolhapurPage /></PageWrapper>} />
        <Route path="/website-company-in-satara" element={<PageWrapper key={location.pathname}><SataraPage /></PageWrapper>} />
        <Route path="/website-company-in-sangli" element={<PageWrapper key={location.pathname}><SangliPage /></PageWrapper>} />
        <Route path="/website-company-in-solapur" element={<PageWrapper key={location.pathname}><SolapurPage /></PageWrapper>} />
        <Route path="/guides/small-business-website-cost-maharashtra" element={<PageWrapper key={location.pathname}><WebsiteCostGuidePage /></PageWrapper>} />
        <Route path="/guides/website-vs-instagram-google-profile-maharashtra" element={<PageWrapper key={location.pathname}><WebsiteVsSocialGuidePage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper key={location.pathname}><ContactPage /></PageWrapper>} />
        <Route path="/legal" element={<PageWrapper key={location.pathname}><LegalPolicyPage activePolicy="terms" /></PageWrapper>} />
        <Route path="/legal/terms" element={<PageWrapper key={location.pathname}><LegalPolicyPage activePolicy="terms" /></PageWrapper>} />
        <Route path="/legal/refunds" element={<PageWrapper key={location.pathname}><LegalPolicyPage activePolicy="refunds" /></PageWrapper>} />
        <Route path="/legal/ip-ownership" element={<PageWrapper key={location.pathname}><LegalPolicyPage activePolicy="ip-ownership" /></PageWrapper>} />
        <Route path="/legal/privacy" element={<PageWrapper key={location.pathname}><LegalPolicyPage activePolicy="privacy" /></PageWrapper>} />
        <Route path="*" element={<PageWrapper key={location.pathname}><NotFoundPage /></PageWrapper>} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  // Preload a page's chunk as soon as the visitor shows intent — hover,
  // keyboard focus, touch or press on any internal link — so the click
  // itself opens the page instantly with no loader flash.
  useEffect(() => {
    const onIntent = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.origin !== window.location.origin) return;
      preloadRoute(anchor.pathname);
    };
    const events = ['pointerover', 'pointerdown', 'focusin', 'touchstart'] as const;
    events.forEach(name => document.addEventListener(name, onIntent, { passive: true }));
    return () => events.forEach(name => document.removeEventListener(name, onIntent));
  }, []);

  // Initialize Lenis smooth scroll with clean rAF cleanup and reduced-motion detection
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      // Gentle lerp: wheel feels smooth but never laggy or sticky.
      // Touch stays native (syncTouch off) so phones never fight the finger.
      lerp: 0.1,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1,
      syncTouch: false,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0A0F1E] focus:text-white focus:text-xs focus:font-mono focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#4285F4]"
          >
            Skip to main content
          </a>
          <RouteSeo />
          <NetworkStatusGuard />
          <Suspense fallback={null}><StudioAiModal /></Suspense>
          <Navbar />
          <FixedBottomBar />
          <AppRoutes />
          <Footer />
        </BrowserRouter>
      </MotionConfig>
    </AppErrorBoundary>
  );
}

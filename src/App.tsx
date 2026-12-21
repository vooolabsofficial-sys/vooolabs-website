import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import FixedBottomBar from './components/shared/FixedBottomBar';
import TopRouteProgressBar from './components/shared/TopRouteProgressBar';
import RouteSeo from './components/shared/RouteSeo';
const StudioAiModal = React.lazy(() => import('./components/shared/StudioAiModal'));
import NetworkStatusGuard from './components/shared/NetworkStatusGuard';
import AppErrorBoundary from './components/shared/AppErrorBoundary';
import VoooolabsLogo from './components/shared/VoooolabsLogo';

// Eagerly imported primary landing page for zero-CLS and instant First Paint
import HomePage from './pages/HomePage';
const ProductsPage = React.lazy(() => import('./pages/ProductsPage'));

// Route-level code splitting using React.lazy() for secondary routes
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const WebsiteServicePage = React.lazy(() => import('./pages/WebsiteServicePage'));
const WebAppsServicePage = React.lazy(() => import('./pages/WebAppsServicePage'));
const BusinessSoftwareServicePage = React.lazy(() => import('./pages/BusinessSoftwareServicePage'));
const SeoAiPage = React.lazy(() => import('./pages/SeoAiPage'));
const GoogleSeoPage = React.lazy(() => import('./pages/GoogleSeoPage'));
const AiSearchPage = React.lazy(() => import('./pages/AiSearchPage'));
const GoogleMapsPage = React.lazy(() => import('./pages/GoogleMapsPage'));
const GoogleAdsPage = React.lazy(() => import('./pages/GoogleAdsPage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const LegalPolicyPage = React.lazy(() => import('./pages/LegalPolicyPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

import type { Variants } from 'framer-motion';

const pageVariants: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }
};

// Sleek minimal loading fallback with reserved viewport height to eliminate CLS
function MinimalLoadingFallback() {
  return (
    <div 
      className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden select-none"
      role="status"
      aria-label="Loading page"
    >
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
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen pb-24 overflow-x-clip w-full outline-none focus:outline-none"
    >
      <Suspense fallback={<MinimalLoadingFallback />}>
        {children}
      </Suspense>
    </motion.main>
  );
}

function AppRoutes() {
  const location = useLocation();
  
  // Scroll to top cleanly on route navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
        <Route path="/services/websites" element={<PageWrapper><WebsiteServicePage /></PageWrapper>} />
        <Route path="/services/web-apps" element={<PageWrapper><WebAppsServicePage /></PageWrapper>} />
        <Route path="/services/business-software" element={<PageWrapper><BusinessSoftwareServicePage /></PageWrapper>} />
        <Route path="/seo-ai" element={<PageWrapper><SeoAiPage /></PageWrapper>} />
        <Route path="/seo-ai/google-seo" element={<PageWrapper><GoogleSeoPage /></PageWrapper>} />
        <Route path="/seo-ai/ai-search" element={<PageWrapper><AiSearchPage /></PageWrapper>} />
        <Route path="/seo-ai/google-maps" element={<PageWrapper><GoogleMapsPage /></PageWrapper>} />
        <Route path="/seo-ai/google-ads" element={<PageWrapper><GoogleAdsPage /></PageWrapper>} />
        <Route path="/products" element={<PageWrapper><ProductsPage /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/legal" element={<PageWrapper><LegalPolicyPage activePolicy="terms" /></PageWrapper>} />
        <Route path="/legal/terms" element={<PageWrapper><LegalPolicyPage activePolicy="terms" /></PageWrapper>} />
        <Route path="/legal/refunds" element={<PageWrapper><LegalPolicyPage activePolicy="refunds" /></PageWrapper>} />
        <Route path="/legal/ip-ownership" element={<PageWrapper><LegalPolicyPage activePolicy="ip-ownership" /></PageWrapper>} />
        <Route path="/legal/privacy" element={<PageWrapper><LegalPolicyPage activePolicy="privacy" /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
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
          <TopRouteProgressBar />
          <Navbar />
          <FixedBottomBar />
          <AppRoutes />
          <Footer />
        </BrowserRouter>
      </MotionConfig>
    </AppErrorBoundary>
  );
}

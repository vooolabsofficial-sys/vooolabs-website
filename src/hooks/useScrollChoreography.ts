import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export interface ScrollChoreographyState {
  /** True once the page has scrolled past the nav threshold. */
  scrolled: boolean;
  isAtTop: boolean;
  isScrollingDown: boolean;
  isNearBottom: boolean;
  showTopNav: boolean;
  showBottomDock: boolean;
}

const SCROLL_DELTA_THRESHOLD = 14;
const TOP_OFFSET_THRESHOLD = 80;
const SCROLLED_THRESHOLD = 24;
const NEAR_BOTTOM_THRESHOLD = 480;

/**
 * Boolean-only scroll state.
 * The old version stored scrollY + progress in React state on every
 * animation frame, re-rendering the navbar and bottom bar ~60x/second
 * while scrolling — a direct cause of scroll jank. Now state only
 * changes when a boolean actually flips. Continuous progress belongs
 * in framer-motion MotionValues (see FixedBottomBar / Navbar).
 */
export function useScrollChoreography(): ScrollChoreographyState {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = Math.max(0, window.scrollY);
    setScrolled(lastScrollY.current > SCROLLED_THRESHOLD);
    setIsAtTop(lastScrollY.current <= TOP_OFFSET_THRESHOLD);
    setIsScrollingDown(false);
    setIsNearBottom(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        const atTop = y <= TOP_OFFSET_THRESHOLD;
        setScrolled((prev) => {
          const next = y > SCROLLED_THRESHOLD;
          return prev === next ? prev : next;
        });
        setIsAtTop((prev) => (prev === atTop ? prev : atTop));
        const nearBottom =
          document.documentElement.scrollHeight - (y + window.innerHeight) <= NEAR_BOTTOM_THRESHOLD;
        setIsNearBottom((prev) => (prev === nearBottom ? prev : nearBottom));
        if (atTop) {
          setIsScrollingDown((prev) => (prev ? false : prev));
        } else {
          const delta = y - lastScrollY.current;
          if (delta > SCROLL_DELTA_THRESHOLD) {
            setIsScrollingDown((prev) => (prev ? prev : true));
            lastScrollY.current = y;
          } else if (delta < -SCROLL_DELTA_THRESHOLD) {
            setIsScrollingDown((prev) => (prev ? false : prev));
            lastScrollY.current = y;
          }
        }
        ticking.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    scrolled,
    isAtTop,
    isScrollingDown,
    isNearBottom,
    showTopNav: isAtTop || !isScrollingDown,
    // Dock lapto scroll-down var (content kadhich jhakla jat nahi),
    // disto scroll-up var ani page chya shevti (footer la clearance aahe).
    showBottomDock: !isAtTop && (!isScrollingDown || isNearBottom),
  };
}

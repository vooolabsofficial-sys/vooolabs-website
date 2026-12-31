import { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import CoFoundersSection from '../components/about/CoFoundersSection';
import AboutSections from '../components/about/AboutSections';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap relative min-h-screen overflow-x-clip bg-white text-slate-900">
      <div
        className="absolute inset-x-0 top-0 z-30 h-[2px] bg-gradient-to-r from-[#4285F4] via-[#7C3AED] to-[#F97316]"
        aria-hidden="true"
      />
      <AboutHero />
      <CoFoundersSection />
      <AboutSections />
    </div>
  );
}

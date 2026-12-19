import { useEffect } from 'react';
import SeoHero from '../components/services/SeoHero';
import SeoWays from '../components/services/SeoWays';
import SeoFaq from '../components/services/SeoFaq';
import SeoCta from '../components/services/SeoCta';

export default function SeoAiPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <SeoHero />
      <SeoWays />
      <SeoFaq />
      <SeoCta />
    </div>
  );
}

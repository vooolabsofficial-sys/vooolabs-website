import { useEffect } from 'react';
import GoogleAdsHero from '../components/services/GoogleAdsHero';
import GoogleAdsIncluded from '../components/services/GoogleAdsIncluded';
import GoogleAdsFaq from '../components/services/GoogleAdsFaq';
import GoogleAdsCta from '../components/services/GoogleAdsCta';

export default function GoogleAdsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <GoogleAdsHero />
      <GoogleAdsIncluded />
      <GoogleAdsFaq />
      <GoogleAdsCta />
    </div>
  );
}

import { useEffect } from 'react';
import GoogleSeoHero from '../components/services/GoogleSeoHero';
import GoogleSeoIncluded from '../components/services/GoogleSeoIncluded';
import GoogleSeoFaq from '../components/services/GoogleSeoFaq';
import GoogleSeoCta from '../components/services/GoogleSeoCta';

export default function GoogleSeoPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <GoogleSeoHero />
      <GoogleSeoIncluded />
      <GoogleSeoFaq />
      <GoogleSeoCta />
    </div>
  );
}

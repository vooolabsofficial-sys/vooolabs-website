import { useEffect } from 'react';
import GoogleMapsHero from '../components/services/GoogleMapsHero';
import GoogleMapsIncluded from '../components/services/GoogleMapsIncluded';
import GoogleMapsFaq from '../components/services/GoogleMapsFaq';
import GoogleMapsCta from '../components/services/GoogleMapsCta';

export default function GoogleMapsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <GoogleMapsHero />
      <GoogleMapsIncluded />
      <GoogleMapsFaq />
      <GoogleMapsCta />
    </div>
  );
}

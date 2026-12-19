import { useEffect } from 'react';
import WebAppsHero from '../components/services/WebAppsHero';
import WebAppsIncluded from '../components/services/WebAppsIncluded';
import WebAppsFaq from '../components/services/WebAppsFaq';
import WebAppsCta from '../components/services/WebAppsCta';

export default function WebAppsServicePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <WebAppsHero />
      <WebAppsIncluded />
      <WebAppsFaq />
      <WebAppsCta />
    </div>
  );
}

import { useEffect } from 'react';
import SoftwareHero from '../components/services/SoftwareHero';
import SoftwareDay from '../components/services/SoftwareDay';
import SoftwareIncluded from '../components/services/SoftwareIncluded';
import SoftwareFaq from '../components/services/SoftwareFaq';
import SoftwareCta from '../components/services/SoftwareCta';

export default function BusinessSoftwareServicePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <SoftwareHero />
      <SoftwareDay />
      <SoftwareIncluded />
      <SoftwareFaq />
      <SoftwareCta />
    </div>
  );
}

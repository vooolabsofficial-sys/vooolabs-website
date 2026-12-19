import { useEffect } from 'react';
import AiSearchHero from '../components/services/AiSearchHero';
import AiSearchIncluded from '../components/services/AiSearchIncluded';
import AiSearchFaq from '../components/services/AiSearchFaq';
import AiSearchCta from '../components/services/AiSearchCta';

export default function AiSearchPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <AiSearchHero />
      <AiSearchIncluded />
      <AiSearchFaq />
      <AiSearchCta />
    </div>
  );
}

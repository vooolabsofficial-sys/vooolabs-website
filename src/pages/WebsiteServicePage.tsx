import { useEffect } from 'react';
import WebsitesHero from '../components/services/WebsitesHero';
import WebsitesProblem from '../components/services/WebsitesProblem';
import WebsitesIncluded from '../components/services/WebsitesIncluded';
import WebsitesProcess from '../components/services/WebsitesProcess';
import WebsitesFaq from '../components/services/WebsitesFaq';
import WebsitesCta from '../components/services/WebsitesCta';

export default function WebsiteServicePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrap bg-white min-h-screen text-slate-900">
      <WebsitesHero />
      <WebsitesProblem />
      <WebsitesIncluded />
      <WebsitesProcess />
      <WebsitesFaq />
      <WebsitesCta />
    </div>
  );
}

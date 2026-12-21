import Slide1_Hero from '../components/home/Slide1_Hero';
import ProblemSection from '../components/home/ProblemSection';
import Slide2_ValueStrip from '../components/home/Slide2_ValueStrip';
import Slide3_SolutionExplorer from '../components/home/Slide3_SolutionExplorer';
import WorkDemoSection from '../components/home/WorkDemoSection';
import ProcessSection from '../components/home/ProcessSection';
import ProductsSection from '../components/home/ProductsSection';
import Slide4_ClosingCTA from '../components/home/Slide4_ClosingCTA';
import Slide5_FaqSection from '../components/home/Slide5_FaqSection';

export default function HomePage() {
  return (
    <div className="page-wrap">
      <Slide1_Hero />
      <ProblemSection />
      <Slide2_ValueStrip />
      <Slide3_SolutionExplorer />
      <WorkDemoSection />
      <ProcessSection />
      <ProductsSection />
      <Slide5_FaqSection />
      <Slide4_ClosingCTA />
    </div>
  );
}

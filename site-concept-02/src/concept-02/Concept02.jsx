import Header from './components/Header';
import Footer from './components/Footer';
import Product from './sections/Product';
import DashboardReveal from './sections/DashboardReveal';
import Highlights from './sections/Highlights';
import Philosophy from './sections/Philosophy';
import Workflow from './sections/Workflow';
import PaymentComparison from './sections/PaymentComparison';
import Safeguards from './sections/Safeguards';
import About from './sections/About';
import Faq from './sections/Faq';
import ConceptInteractions from './ConceptInteractions';

export default function Concept02({ lightPalette = false }) {
  return (
    <>
      <a href="#main" className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-paper focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <div className="page-enter" data-light-palette={lightPalette || undefined}>
        <main id="main">
          <DashboardReveal staticOpening={lightPalette} />
          <Product showFacts={lightPalette} />
          <Highlights />
          <Philosophy />
          <Workflow />
          <PaymentComparison />
          <Safeguards />
          <About />
          <Faq />
        </main>
        <Footer />
      </div>
      <ConceptInteractions />
    </>
  );
}

import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Highlights from './sections/Highlights';
import Workflow from './sections/Workflow';
import Safeguards from './sections/Safeguards';
import Faq from './sections/Faq';
import ConceptInteractions from './ConceptInteractions';

export default function Concept02() {
  return (
    <>
      <a href="#main" className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-paper focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <div className="page-enter">
        <main id="main">
          <Hero />
          <Highlights />
          <Workflow />
          <Safeguards />
          <Faq />
        </main>
        <Footer />
      </div>
      <ConceptInteractions />
    </>
  );
}

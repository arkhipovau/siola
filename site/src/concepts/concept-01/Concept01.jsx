import MobileMenu from './components/MobileMenu';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Product from './sections/Product';
import Philosophy from './sections/Philosophy';
import Audience from './sections/Audience';
import Highlights from './sections/Highlights';
import HowItWorks from './sections/HowItWorks';
import PaymentComparison from './sections/PaymentComparison';
import Safeguards from './sections/Safeguards';
import About from './sections/About';
import Faq from './sections/Faq';
import ConceptInteractions from './ConceptInteractions';
import SiteHome from './sections/SiteHome';
import CeppPage from './sections/CeppPage';
import AboutPage from './sections/AboutPage';
import ContactPage from './sections/ContactPage';

export default function Concept01({ boldTitles = false, page }) {
  return (
    <>
      <a
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-ink px-5 py-3 font-medium text-paper focus:translate-y-0 type-body"
        href="#main"
      >
        Skip to content
      </a>
      <Header revised={!boldTitles} page={page} logoSrc={boldTitles ? "/concept-01/siola-01b.svg" : "/concept-01/Siolalogo.svg"} />
      <MobileMenu revised={!boldTitles} page={page} />
      <div className="page-enter" data-bold-titles={boldTitles || undefined}>
        <main id="main">
          {page === 'home' && <SiteHome />}
          {page === 'cepp' && <CeppPage />}
          {page === 'about' && <AboutPage />}
          {page === 'contact' && <ContactPage />}
          {!page && (
            <>
              <Hero revised={!boldTitles} />
              <Product revised={!boldTitles} />
              <Audience revised={!boldTitles} />
              <Highlights revised={!boldTitles} />
              <Philosophy />
              <HowItWorks revised={!boldTitles} />
              <PaymentComparison revised={!boldTitles} />
              <Safeguards revised={!boldTitles} />
              <About revised={!boldTitles} />
              <Faq revised={!boldTitles} />
            </>
          )}
        </main>
        <Footer revised={!boldTitles} page={page} />
      </div>
      <ConceptInteractions />
    </>
  );
}

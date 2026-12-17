import About from './About';
import Audience from './Audience';
import Faq from './Faq';
import Hero from './Hero';
import Highlights from './Highlights';
import InvoiceJourney from './InvoiceJourney';
import PaymentComparison from './PaymentComparison';
import Philosophy from './Philosophy';
import Product from './Product';
import ProgrammeSafeguards from './ProgrammeSafeguards';

export default function SiteHome() {
  return (
    <>
      <Hero revised compactCover />
      <Product revised siteHome />
      <Philosophy revised />
      <Audience revised multiPage unified />
      <Highlights revised unified />
      <InvoiceJourney single />
      <PaymentComparison revised multiPage />
      <ProgrammeSafeguards />
      <About revised />
      <Faq revised multiPage />
    </>
  );
}

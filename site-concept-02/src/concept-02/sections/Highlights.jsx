import PaidInDaysCard from '../components/highlights/PaidInDaysCard';
import VerificationCard from '../components/highlights/VerificationCard';
import ContractorApprovalCard from '../components/highlights/ContractorApprovalCard';
import ClearTermsCard from '../components/highlights/ClearTermsCard';

export default function Highlights() {
  return (
    <section aria-labelledby="bento-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="c02-section-intro c02-section-intro--centered">
          <h2 id="bento-title" className="type-section">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"What’s confirmed."}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"What happens next."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead text-graphite">{"Every invoice: approved, verified, recorded. Licensed partners provide the financing."}</p>
        </div>
        <div className="c02-benefits c02-product-walkthrough">
          {"\n"}
          <details name="cepp-benefits" open>
            {"\n  "}
            <summary>
              <span>{"Paid in days"}</span>
              <span className="c02-benefits__icon" aria-hidden="true" />
            </summary>
            {"\n  "}
            <PaidInDaysCard />
            {"\n"}
          </details>
          {"\n"}
          <details name="cepp-benefits">
            {"\n  "}
            <summary>
              <span>{"Verified before anyone signs"}</span>
              <span className="c02-benefits__icon" aria-hidden="true" />
            </summary>
            {"\n  "}
            <VerificationCard />
            {"\n"}
          </details>
          {"\n"}
          <details name="cepp-benefits">
            {"\n  "}
            <summary>
              <span>{"One approval from the contractor"}</span>
              <span className="c02-benefits__icon" aria-hidden="true" />
            </summary>
            {"\n  "}
            <ContractorApprovalCard />
            {"\n"}
          </details>
          {"\n"}
          <details name="cepp-benefits">
            {"\n  "}
            <summary>
              <span>{"Payment breakdown"}</span>
              <span className="c02-benefits__icon" aria-hidden="true" />
            </summary>
            {"\n  "}
            <ClearTermsCard />
            {"\n"}
          </details>
          {"\n"}
        </div>
      </div>
    </section>
  );
}

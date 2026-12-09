import PaidInDaysCard from '../components/highlights/PaidInDaysCard';
import VerificationCard from '../components/highlights/VerificationCard';
import ContractorApprovalCard from '../components/highlights/ContractorApprovalCard';
import ClearTermsCard from '../components/highlights/ClearTermsCard';

export default function Highlights() {
  return (
    <section aria-labelledby="bento-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="bento-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"What’s confirmed."}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"What happens next."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{"Every invoice: approved, verified, recorded. Licensed partners provide the financing."}</p>
        </div>
        <div className="c02-benefits">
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
              <span>{"Clear terms before you accept"}</span>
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

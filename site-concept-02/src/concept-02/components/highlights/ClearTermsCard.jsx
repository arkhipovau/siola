export default function ClearTermsCard() {
  return (
    <article className="c02-benefits__panel relative min-h-[440px] overflow-clip rounded-[20px] bg-sky p-6 sm:p-8">
      <h3 className="type-t3">{"Clear terms before you accept"}</h3>
      <p className="mt-3 max-w-[380px] text-[15px] leading-6 text-graphite">{"Suppliers see the partner’s offer in full. Nothing moves until they accept."}</p>
      <div className="mx-auto mt-10 max-w-[420px] rounded-[16px] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(10_107_120/0.45)]">
        <p className="text-[14px] text-fog">{"Invoice approved"}</p>
        <p className="mt-2 font-title text-[clamp(36px,4vw,48px)] font-medium leading-none tracking-[-0.03em]">
          <span className="figures inline-flex items-baseline whitespace-nowrap">
            <span className="sr-only">{"1,284,000 Saudi riyals"}</span>
            <span aria-hidden="true" className="inline-flex items-baseline">
              <span className="riyal" />
              {"1,284,000"}
            </span>
          </span>
        </p>
        <dl className="mt-6 grid gap-3 text-[14px]">
          <div className="flex justify-between">
            <dt className="text-graphite">{"Approved by Wadi Build"}</dt>
            <dd className="font-medium">{"Today"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-graphite">{"Offer from licensed partner"}</dt>
            <dd className="font-medium text-green">{"Ready"}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

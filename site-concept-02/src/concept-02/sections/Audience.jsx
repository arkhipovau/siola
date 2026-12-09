export default function Audience() {
  return (
    <section aria-labelledby="audience-title" className="c02-audience">
      <div className="container-site">
        <h2 id="audience-title" className="type-section">Built for every side of the transaction.</h2>
      </div>
      <div className="hero-audience">
        {"\n  "}
        <a className="hero-audience__card" href="/contractors">
          {"\n    "}
          <img src="/concept-02/assets/contractors-crane.webp" alt="" loading="lazy" />
          {"\n    "}
          <span className="hero-audience__label">{"Main contractors"}</span>
          {"\n    "}
          <span className="hero-audience__desc">{"Keep your payment terms. Suppliers get paid early."}</span>
          {"\n    "}
          <span className="arrow" aria-hidden="true">{"→"}</span>
          {"\n  "}
        </a>
        {"\n  "}
        <a className="hero-audience__card" href="/suppliers">
          {"\n    "}
          <img src="/concept-02/assets/suppliers-truck.webp" alt="" loading="lazy" />
          {"\n    "}
          <span className="hero-audience__label">{"Suppliers & subcontractors"}</span>
          {"\n    "}
          <span className="hero-audience__desc">{"Turn an approved invoice into cash in days."}</span>
          {"\n    "}
          <span className="arrow" aria-hidden="true">{"→"}</span>
          {"\n  "}
        </a>
        {"\n  "}
        <a className="hero-audience__card" href="/partners">
          {"\n    "}
          <img src="/concept-02/assets/kafd-riyadh.webp" alt="" loading="lazy" />
          {"\n    "}
          <span className="hero-audience__label">{"Financing partners"}</span>
          {"\n    "}
          <span className="hero-audience__desc">{"Bridging finance backed by approved invoices."}</span>
          {"\n    "}
          <span className="arrow" aria-hidden="true">{"→"}</span>
          {"\n  "}
        </a>
        {"\n"}
      </div>
    </section>
  );
}

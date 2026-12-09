export default function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title">
      <div className="container-site">
        {" "}
        <div className="c01-story">
          {" "}
          <h2 className="c01-eyebrow" id="philosophy-title">{"Our philosophy"}</h2>
          {" "}
          <p className="c01-story-passage">
            {"On a construction site, progress is easy to see. "}
            <button type="button" className="c01-story-visual" aria-label="Work on site" popoverTarget="philosophy-site">
              {" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {" "}
                <path d="M4 16v-2a8 8 0 0 1 6-7.7m4 0a8 8 0 0 1 6 7.7v2M10 10V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4M3 16h18v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
                {" "}
              </svg>
              {" "}
            </button>
            {" The same should be true of the decisions behind it."}
          </p>
          {" "}
          <div className="c01-story-note" id="philosophy-site" popover="">
            <strong>{"Work on site"}</strong>
            <p>{"The record starts with work that people can verify on site."}</p>
          </div>
          {" "}
          <p className="c01-story-passage">
            {"We build software so contractors, suppliers and financing partners can work from one shared record. "}
            <button type="button" className="c01-story-visual" aria-label="One shared record" popoverTarget="philosophy-record">
              {" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {" "}
                <path d="M7 3.5h6l5.5 5.5v9.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
                {" "}
                <path d="M13 3.5V9h5.5M9 15h5" />
                {" "}
              </svg>
              {" "}
            </button>
            {" "}
          </p>
          {" "}
          <div className="c01-story-note" id="philosophy-record" popover="">
            <strong>{"One shared record"}</strong>
            <p>{"The people working on the same project can follow the same invoice."}</p>
          </div>
          {" "}
          <p className="c01-story-passage">
            {"We’re starting with early payment. "}
            <button type="button" className="c01-story-visual" aria-label="Early Payment" popoverTarget="philosophy-payment">
              {" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {" "}
                <circle cx="12" cy="12" r="8.5" />
                {" "}
                <path d="M12 7.5V12l3 2" />
                {" "}
              </svg>
              {" "}
            </button>
            {" Suppliers can get paid sooner while contractors keep their agreed terms."}
          </p>
          {" "}
          <div className="c01-story-note" id="philosophy-payment" popover="">
            <strong>{"Early Payment"}</strong>
            <p>{"After a contractor approves an invoice, the supplier can request early payment."}</p>
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

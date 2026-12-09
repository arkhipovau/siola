export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="type-section">
              <span className="line-mask" data-reveal="line">
                <span className="block">{"Common"}</span>
              </span>
              <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
                <span className="block text-teal">{"questions"}</span>
              </span>
            </h2>
            <p data-reveal="true" style={{"--i":"2"}} className="type-lead mt-6 max-w-[380px] text-graphite">
              {"Can’t find yours? Our team replies within "}
              {"two business days"}
              {"."}
            </p>
            <div data-reveal="true" style={{"--i":"3"}} className="mt-8 flex flex-wrap gap-3">
              <a className="btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-white text-ink border border-line hover:border-ink" href="/contact">
                {"Talk to us"}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="arrow">
                  <path d="M2.5 8h10.5M9 4l4 4-4 4" />
                </svg>
              </a>
              <a className="btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium h-[52px] px-7 text-[16px] bg-white text-ink border border-line hover:border-ink !border-transparent !bg-transparent underline-offset-4 hover:underline" href="#faq-questions">{"All questions"}</a>
            </div>
          </div>
          <FaqItems />
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    "Is Siola a bank or a lender?",
    "No. Siola is a technology provider. Financing is provided and decided by licensed financing partners, and money moves only through their accounts."
  ],
  [
    "Is it Shariah-compliant?",
    "Early payments are delivered only through licensed partners whose programmes are approved by their own Shariah board, typically structured as Commodity Murabaha."
  ],
  [
    "Do contractors’ payment terms change?",
    "No. The contractor approves the invoice and pays on the due date, as agreed with the supplier. The early payment comes from the licensed partner, not from the contractor’s cash."
  ],
  [
    "How fast are suppliers paid?",
    "Usually within days of the contractor’s approval. The exact timing is set by the licensed partner and shown in the offer before the supplier accepts."
  ],
  [
    "What does it cost?",
    "The licensed partner sets the price of each early payment and shows it in full, with any fees, before the supplier accepts. Nothing moves until the supplier says yes. Talk to us for current pricing on your programme."
  ]
];

function FaqItems() {
  return (
    <div id="faq-questions" className="faq grid gap-3 lg:col-span-8 lg:col-start-5">
      {questions.map(([question, answer], index) => (
        <details key={question} name="faq" open={index === 0} data-reveal="true" style={{ "--i": index }} className="group rounded-[16px] open:bg-sky bg-paper">
          <summary className="flex items-center justify-between gap-6 rounded-[16px] px-6 py-6 text-[17px] font-medium leading-6 sm:text-[18px]">
            {question}
          <span aria-hidden="true" className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </span>
          </summary>
          <p className="max-w-[680px] px-6 pb-6 text-[15px] leading-6 text-graphite sm:text-[16px]">{answer}</p>
        </details>
      ))}
    </div>
  );
}

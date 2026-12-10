export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="c02-faq-layout">
          <h2 id="faq-title" className="type-section" data-reveal="true">
            <span>Common</span>{" "}<span className="text-teal">questions</span>
          </h2>
          <FaqItems />
          <div className="c02-faq-contact">
            <p className="text-graphite">{"Can’t find yours? Our team replies within "}{"two business days"}{"."}</p>
            <a href="#contact">Talk to us</a>
          </div>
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
    <div id="faq-questions" className="faq">
      {questions.map(([question, answer], index) => (
        <details key={question} name="faq" open={index === 0} data-reveal="true" style={{ "--i": index }} className="group">
          <summary className="flex items-center justify-between gap-6 py-5 text-[17px] font-medium leading-6 sm:text-[18px]">
            {question}
          <span aria-hidden="true" className="faq-icon grid size-8 shrink-0 place-items-center">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </span>
          </summary>
          <p className="max-w-[680px] pb-6 text-[15px] leading-6 text-graphite sm:text-[16px]">{answer}</p>
        </details>
      ))}
    </div>
  );
}

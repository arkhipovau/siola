import ActionLink from '../components/ActionLink';

const getItems = revised => [
  {
    question: "Is Siola a bank or a lender?",
    answer: "No. Siola is a technology provider. Financing is provided and decided by licensed financing partners, and money moves only through their accounts.",
  },
  {
    question: "Is it Shariah-compliant?",
    answer: "Early payments are delivered only through licensed partners whose programmes are approved by their own Shariah board, typically structured as Commodity Murabaha.",
  },
  {
    question: "Do contractors’ payment terms change?",
    answer: "No. The contractor approves the invoice and pays on the due date, as agreed with the supplier. The early payment comes from the licensed partner, not from the contractor’s cash.",
  },
  {
    question: revised ? "When is the supplier paid?" : "How fast are suppliers paid?",
    answer: revised ? "The licensed partner sets out the payment date and terms before the supplier accepts the offer." : "Usually within days of the contractor’s approval. The exact timing is set by the licensed partner and shown in the offer before the supplier accepts.",
  },
  {
    question: "What does it cost?",
    answer: "The licensed partner sets the price of each early payment and shows it in full, with any fees, before the supplier accepts. Nothing moves until the supplier says yes. Talk to us for current pricing on your programme.",
  },
];

export default function Faq({ revised }) {
  return (
    <section aria-labelledby="faq-title" className="c01-faq-section py-20 sm:py-24 lg:py-[120px] bg-white">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="c01-eyebrow">{"Support"}</p>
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
            <div data-reveal="true" style={{"--i":"3"}} className="action-group mt-8">
              <ActionLink href="#contact" variant="quiet">{"Talk to us"}</ActionLink>
              <ActionLink href="#faq-questions" variant="text">{"All questions"}</ActionLink>
            </div>
          </div>
          <div id="faq-questions" className="faq grid gap-3 lg:col-span-8 lg:col-start-5">
            {getItems(revised).map(({ question, answer }, index) => (
              <FaqItem key={question} question={question} answer={answer} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ question, answer, index }) {
  return (
    <details name="faq" open={index === 0} data-reveal="true" style={{ "--i": index }} className="group rounded-[16px] open:bg-sky bg-paper">
      <summary className="flex items-center justify-between gap-6 rounded-[16px] px-6 py-6 font-medium leading-6 type-body">
        {question}
        <span aria-hidden="true" className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </summary>
      <p className="max-w-[680px] px-6 pb-6 leading-6 text-graphite type-body">{answer}</p>
    </details>
  );
}

import ActionLink from '../components/ActionLink';

const getItems = (revised, multiPage, programme) => [
  {
    question: "Is Siola a bank or a lender?",
    answer: multiPage ? "Siola provides the software. Licensed agents assess and decide early payment requests, while funders provide capital under agreed programme terms. The agent handles payments." : "No. Siola is a technology provider. Financing is provided and decided by licensed financing partners, and money moves only through their accounts.",
  },
  {
    question: "Is it Shariah-compliant?",
    answer: multiPage ? "Ask the licensed agent for the Shariah documentation for your programme, including how the Murabaha agreement works." : "Early payments are delivered only through licensed partners whose programmes are approved by their own Shariah board, typically structured as Commodity Murabaha.",
  },
  {
    question: "Do contractors’ payment terms change?",
    answer: "The due date stays the same. If the supplier accepts early payment, the contractor pays the licensed agent on that date. The agent handles the supplier payout.",
  },
  ...(multiPage ? [
    {
      question: "Can a supplier join on their own?",
      answer: "Your main contractor must join the programme and nominate your company. Siola sends an invitation and assesses eligibility. The licensed agent checks your documents and completes enrolment before Siola activates access.",
    },
    {
      question: "Why is part of the invoice paid later?",
      answer: "The offer may cover only part of the invoice. The agent deducts the agreed cost from that portion and pays you the net amount early. The remaining balance is paid later under the programme terms.",
    },
  ] : []),
  {
    question: revised ? "When is the supplier paid?" : "How fast are suppliers paid?",
    answer: revised ? "The licensed agent sets out the payment date and terms before the supplier accepts the offer." : "Usually within days of the contractor’s approval. The exact timing is set by the licensed partner and shown in the offer before the supplier accepts.",
  },
  {
    question: "What does it cost?",
    answer: "The supplier sees the agent’s profit and fees in the offer before accepting. The cost depends on the amount financed and the time until the invoice is due.",
  },
  ...(programme ? [
    {
      question: "How does a contractor set up a programme?",
      answer: "First, submit your company details. The licensed agent reviews your documents and assesses credit. Once the funder agrees the limit and you sign the programme agreement, Siola activates the programme so you can nominate suppliers.",
    },
    {
      question: "Who assesses the contractor and sets programme limits?",
      answer: "The licensed agent checks the contractor and assesses credit. The funder agrees the programme exposure, and the programme agreement sets the terms and limits.",
    },
    {
      question: "How are payments and collections tracked?",
      answer: "The agent records the supplier payout. When the contractor pays, one reviewer records receipt and another checks the bank reference. Siola keeps both confirmations. Repayment to the funder is recorded separately.",
    },
    {
      question: "How can we join as a licensed agent?",
      answer: "Select Licensed agent when you request access. We’ll contact you to discuss your organisation, the programmes you want to manage, the agreement and any integration requirements.",
    },
  ] : []),
];

export default function Faq({ revised, multiPage, programme }) {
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
            <p data-reveal="true" style={{"--i":"2"}} className="type-lead mt-6 max-w-[380px] text-ink">
              {multiPage ? "Have a question about your programme?" : "Can’t find yours? Our team replies within two business days."}
            </p>
            <div data-reveal="true" style={{"--i":"3"}} className="action-group mt-8">
              <ActionLink href={multiPage ? "/contact" : "#contact"} variant="quiet">{"Talk to us"}</ActionLink>
              <ActionLink href="#faq-questions" variant="text">{"All questions"}</ActionLink>
            </div>
          </div>
          <div id="faq-questions" className="faq grid gap-3 lg:col-span-8 lg:col-start-5">
            {getItems(revised, multiPage, programme).map(({ question, answer }, index) => (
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

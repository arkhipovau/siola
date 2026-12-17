import { RecordCard } from '../components/InvoiceStory';
export default function HowItWorks({ revised }) {
  return (
    <section aria-labelledby="how-title" className="py-20 sm:py-24 lg:py-[120px] bg-paper">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p className="c01-eyebrow">{"How it works"}</p>
          <h2 id="how-title" className="type-section lg:col-span-8">
            <span className="line-mask" data-reveal="line">
              <span className="block">{"Who does what"}</span>
            </span>
            <span className="line-mask" data-reveal="line" style={{"--i":"1"}}>
              <span className="block text-teal">{"at each step."}</span>
            </span>
          </h2>
          <p data-reveal="true" style={{"--i":"2"}} className="type-lead max-w-[420px] lg:col-span-4 lg:justify-self-end text-graphite">{revised ? "The contractor uploads and approves the invoice, the supplier requests early payment, and the licensed partner pays." : "Three steps on one shared record. The contractor approves, the supplier requests, and a licensed partner pays early."}</p>
        </div>
        <ol data-step-tabs className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-16">
          <li data-reveal="true" style={{"--i":"0"}}>
            <p className="type-body">
              <span className="text-fog">{"01"}</span>
              <span className="ml-3 font-medium">{"Contractor"}</span>
            </p>
            <div className="mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
              <RecordCard view="approval" />
            </div>
            <h3 className="type-t3 mt-8">{"The contractor approves"}</h3>
            <p className="mt-3 leading-6 text-graphite type-body">{revised ? "Wadi Build uploads the invoice list and approves it in Siola." : "Wadi Build signs the invoice list. Once uploaded, the approved invoice appears in Siola."}</p>
          </li>
          <li data-reveal="true" style={{"--i":"1"}}>
            <p className="type-body">
              <span className="text-fog">{"02"}</span>
              <span className="ml-3 font-medium">{revised ? "Supplier" : "Supplier or subcontractor"}</span>
            </p>
            <div className="mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
              <RecordCard view="request" />
            </div>
            <h3 className="type-t3 mt-8">{"The supplier requests early payment"}</h3>
            <p className="mt-3 leading-6 text-graphite type-body">{"Qimma Steel reviews the terms, requests early payment and signs the assignment of proceeds."}</p>
          </li>
          <li data-reveal="true" style={{"--i":"2"}}>
            <p className="type-body">
              <span className="text-fog">{"03"}</span>
              <span className="ml-3 font-medium">{"Licensed partner"}</span>
            </p>
            <div className="mt-5 grid min-h-[300px] place-items-center rounded-[16px] bg-mist p-5 sm:p-8">
              <RecordCard view="payment" />
            </div>
            <h3 className="type-t3 mt-8">{"A licensed partner pays early"}</h3>
            <p className="mt-3 leading-6 text-graphite type-body">{revised ? "The licensed partner pays the supplier on the agreed early payment date. The contractor pays on its original due date." : "The partner pays the supplier in days. The contractor still pays on its usual terms."}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

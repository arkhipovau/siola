import { Children, Fragment } from 'react';
import PhilosophyDots from '../components/PhilosophyDots';
import BrandPictogram from '../components/BrandPictogram';

function StoryPassage({ children }) {
  const parts = Children.toArray(children).map(child => typeof child === 'string' ? child.match(/\s+|\S+/gu) ?? [] : [child]);
  const isWord = token => typeof token === 'string' && /\S/u.test(token);
  const wordRange = 48 / parts.flat().filter(isWord).length;
  let wordIndex = 0;

  return (
    <p className="c01-story-passage">
      {parts.map((part, partIndex) => (
        <Fragment key={partIndex}>
          {part.map((token, index) => {
            if (!isWord(token)) return token;
            const start = 7 + wordRange * wordIndex++;
            return <span key={index} className="c01-story-word" style={{ '--word-start': `${start}%`, '--word-end': `${start + wordRange}%` }}>{token}</span>;
          })}
        </Fragment>
      ))}
    </p>
  );
}

export default function Philosophy({ revised = false }) {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title">
      <div className="container-site">
        {" "}
        <div className="c01-story">
          {" "}
          <h2 className="c01-eyebrow" id="philosophy-title">{"Our philosophy"}</h2>
          {" "}
          <StoryPassage>
            {"On a construction site, progress is easy to see. "}
            <button type="button" className="c01-story-visual" aria-label="Work on site" popoverTarget="philosophy-site">
              {" "}
              <BrandPictogram name="site" />
              {" "}
            </button>
            {" The same should be true of the decisions behind it."}
          </StoryPassage>
          {" "}
          <div className="c01-story-note" id="philosophy-site" popover="">
            <strong>{"Work on site"}</strong>
            <p>{"The record starts with work that people can verify on site."}</p>
          </div>
          {" "}
          <StoryPassage>
            {revised ? "We build software to make the work behind each construction project easier to follow. " : "We build software so contractors, suppliers and financing partners can work from one shared record. "}
            <button type="button" className="c01-story-visual" aria-label="One shared record" popoverTarget="philosophy-record">
              {" "}
              <BrandPictogram name="record" />
              {" "}
            </button>
            {" "}
          </StoryPassage>
          {" "}
          <div className="c01-story-note" id="philosophy-record" popover="">
            <strong>{"One shared record"}</strong>
            <p>{revised ? "People on the same project can see what has been agreed and what needs to happen next." : "The people working on the same project can follow the same invoice."}</p>
          </div>
          {" "}
          {revised ? (
            <StoryPassage>
              {"We’re starting with "}
              <a className="c01-story-product-link" href="/cepp">
                <span>early payment.</span>
              </a>
            </StoryPassage>
          ) : (
            <>
              <StoryPassage>
                {"We’re starting with early payment. "}
                <button type="button" className="c01-story-visual" aria-label="Early Payment" popoverTarget="philosophy-payment">
                  <BrandPictogram name="time" />
                </button>
                {" Suppliers can get paid sooner while contractors keep their agreed terms."}
              </StoryPassage>
              <div className="c01-story-note" id="philosophy-payment" popover="">
                <strong>Early Payment</strong>
                <p>After a contractor approves an invoice, the supplier can request early payment.</p>
              </div>
            </>
          )}
          <PhilosophyDots />
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

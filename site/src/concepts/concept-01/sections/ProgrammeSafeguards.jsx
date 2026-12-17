import BrandPictogram from '../components/BrandPictogram';

const safeguards = [
  { title: 'Licensed financing', copy: 'Licensed agents review funding requests.', icon: 'licensed' },
  { title: 'Shariah compliance', copy: 'Shariah documentation for your programme.', icon: 'compliance' },
  { title: 'Verified identities', copy: 'Licensed agents lead company and identity checks.', icon: 'identity' },
  { title: 'One audit trail', copy: 'Approvals, signatures and payments are recorded.', icon: 'audit' },
];

export default function ProgrammeSafeguards({ product }) {
  return (
    <section aria-labelledby="safe-title" className="cepp-safeguards bg-paper" data-product={product}>
      <div className="container-site">
        <div className="cepp-story__intro">
          <p className="c01-eyebrow">Trust and compliance</p>
          <h2 id="safe-title" className="type-section">Built-in safeguards.</h2>
        </div>
        <ul className="cepp-safeguards__list">
          {safeguards.map(({ title, copy, icon }) => (
            <li key={title}>
              <BrandPictogram name={icon} className="siola-pictogram" />
              <h3 className="type-emphasis">{title}</h3>
              <p className="type-body text-graphite">{copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

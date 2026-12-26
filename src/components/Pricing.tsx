import { Check } from 'lucide-react';
import { PACKAGES } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { formatMoney, scrollToId } from '../lib/kit';

export function Pricing() {
  const { kit, selectPackage } = useKit();

  return (
    <section className="section section-light" id="pricing">
      <div className="container">
        <p className="kicker">Pricing</p>
        <h2 className="section-title" style={{ margin: '10px 0 12px' }}>
          Pick Your Growth Level
        </h2>
        <p className="section-copy" style={{ marginBottom: 28 }}>
          Transparent packages for local service businesses. Selecting a tier adds it to your kit quote.
        </p>
        <div className="pricing-grid">
          {PACKAGES.map((item) => (
            <article key={item.id} className={`price-card ${item.popular ? 'popular' : ''}`}>
              {item.popular && <span className="price-badge">Most Popular</span>}
              <div>
                <h3>{item.name}</h3>
                {item.shortName !== item.name && <p className="section-copy">{item.shortName}</p>}
                <p className="section-copy">{item.blurb}</p>
              </div>
              <div className="price-amount">
                {formatMoney(item.price)}
                <small>{item.cadence === 'monthly' ? ' /mo' : ' one-time'}</small>
              </div>
              <ul className="feature-list">
                {item.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} color="#C9A227" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`btn ${item.popular ? 'btn-gold' : 'btn-dark'} btn-block`}
                type="button"
                onClick={() => {
                  selectPackage(item.id);
                  scrollToId('builder');
                }}
              >
                {kit.selectedPackage === item.id ? 'Selected in Kit' : 'Get Started'}
              </button>
            </article>
          ))}
        </div>
        <p className="pricing-note">No long-term contracts. Cancel anytime.</p>
      </div>
    </section>
  );
}

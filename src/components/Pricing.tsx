import { Check, Crown, Rocket, TrendingUp } from 'lucide-react';
import { PACKAGES, type PackageId } from '../data/catalog';
import { formatMoney } from '../lib/kit';
import { Link } from '../lib/router';
import { Reveal } from './Reveal';

const ICONS: Record<PackageId, typeof Rocket> = {
  foundation: Rocket,
  growth: TrendingUp,
  booked: Crown,
};

export function Pricing({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section section-charcoal" id="pricing">
      <div className="container">
        <h2 className="section-title center-title light-title">
          Pick Your <span className="gold-text">Growth Level</span>
        </h2>
        {!compact && (
          <p className="section-copy center-copy">
            Managed marketing packages start with a call. They are never added to the brand-asset cart.
          </p>
        )}
        <div className="pricing-grid">
          {PACKAGES.map((item, index) => {
            const Icon = ICONS[item.id];
            return (
              <Reveal key={item.id} delay={index * 55}>
                <article className={`price-card ${item.popular ? 'popular' : ''}`}>
                  {item.popular && <span className="price-ribbon">Most Popular</span>}
                  <div className="price-head">
                    <span className={`price-icon ${item.popular ? 'gold' : ''}`}>
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.blurb}</p>
                    </div>
                  </div>
                  <div className="price-amount">
                    {formatMoney(item.price)}
                    <small>{item.cadence === 'monthly' ? ' /MONTH' : ' ONE-TIME'}</small>
                  </div>
                  <ul className="feature-list">
                    {(compact ? item.features.slice(0, 3) : item.features).map((feature) => (
                      <li key={feature}>
                        <Check size={16} color="#D4AF37" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link className="btn btn-gold btn-block" to={`/book?plan=${item.id}`}>
                    Book a Call
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="pricing-note">No long-term contracts. Cancel anytime.</p>
        {compact && (
          <p className="pricing-compare">
            <Link to="/marketing">Compare all packages</Link>
          </p>
        )}
      </div>
    </section>
  );
}

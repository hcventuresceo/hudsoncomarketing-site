import { Check, Crown, Rocket, TrendingUp } from 'lucide-react';
import { PACKAGES, type PackageId } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { formatMoney, scrollToId } from '../lib/kit';
import { Reveal } from './Reveal';

const ICONS: Record<PackageId, typeof Rocket> = {
  foundation: Rocket,
  growth: TrendingUp,
  booked: Crown,
};

export function Pricing() {
  const { kit, selectPackage } = useKit();

  return (
    <section className="section section-white" id="pricing">
      <div className="container">
        <h2 className="section-title center-title">
          Pick Your <span className="gold-text">Growth Level</span>
        </h2>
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
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <Check size={16} color="#D4AF37" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    className="btn btn-gold btn-block"
                    type="button"
                    onClick={() => {
                      selectPackage(item.id);
                      scrollToId('brand-builder');
                    }}
                  >
                    {kit.selectedPackage === item.id ? 'Selected in Kit' : 'Get Started'}
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="pricing-note">No long-term contracts. Cancel anytime.</p>
      </div>
    </section>
  );
}

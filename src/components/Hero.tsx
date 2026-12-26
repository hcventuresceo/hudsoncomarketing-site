import { Check } from 'lucide-react';
import { TRUST_POINTS } from '../data/catalog';
import { scrollToId } from '../lib/kit';

const POINTS = [
  'Websites that convert',
  'Branded materials that look professional',
  'Google Business Profile that ranks',
  'Ongoing management that drives results',
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            More Jobs.
            <span>Less Guesswork.</span>
          </h1>
          <p className="hero-lead">
            Everything your business needs to get found, build trust, and win more work.
          </p>
          <ul className="hero-points">
            {POINTS.map((point) => (
              <li key={point}>
                <Check size={16} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="hero-ctas">
            <button className="btn btn-gold" type="button" onClick={() => scrollToId('pricing')}>
              See Packages
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => scrollToId('products')}>
              Shop Products
            </button>
          </div>
          <div className="hero-trust">
            {TRUST_POINTS.slice(0, 3).map((item) => (
              <div className="hero-trust-item" key={item.title}>
                <Check size={14} />
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-photo" aria-hidden="true">
        <img src="/images/hero-showcase.jpg" alt="" />
        <div className="hero-photo-mask" />
      </div>
    </section>
  );
}

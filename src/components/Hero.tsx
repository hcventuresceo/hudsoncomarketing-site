import { Check } from 'lucide-react';
import { TRUST_POINTS } from '../data/catalog';
import { scrollToId } from '../lib/kit';
import { BusinessCardMock, ReviewStandMock, TruckDecalMock } from './ProductMockups';


const POINTS = [
  'Websites that convert',
  'Google Business Profile setup',
  'Review systems that build trust',
  'Branded materials that look professional',
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <p className="kicker">Hudson &amp; Co. Growth Systems</p>
          <h1>
            More Jobs.
            <span>Less Guesswork.</span>
          </h1>
          <p className="hero-lead">
            Everything your local business needs to get found, build trust, and win more work —
            without stitching tools together yourself.
          </p>
          <ul className="hero-points">
            {POINTS.map((point) => (
              <li key={point}>
                <Check size={18} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="hero-ctas">
            <button className="btn btn-gold" type="button" onClick={() => scrollToId('builder')}>
              Build My Kit
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => scrollToId('pricing')}>
              See Packages
            </button>
          </div>
          <div className="trust-strip">
            {TRUST_POINTS.slice(0, 3).map((item) => (
              <div className="trust-chip" key={item.title}>
                <Check size={16} color="#D4AF37" />
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div className="stage-glow" />
          <div className="laptop">
            <div className="laptop-screen">
              <div className="brand-lockup" style={{ marginBottom: 16 }}>
                <img src="/logo.png" alt="" width={28} height={28} style={{ borderRadius: 6 }} />
                <div>
                  <div className="tiny" style={{ letterSpacing: '0.12em' }}>HUDSON &amp; CO.</div>
                  <div className="tiny" style={{ color: '#D4AF37' }}>LOCAL GROWTH SITE</div>
                </div>
              </div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 28, lineHeight: 1.05 }}>
                Booked jobs.
                <br />
                <span style={{ color: '#D4AF37' }}>Clear next steps.</span>
              </div>
              <p className="tiny" style={{ marginTop: 12, color: '#cfcabe', maxWidth: 280 }}>
                A conversion-ready site, review path, and branded follow-up for local service crews.
              </p>
              <div className="btn btn-gold" style={{ marginTop: 16, minHeight: 36, pointerEvents: 'none' }}>
                Request a quote
              </div>
            </div>
            <div className="laptop-base" />
          </div>
          <div className="hero-kit-row">
            <ReviewStandMock name="Hudson & Co." logoUrl="/logo.png" color="#D4AF37" />
            <BusinessCardMock name="Hudson & Co." logoUrl="/logo.png" color="#D4AF37" industry="Growth Systems" />
            <TruckDecalMock name="Hudson & Co." logoUrl="/logo.png" color="#D4AF37" />
          </div>
        </div>
      </div>
    </section>
  );
}

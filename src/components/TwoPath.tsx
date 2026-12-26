import { Check } from 'lucide-react';
import { scrollToId } from '../lib/kit';

export function TwoPath() {
  return (
    <section className="section section-light" id="solutions">
      <div className="container">
        <p className="kicker">Solutions</p>
        <h2 className="section-title" style={{ margin: '10px 0 12px' }}>
          Two ways we help your business grow.
        </h2>
        <p className="section-copy" style={{ marginBottom: 28 }}>
          Start with the problem in front of you. We will route you to the matching system.
        </p>
        <div className="path-grid">
          <article className="path-card">
            <p className="kicker">Marketing &amp; Growth Systems</p>
            <h3>I need more customers.</h3>
            <p className="section-copy" style={{ color: '#cfcabe' }}>
              Get found, earn trust, and make it easy for local customers to call, book, and leave a review.
            </p>
            <ul className="path-list">
              {[
                'Websites that convert',
                'Google Business Profile management',
                'Review and reputation systems',
                'Local SEO and content support',
                'Ads run and optimized',
                'Monthly management and reporting',
              ].map((item) => (
                <li key={item}>
                  <Check size={16} color="#D4AF37" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn btn-gold" type="button" onClick={() => scrollToId('pricing')}>
              Explore Growth Packages
            </button>
          </article>

          <article className="path-card">
            <p className="kicker">Branded Physical &amp; Digital Assets</p>
            <h3>I already have customers. I need better branding.</h3>
            <p className="section-copy" style={{ color: '#cfcabe' }}>
              Look established everywhere your name shows up — cards, trucks, yards, counters, and welcome kits.
            </p>
            <ul className="path-list">
              {[
                'Business cards and stationery',
                'Review products (NFC, QR, stands)',
                'Signs and banners',
                'Apparel, decals, and vehicle marks',
                'Proposal and presentation folders',
                'Welcome kits and more',
              ].map((item) => (
                <li key={item}>
                  <Check size={16} color="#D4AF37" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn btn-gold" type="button" onClick={() => scrollToId('builder')}>
              Open Brand Builder
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

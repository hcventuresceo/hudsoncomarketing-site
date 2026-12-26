import { Check } from 'lucide-react';
import { scrollToId } from '../lib/kit';

export function TwoPath() {
  return (
    <section className="section section-white" id="solutions">
      <div className="container">
        <h2 className="section-title center-title">Two ways we help your business grow.</h2>
        <div className="path-grid">
          <article className="path-card">
            <div className="path-copy">
              <h3>
                I need <span>more customers.</span>
              </h3>
              <p>Done-for-you marketing systems that get you found and keep your phone ringing.</p>
              <ul className="path-list">
                {[
                  'Websites that convert',
                  'Google Business Profile management',
                  'Review and reputation systems',
                  'Local SEO and content',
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
                Explore Marketing Solutions →
              </button>
            </div>
            <div className="path-visual path-visual-phone">
              <img src="/images/path-leads-phone.jpg" alt="Smartphone showing a leads dashboard preview" />
            </div>
          </article>

          <article className="path-card">
            <div className="path-copy">
              <h3>
                I already have customers. I need <span>better branding.</span>
              </h3>
              <p>Premium branded materials that make your business look professional everywhere.</p>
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
              <button className="btn btn-gold" type="button" onClick={() => scrollToId('products')}>
                Shop Brand Assets →
              </button>
            </div>
            <div className="path-visual path-visual-truck">
              <img src="/images/path-branding-truck.jpg" alt="Matte black service truck with Hudson and Co. branding" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

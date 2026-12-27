import { Check } from 'lucide-react';
import { Link } from '../lib/router';

const CUSTOMER_POINTS = [
  'Websites that convert',
  'Google Business Profile management',
  'Review and reputation systems',
  'Local SEO and content',
  'Ads run and optimized',
  'Monthly management and reporting',
] as const;

const BRAND_POINTS = [
  'Business cards and stationery',
  'Review products (NFC, QR, stands)',
  'Signs and banners',
  'Apparel, decals, and vehicle marks',
  'Proposal and presentation folders',
  'Welcome kits and more',
] as const;

export function TwoPath() {
  return (
    <section className="section section-obsidian section-white-theme" id="solutions">
      <div className="container">
        <h2 className="section-title">Two ways we help your business grow.</h2>
        <div className="path-grid">
          <article className="path-card">
            <div className="path-copy">
              <h3>I need more customers.</h3>
              <p>Done-for-you marketing systems that get you found and keep your phone ringing.</p>
              <ul className="path-list">
                {CUSTOMER_POINTS.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link className="btn btn-gold" to="/marketing">
                Explore Marketing Solutions
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <div className="path-visual path-visual-phone">
              <img
                src="/images/path-leads-phone.jpg"
                alt="Smartphone showing a leads dashboard preview"
                width={864}
                height={1152}
              />
            </div>
          </article>

          <article className="path-card path-card-brand">
            <div className="path-copy">
              <h3>I already have customers. I need better branding.</h3>
              <p>Premium branded materials that make your business look professional everywhere.</p>
              <ul className="path-list">
                {BRAND_POINTS.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link className="btn btn-gold" to="/shop">
                Shop Brand Assets
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <div className="path-visual path-visual-truck">
              <img
                src="/images/path-branding-truck.jpg"
                alt="Matte black service truck with Hudson and Co. branding"
                width={1128}
                height={388}
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

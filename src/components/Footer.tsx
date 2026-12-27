import { CONTACT, INDUSTRIES, PRODUCTS } from '../data/catalog';
import { Link } from '../lib/router';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" to="/">
            <img src="/logo.png" alt="Hudson & Co. crest" width={42} height={42} />
            <span className="brand-copy">
              <strong>HUDSON &amp; CO.</strong>
              <span>Growth Systems</span>
            </span>
          </Link>
          <p className="section-copy footer-blurb">
            Growth systems and branded materials for local service businesses.
          </p>
          <p className="section-copy footer-legal">{CONTACT.legalName}</p>
        </div>
        <div>
          <h3>Solutions</h3>
          <Link to="/marketing">Marketing Systems</Link>
          <Link to="/marketing">Growth Packages</Link>
          <Link to="/brand-builder">Brand Builder</Link>
        </div>
        <div>
          <h3>Products</h3>
          {PRODUCTS.slice(0, 5).map((product) => (
            <Link key={product.id} to="/shop">
              {product.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Industries</h3>
          {INDUSTRIES.slice(0, 5).map((industry) => (
            <Link key={industry} to="/marketing">
              {industry}
            </Link>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={CONTACT.linkedinRyan} target="_blank" rel="noopener noreferrer">
            Ryan Hudson
          </a>
          <a href={CONTACT.linkedinDeidre} target="_blank" rel="noopener noreferrer">
            Deidre Hudson
          </a>
          <Link to="/faq">FAQs</Link>
          <Link to="/book">Book a Call</Link>
        </div>
      </div>
      <div className="container footer-copy">
        © {new Date().getFullYear()} {CONTACT.legalName}. All rights reserved.
      </div>
    </footer>
  );
}

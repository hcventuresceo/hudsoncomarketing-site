import { CONTACT, INDUSTRIES, PRODUCTS } from '../data/catalog';
import { scrollToId } from '../lib/kit';

interface FooterProps {
  onBookCall: () => void;
}

export function Footer({ onBookCall }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#top">
            <img src="/logo.png" alt="Hudson & Co. crest" width={42} height={42} />
            <span className="brand-copy">
              <strong>HUDSON &amp; CO.</strong>
              <span>Growth Systems</span>
            </span>
          </a>
          <p className="section-copy" style={{ marginTop: 14 }}>
            Growth systems and branded materials for local service businesses.
          </p>
          <p className="section-copy" style={{ marginTop: 10 }}>
            {CONTACT.legalName}
          </p>
        </div>
        <div>
          <h3>Solutions</h3>
          <button type="button" onClick={() => scrollToId('solutions')}>Marketing Systems</button>
          <button type="button" onClick={() => scrollToId('pricing')}>Growth Packages</button>
          <button type="button" onClick={() => scrollToId('brand-builder')}>Brand Builder</button>
        </div>
        <div>
          <h3>Products</h3>
          {PRODUCTS.slice(0, 5).map((product) => (
            <button key={product.id} type="button" onClick={() => scrollToId('products')}>
              {product.name}
            </button>
          ))}
        </div>
        <div>
          <h3>Industries</h3>
          {INDUSTRIES.slice(0, 5).map((industry) => (
            <button key={industry} type="button" onClick={() => scrollToId('industries')}>
              {industry}
            </button>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={CONTACT.linkedinRyan} target="_blank" rel="noopener noreferrer">Ryan Hudson</a>
          <a href={CONTACT.linkedinDeidre} target="_blank" rel="noopener noreferrer">Deidre Hudson</a>
          <button type="button" onClick={onBookCall}>Book a Call</button>
        </div>
      </div>
      <div className="container" style={{ marginTop: 28, color: '#8d887e', fontSize: 14 }}>
        © {new Date().getFullYear()} {CONTACT.legalName}. All rights reserved.
      </div>
    </footer>
  );
}

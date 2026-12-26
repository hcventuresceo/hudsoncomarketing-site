import { PRODUCTS } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { formatMoney, scrollToId } from '../lib/kit';
import { Reveal } from './Reveal';

export function Products() {
  const { kit, addProduct } = useKit();

  return (
    <section className="section section-ink" id="products">
      <div className="container">
        <h2 className="section-title center-title light-title">
          Shop <span className="gold-text">Branded Products</span>
        </h2>
        <p className="section-copy center-copy">Professional materials. Built for your business.</p>
        <div className="product-grid">
          {PRODUCTS.map((product, index) => {
            const quantity = kit.quantities[product.id];
            return (
              <Reveal key={product.id} delay={Math.min(index, 5) * 40}>
                <article className="product-card">
                  <div className="product-visual">
                    <img src={product.image} alt={product.name} width={1024} height={1024} />
                  </div>
                  <h3>{product.name}</h3>
                  <div className="product-price">From {formatMoney(product.priceFrom)}</div>
                  <button
                    className={`product-add ${quantity > 0 ? 'is-added' : ''}`}
                    type="button"
                    onClick={() => addProduct(product.id)}
                  >
                    {quantity > 0 ? `✓ Added · ${quantity}` : '+ Add to Kit'}
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="center-actions">
          <button className="btn btn-outline-gold" type="button" onClick={() => scrollToId('brand-builder')}>
            Open Brand Builder
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

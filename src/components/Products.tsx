import { PRODUCTS } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { formatMoney, scrollToId } from '../lib/kit';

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
          {PRODUCTS.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-visual">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <div className="product-price">From {formatMoney(product.priceFrom)}</div>
              <button className="product-add" type="button" onClick={() => addProduct(product.id)}>
                {kit.quantities[product.id] > 0 ? `Added · ${kit.quantities[product.id]}` : '+ Add to Kit'}
              </button>
            </article>
          ))}
        </div>
        <div className="center-actions">
          <button className="btn btn-outline-gold" type="button" onClick={() => scrollToId('brand-builder')}>
            Open Brand Builder
          </button>
        </div>
      </div>
    </section>
  );
}

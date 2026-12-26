import { PRODUCTS } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { displayName, formatMoney } from '../lib/kit';
import { ProductMock } from './ProductMockups';

export function Products() {
  const { kit, addProduct } = useKit();
  const name = displayName(kit);

  return (
    <section className="section section-dark" id="products">
      <div className="container">
        <p className="kicker">Branded products</p>
        <h2 className="section-title" style={{ margin: '10px 0 12px' }}>
          Shop branded Products
        </h2>
        <p className="section-copy" style={{ marginBottom: 28 }}>
          Professional materials built for local businesses. Add any piece to your live kit quote.
        </p>
        <div className="product-grid">
          {PRODUCTS.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-visual">
                <ProductMock
                  id={product.id}
                  name={name}
                  logoUrl={kit.logoUrl}
                  color={kit.accentColor}
                  industry={kit.industry}
                />
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <p className="section-copy">{product.blurb}</p>
                <div className="product-price">From {formatMoney(product.priceFrom)}</div>
                <button className="btn btn-outline-gold btn-block" type="button" onClick={() => addProduct(product.id)}>
                  {kit.quantities[product.id] > 0 ? `Added · ${kit.quantities[product.id]}` : 'Add to Kit'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

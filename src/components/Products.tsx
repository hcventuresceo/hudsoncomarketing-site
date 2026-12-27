import { useMemo, useState } from 'react';
import { PRODUCTS, type ProductId } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { formatMoney } from '../lib/kit';
import { Link } from '../lib/router';
import { Reveal } from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'cards', label: 'Cards' },
  { id: 'review', label: 'Review' },
  { id: 'signs', label: 'Signs' },
  { id: 'vehicle', label: 'Vehicle' },
  { id: 'kits', label: 'Kits' },
] as const;

const CATEGORY: Record<ProductId, (typeof FILTERS)[number]['id']> = {
  'business-cards': 'cards',
  'nfc-tap-cards': 'cards',
  'review-cards': 'review',
  'review-stands': 'review',
  'yard-signs': 'signs',
  'truck-decals': 'vehicle',
  'proposal-folders': 'kits',
  'welcome-kits': 'kits',
};

export function Products({
  featuredOnly = false,
  showFilters = false,
}: {
  featuredOnly?: boolean;
  showFilters?: boolean;
}) {
  const { kit, addProduct, setQuoteOpen } = useKit();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');

  const visible = useMemo(() => {
    const list = featuredOnly ? PRODUCTS.slice(0, 4) : PRODUCTS;
    if (!showFilters || filter === 'all') return list;
    return list.filter((product) => CATEGORY[product.id] === filter);
  }, [featuredOnly, filter, showFilters]);

  return (
    <section className="section section-ink" id="products">
      <div className="container">
        <h2 className="section-title center-title light-title">
          Shop <span className="gold-text">Branded Products</span>
        </h2>
        <p className="section-copy center-copy">Professional materials. Built for your business.</p>
        {showFilters && (
          <div className="filter-row" role="tablist" aria-label="Product categories">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                className={`industry-pill ${filter === item.id ? 'selected' : ''}`}
                type="button"
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <div className="product-grid">
          {visible.map((product, index) => {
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
                  {quantity > 0 && (
                    <button className="product-cart-link" type="button" onClick={() => setQuoteOpen(true)}>
                      View cart
                    </button>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className={`center-actions ${featuredOnly ? 'brand-strip-actions' : ''}`}>
          {featuredOnly ? (
            <>
              <Link className="btn btn-outline-gold" to="/shop">
                Explore All Brand Assets
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link className="btn btn-ghost" to="/brand-builder">
                Launch Brand Builder
              </Link>
            </>
          ) : (
            <Link className="btn btn-outline-gold" to="/brand-builder">
              Open Brand Builder
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

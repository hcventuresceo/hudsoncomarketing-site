import { useMemo, useState } from 'react';
import { PRODUCTS, type BrandProduct, type ProductId } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { formatMoney } from '../lib/kit';
import { Link } from '../lib/router';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'cards', label: 'Cards' },
  { id: 'review', label: 'Review' },
  { id: 'signs', label: 'Signs' },
  { id: 'vehicle', label: 'Vehicle' },
  { id: 'kits', label: 'Kits' },
] as const;

const FEATURED_PRODUCT_IDS: ProductId[] = [
  'business-cards',
  'proposal-folders',
  'review-stands',
  'truck-decals',
];

const FEATURED_PRODUCTS: BrandProduct[] = FEATURED_PRODUCT_IDS.map((id) => {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    throw new Error(`Missing featured product: ${id}`);
  }
  return product;
});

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
  hideIntro = false,
}: {
  featuredOnly?: boolean;
  showFilters?: boolean;
  hideIntro?: boolean;
}) {
  const { kit, addProduct, setQuoteOpen } = useKit();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');

  const visible = useMemo(() => {
    const list = featuredOnly ? FEATURED_PRODUCTS : PRODUCTS;
    if (!showFilters || filter === 'all') return list;
    return list.filter((product) => CATEGORY[product.id] === filter);
  }, [featuredOnly, filter, showFilters]);

  return (
    <section className={`section section-ink ${hideIntro ? 'products-follow' : ''}`} id="products">
      <div className="container">
        {!hideIntro && (
          <>
            <h2 className="section-title">Shop Branded Products</h2>
            <p className="section-copy">Professional materials. Built for your business.</p>
          </>
        )}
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
          {visible.map((product) => {
            const quantity = kit.quantities[product.id];
            return (
              <article className="product-card" key={product.id}>
                <div className="product-visual">
                  <img src={product.image} alt={product.name} width={1024} height={1024} />
                </div>
                <div className="product-meta">
                  <h3>{product.name}</h3>
                  <div className="product-price">From {formatMoney(product.priceFrom)}</div>
                </div>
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

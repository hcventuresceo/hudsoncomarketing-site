import { useEffect } from 'react';
import { useKit } from '../context/KitContext';
import { SEO } from '../components/SEO';
import { Link } from '../lib/router';

export function CheckoutSuccessPage() {
  const { clearCart } = useKit();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <>
      <SEO
        title="Order received | Hudson & Co. Growth Systems"
        description="Your brand-asset order was received. Proofs are reviewed before production."
        path="/checkout/success"
      />
      <section className="section section-ink page-hero">
        <div className="container narrow-page">
          <p className="kicker">Checkout</p>
          <h1 className="section-title">Order received.</h1>
          <p className="section-copy">
            The Kit Cart is cleared. Next, Hudson & Co. reviews the proof details and confirms production before anything is printed or shipped.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-gold" to="/brand-builder">
              Review Brand Builder
            </Link>
            <Link className="btn btn-ghost" to="/">
              Back home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

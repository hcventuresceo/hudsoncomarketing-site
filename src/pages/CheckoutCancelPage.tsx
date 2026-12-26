import { useKit } from '../context/KitContext';
import { SEO } from '../components/SEO';
import { Link } from '../lib/router';

export function CheckoutCancelPage() {
  const { setQuoteOpen } = useKit();

  return (
    <>
      <SEO
        title="Checkout canceled | Hudson & Co. Growth Systems"
        description="Checkout was canceled. Your Kit Cart items are still saved."
        path="/checkout/cancel"
      />
      <section className="section section-ink page-hero">
        <div className="container narrow-page">
          <p className="kicker">Checkout</p>
          <h1 className="section-title">Checkout canceled.</h1>
          <p className="section-copy">Your Kit Cart items are still saved. You can return to the shop or reopen the cart.</p>
          <div className="hero-ctas">
            <Link className="btn btn-gold" to="/shop">
              Back to shop
            </Link>
            <button className="btn btn-ghost" type="button" onClick={() => setQuoteOpen(true)}>
              Reopen Kit Cart
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

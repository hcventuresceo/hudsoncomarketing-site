import { useState } from 'react';
import { CONTACT, PRODUCTS } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { startCheckout } from '../lib/checkout';
import { buildMailto, buildQuoteText, cartItemCount, cartSubtotal, formatMoney } from '../lib/kit';
import { Link } from '../lib/router';

export function QuoteSummary() {
  const { kit, setNotes, setQuantity } = useKit();
  const [copied, setCopied] = useState(false);
  const [checkoutNote, setCheckoutNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const count = cartItemCount(kit);
  const subtotal = cartSubtotal(kit);

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(buildQuoteText(kit));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const checkout = async () => {
    setBusy(true);
    setCheckoutNote(null);
    const result = await startCheckout(kit);
    setBusy(false);
    if (result.ok && result.url) {
      window.location.assign(result.url);
      return;
    }
    setCheckoutNote(result.message || 'Checkout could not be started.');
  };

  return (
    <aside className="quote-panel" aria-live="polite">
      <p className="kicker">Kit cart</p>
      <h3 className="quote-title">Your brand assets</h3>
      <div className="quote-lines">
        {count === 0 && <p className="section-copy">No brand assets in the cart yet.</p>}
        {PRODUCTS.filter((product) => kit.quantities[product.id] > 0).map((product) => {
          const quantity = kit.quantities[product.id];
          return (
          <div className="quote-line" key={product.id}>
            <div>
              <strong>{product.name}</strong>
              <div className="section-copy">
                {formatMoney(product.priceFrom)} each · {formatMoney(product.priceFrom * quantity)}
              </div>
            </div>
            <div className="qty-controls">
              <button type="button" aria-label={`Decrease ${product.name}`} onClick={() => setQuantity(product.id, quantity - 1)}>
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button type="button" aria-label={`Increase ${product.name}`} onClick={() => setQuantity(product.id, quantity + 1)}>
                +
              </button>
              <button type="button" aria-label={`Remove ${product.name}`} onClick={() => setQuantity(product.id, 0)}>
                Remove
              </button>
            </div>
          </div>
          );
        })}
      </div>
      <div className="field">
        <label htmlFor="cart-notes">Business or print notes</label>
        <textarea
          id="cart-notes"
          value={kit.notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Service area, offer details, print notes..."
        />
      </div>
      <div className="totals">
        <div>Subtotal: {formatMoney(subtotal)}</div>
        <p className="section-copy">Starting prices only. Final proofs are confirmed before production.</p>
      </div>
      {checkoutNote && <p className="checkout-notice">{checkoutNote}</p>}
      <div className="quote-actions">
        <button className="btn btn-gold btn-block" type="button" onClick={() => void checkout()} disabled={busy || count === 0}>
          {busy ? 'Starting checkout…' : 'Checkout with Stripe'}
        </button>
        <button className="btn btn-outline-gold btn-block" type="button" onClick={copyQuote}>
          {copied ? 'Quote copied' : 'Copy quote'}
        </button>
        <a className="btn btn-outline-gold btn-block" href={buildMailto(kit)}>
          Email this kit
        </a>
        <Link className="btn btn-ghost btn-block" to="/book">
          Book a Call
        </Link>
        <p className="section-copy">
          Or write {CONTACT.email}. Marketing packages are booked on a call, not added to this cart.
        </p>
      </div>
    </aside>
  );
}

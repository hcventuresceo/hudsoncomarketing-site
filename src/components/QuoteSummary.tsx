import { useState } from 'react';
import { CONTACT } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { buildMailto, buildQuoteText, formatMoney, kitTotals } from '../lib/kit';

export function QuoteSummary() {
  const { kit, setQuantity } = useKit();
  const totals = kitTotals(kit);
  const [copied, setCopied] = useState(false);

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(buildQuoteText(kit));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside className="quote-panel" aria-live="polite">
      <p className="kicker">Kit quote</p>
      <h3 className="quote-title">Your selected kit</h3>
      <div className="quote-lines">
        <div className="quote-line">
          <div>
            <strong>Selected package</strong>
            <div className="section-copy">
              {totals.selected
                ? `${totals.selected.name} · ${formatMoney(totals.selected.price)}${totals.selected.cadence === 'monthly' ? '/mo' : ' one-time'}`
                : 'None selected'}
            </div>
          </div>
          {totals.selected && <span className="kicker">Selected</span>}
        </div>
        {totals.productLines.map((line) => (
          <div className="quote-line" key={line.product.id}>
            <div>
              <strong>{line.product.name}</strong>
              <div className="section-copy">From {formatMoney(line.lineTotal)}</div>
            </div>
            <div className="qty-controls">
              <button type="button" aria-label={`Decrease ${line.product.name}`} onClick={() => setQuantity(line.product.id, line.quantity - 1)}>
                −
              </button>
              <span className="qty-value">{line.quantity}</span>
              <button type="button" aria-label={`Increase ${line.product.name}`} onClick={() => setQuantity(line.product.id, line.quantity + 1)}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="totals">
        <div>One-time total: {formatMoney(totals.oneTime)}</div>
        <div>Monthly total: {formatMoney(totals.monthly)}</div>
        <p className="section-copy">Starting prices only. Final proofs are confirmed before production.</p>
      </div>
      <div className="quote-actions">
        <button className="btn btn-gold btn-block" type="button" onClick={copyQuote}>
          {copied ? 'Quote copied' : 'Copy quote'}
        </button>
        <a className="btn btn-outline-gold btn-block" href={buildMailto(kit)}>
          Email this quote
        </a>
        <p className="section-copy">
          Or write {CONTACT.email}. This request is not submitted to a server from this page.
        </p>
      </div>
    </aside>
  );
}

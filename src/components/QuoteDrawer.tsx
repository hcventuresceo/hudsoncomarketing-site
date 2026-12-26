import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useKit } from '../context/KitContext';
import { QuoteSummary } from './QuoteSummary';

export function QuoteDrawer() {
  const { quoteOpen, setQuoteOpen } = useKit();

  useEffect(() => {
    if (!quoteOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setQuoteOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quoteOpen, setQuoteOpen]);

  return (
    <div className={`quote-drawer ${quoteOpen ? 'open' : ''}`} aria-hidden={!quoteOpen}>
      <button className="quote-backdrop" type="button" aria-label="Close quote" onClick={() => setQuoteOpen(false)} />
      <div className="quote-sheet" role="dialog" aria-modal="true" aria-label="Kit quote">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <strong>Kit Quote</strong>
          <button className="icon-btn" type="button" aria-label="Close quote" onClick={() => setQuoteOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <QuoteSummary />
      </div>
    </div>
  );
}

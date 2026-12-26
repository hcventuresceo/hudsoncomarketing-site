import { TRADE_CARDS } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { useRouter } from '../lib/router';
import { Reveal } from './Reveal';

export function Industries() {
  const { setIndustry } = useKit();
  const { navigate } = useRouter();

  return (
    <section className="section section-obsidian industries-section" id="industries">
      <div className="container">
        <h2 className="section-title center-title light-title">
          Built for <span className="gold-text">your industry.</span>
        </h2>
        <p className="section-copy center-copy">
          Pick the trade that matches the work. The Brand Builder opens with that industry already selected.
        </p>
        <Reveal>
          <div className="trade-grid">
            {TRADE_CARDS.map((trade) => (
              <button
                key={trade.name}
                className="trade-card"
                type="button"
                onClick={() => {
                  setIndustry(trade.name);
                  navigate('/brand-builder');
                }}
              >
                <img
                  src={trade.image}
                  alt={`${trade.name} at work`}
                  width={1152}
                  height={864}
                  loading="lazy"
                />
                <span className="trade-card-scrim" />
                <span className="trade-card-copy">
                  <strong>{trade.name}</strong>
                  <em>{trade.outcome}</em>
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

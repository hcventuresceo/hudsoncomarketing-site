import { INDUSTRIES } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { scrollToId } from '../lib/kit';

export function Industries() {
  const { setIndustry } = useKit();

  return (
    <section className="section section-dark" id="industries">
      <div className="container">
        <p className="kicker">Industries</p>
        <h2 className="section-title" style={{ margin: '10px 0 12px' }}>
          Built for <span className="gold-text">your industry.</span>
        </h2>
        <p className="section-copy" style={{ marginBottom: 28 }}>
          Choose a trade to pre-select it in the Brand Builder.
        </p>
        <div className="industry-grid">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry}
              className="industry-card"
              type="button"
              onClick={() => {
                setIndustry(industry);
                scrollToId('builder');
              }}
            >
              {industry}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';

const FAQS = [
  {
    q: 'What happens on the strategy call?',
    a: 'Ryan reviews the jobs you want more of, the current website, Google profile, and reviews, then recommends a Growth Level. Nothing is added to a cart from that conversation.',
  },
  {
    q: 'Are there long-term contracts?',
    a: 'No. Monthly marketing plans can be canceled anytime. Brand-asset orders are one-time purchases.',
  },
  {
    q: 'How long until a marketing system is live?',
    a: 'After the call and audit, the build starts. Timing depends on the Growth Level, and the launch date is confirmed before work begins.',
  },
  {
    q: 'Do I approve proofs before anything is printed?',
    a: 'Yes. Brand assets stay in proof review until you approve the name, colors, and layout. Production starts after that approval.',
  },
  {
    q: 'How does kit checkout work?',
    a: 'Brand assets go in the Kit Cart and check out through Stripe when keys are connected. If checkout is not live yet, the cart can email the kit or send you to book a call.',
  },
  {
    q: 'Can the branding match my existing trucks and signs?',
    a: 'Yes. The Brand Builder uses your business name, trade, accent color, and logo so the stand, card, yard sign, and door mark stay consistent.',
  },
] as const;

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section section-charcoal" id="faq">
      <div className="container faq-shell">
        <h2 className="section-title center-title light-title">
          Questions contractors <span className="gold-text">ask first</span>
        </h2>
        <div className="faq-accordion">
          {FAQS.map((item, index) => {
            const expanded = open === index;
            return (
              <article className={`faq-row ${expanded ? 'is-open' : ''}`} key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      {expanded ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-panel"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  aria-hidden={!expanded}
                >
                  <p>{item.a}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

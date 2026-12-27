import { useState } from 'react';
import { getFaqItem } from '../data/faq';
import { Link } from '../lib/router';
import { FaqAnswer } from './FaqAnswer';

export function Faq({
  ids,
  title = 'Questions contractors ask first',
}: {
  ids: readonly string[];
  title?: string;
}) {
  const items = ids.map((id) => getFaqItem(id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const [open, setOpen] = useState(items[0]?.id ?? '');

  return (
    <section className="section section-charcoal" id="faq">
      <div className="container faq-shell">
        <h2 className="section-title center-title light-title">
          {title.includes('ask first') ? (
            <>
              Questions contractors <span className="gold-text">ask first</span>
            </>
          ) : (
            title
          )}
        </h2>
        <div className="faq-accordion">
          {items.map((item) => {
            const expanded = open === item.id;
            return (
              <article className={`faq-row ${expanded ? 'is-open' : ''}`} key={item.id} id={`preview-${item.id}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-button-${item.id}`}
                    onClick={() => setOpen(expanded ? '' : item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      {expanded ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-panel"
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-button-${item.id}`}
                  aria-hidden={!expanded}
                >
                  <FaqAnswer blocks={item.answer} />
                </div>
              </article>
            );
          })}
        </div>
        <p className="faq-more">
          <Link className="faq-more-link" to="/faq">
            See all FAQs
          </Link>
        </p>
      </div>
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  faqSearchText,
  type FaqCategoryId,
} from '../data/faq';
import { FaqAnswer } from '../components/FaqAnswer';
import { SEO } from '../components/SEO';
import { Link, useRouter } from '../lib/router';

function readHashId() {
  return window.location.hash.replace(/^#/, '');
}

export function FaqPage() {
  const { hash } = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FaqCategoryId | 'all'>('all');
  const [openId, setOpenId] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'all' && item.categoryId !== category) return false;
      if (!needle) return true;
      return faqSearchText(item).includes(needle);
    });
  }, [category, query]);

  useEffect(() => {
    const id = hash.replace(/^#/, '') || readHashId();
    if (!id) return;

    const item = FAQ_ITEMS.find((entry) => entry.id === id);
    const categoryMatch = FAQ_CATEGORIES.find((entry) => entry.id === id);
    if (item) {
      setCategory('all');
      setQuery('');
      setOpenId(item.id);
    } else if (categoryMatch) {
      setCategory(categoryMatch.id);
      setQuery('');
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  const copyLink = async (id: string) => {
    const url = `${window.location.origin}/faq#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((current) => (current === id ? '' : current)), 1800);
    } catch {
      setCopiedId('');
    }
  };

  return (
    <>
      <SEO
        title="FAQ | Hudson & Co. Growth Systems"
        description="Answers about Hudson & Co. pricing, contracts, marketing systems, ownership, brand assets, proofs, and fulfillment."
        path="/faq"
      />
      <section className="section section-ink page-hero">
        <div className="container faq-page-hero">
          <p className="kicker">FAQ</p>
          <h1 className="section-title">Answers before the strategy call.</h1>
          <p className="section-copy">
            Search the questions local service businesses ask about pricing, ownership, launch, and branded materials.
          </p>
        </div>
      </section>

      <section className="section section-obsidian faq-page">
        <div className="container faq-page-shell">
          <div className="faq-toolbar">
            <label className="faq-search">
              <span>Search FAQs</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pricing, proofs, reviews..."
              />
            </label>
            <div className="faq-filters" role="tablist" aria-label="FAQ categories">
              <button
                type="button"
                className={`faq-filter ${category === 'all' ? 'is-active' : ''}`}
                aria-pressed={category === 'all'}
                onClick={() => setCategory('all')}
              >
                All
              </button>
              {FAQ_CATEGORIES.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className={`faq-filter ${category === entry.id ? 'is-active' : ''}`}
                  aria-pressed={category === entry.id}
                  onClick={() => setCategory(entry.id)}
                >
                  {entry.title}
                </button>
              ))}
            </div>
            <nav className="faq-jump" aria-label="Jump to a category">
              {FAQ_CATEGORIES.map((entry) => (
                <a key={entry.id} href={`#${entry.id}`}>
                  {entry.title}
                </a>
              ))}
            </nav>
          </div>

          {visible.length === 0 ? (
            <div className="faq-empty" role="status">
              <h2>No matching questions</h2>
              <p>Try a shorter search, or clear the category filter to see every answer.</p>
              <button
                type="button"
                className="btn btn-outline-gold"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
              >
                Clear search
              </button>
            </div>
          ) : (
            FAQ_CATEGORIES.map((entry) => {
              const items = visible.filter((item) => item.categoryId === entry.id);
              if (items.length === 0) return null;
              return (
                <section className="faq-category" id={entry.id} key={entry.id}>
                  <h2>{entry.title}</h2>
                  <div className="faq-accordion">
                    {items.map((item) => {
                      const expanded = openId === item.id;
                      return (
                        <article className={`faq-row ${expanded ? 'is-open' : ''}`} id={item.id} key={item.id}>
                          <div className="faq-row-head">
                            <h3>
                              <button
                                type="button"
                                aria-expanded={expanded}
                                aria-controls={`faq-page-panel-${item.id}`}
                                id={`faq-page-button-${item.id}`}
                                onClick={() => setOpenId(expanded ? '' : item.id)}
                              >
                                <span>{item.question}</span>
                                <span className="faq-toggle" aria-hidden="true">
                                  {expanded ? '−' : '+'}
                                </span>
                              </button>
                            </h3>
                            <button
                              type="button"
                              className="faq-copy"
                              onClick={() => copyLink(item.id)}
                            >
                              {copiedId === item.id ? 'Copied' : 'Copy link'}
                            </button>
                          </div>
                          <div
                            className="faq-panel"
                            id={`faq-page-panel-${item.id}`}
                            role="region"
                            aria-labelledby={`faq-page-button-${item.id}`}
                            aria-hidden={!expanded}
                          >
                            <FaqAnswer blocks={item.answer} />
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </section>

      <section className="section section-charcoal">
        <div className="container faq-end-cta">
          <div>
            <h2 className="section-title light-title">Ready to talk through the right next step?</h2>
            <p className="section-copy">Book a call for a marketing system, or shop branded materials directly.</p>
          </div>
          <div className="hero-ctas">
            <Link className="btn btn-gold" to="/book">
              Book a Call
            </Link>
            <Link className="btn btn-outline-gold" to="/shop">
              Shop Brand Assets
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

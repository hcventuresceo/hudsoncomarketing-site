import { scrollToId } from '../lib/kit';

interface GoldCTAProps {
  onBookCall: () => void;
}

export function GoldCTA({ onBookCall }: GoldCTAProps) {
  return (
    <section className="gold-banner">
      <div className="container gold-banner-inner">
        <div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>Ready to grow your business?</h2>
          <p>Build a kit, review the quote, and book a call when you are ready.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-dark" type="button" onClick={() => scrollToId('builder')}>
            Build My Kit
          </button>
          <button className="btn btn-dark" type="button" onClick={onBookCall}>
            Book a Call
          </button>
        </div>
      </div>
    </section>
  );
}

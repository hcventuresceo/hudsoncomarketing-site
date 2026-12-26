import { CONTACT } from '../data/catalog';

export function GoldCTA() {
  return (
    <section className="gold-banner">
      <div className="container gold-banner-inner">
        <div>
          <h2>Ready to grow your business?</h2>
          <p>Let&apos;s build your system. Get more calls, more reviews, and more jobs.</p>
        </div>
        <a
          className="btn btn-dark"
          href={CONTACT.calendly}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a Call Now
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

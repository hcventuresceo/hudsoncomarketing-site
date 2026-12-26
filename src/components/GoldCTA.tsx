import { Link } from '../lib/router';

export function GoldCTA() {
  return (
    <section className="gold-banner">
      <div className="container gold-banner-inner">
        <div>
          <h2>Ready to grow your business?</h2>
          <p>Let&apos;s build your system. Get more calls, more reviews, and more jobs.</p>
        </div>
        <Link className="btn btn-dark" to="/book">
          Book a Call Now
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

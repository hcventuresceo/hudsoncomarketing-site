import { Hero } from '../components/Hero';
import { TwoPath } from '../components/TwoPath';
import { Pricing } from '../components/Pricing';
import { Products } from '../components/Products';
import { HowItWorks } from '../components/HowItWorks';
import { Industries } from '../components/Industries';
import { TrustBar } from '../components/TrustBar';
import { Faq } from '../components/Faq';
import { HOME_FAQ_IDS } from '../data/faq';
import { GoldCTA } from '../components/GoldCTA';
import { SEO } from '../components/SEO';
import { Link } from '../lib/router';

export function HomePage() {
  return (
    <>
      <SEO />
      <Hero />
      <TwoPath />
      <Pricing compact />
      <Products featuredOnly />
      <section className="section section-ink">
        <div className="container teaser-panel">
          <p className="kicker">Brand Builder</p>
          <h2 className="section-title">Preview the kit before anything is printed.</h2>
          <p className="section-copy">
            Enter the business name, trade, colors, and logo, then review standalone proof cards for the stand, card, yard sign, and vehicle door.
          </p>
          <Link className="btn btn-gold" to="/brand-builder">
            Launch Brand Builder
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>
      <HowItWorks variant="marketing" />
      <Industries />
      <TrustBar />
      <Faq ids={HOME_FAQ_IDS} />
      <GoldCTA />
    </>
  );
}

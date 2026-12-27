import { Check } from 'lucide-react';
import { PACKAGES } from '../data/catalog';
import { HowItWorks } from '../components/HowItWorks';
import { Industries } from '../components/Industries';
import { Pricing } from '../components/Pricing';
import { SEO } from '../components/SEO';
import { GoldCTA } from '../components/GoldCTA';
import { Faq } from '../components/Faq';
import { MARKETING_FAQ_IDS } from '../data/faq';
import { Link, useRouter } from '../lib/router';
import { useEffect } from 'react';

export function MarketingPage() {
  const { hash } = useRouter();

  useEffect(() => {
    const id = hash.replace(/^#/, '');
    if (!id) return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <SEO
        title="Marketing Systems | Hudson & Co. Growth Systems"
        description="Done-for-you marketing systems for local service businesses, including websites, Google Business Profile management, reviews, and monthly reporting."
        path="/marketing"
      />
      <section className="section section-ink page-hero">
        <div className="container">
          <p className="kicker">Marketing Systems</p>
          <h1 className="section-title">Done-for-you systems that keep the phone ringing.</h1>
          <p className="section-copy">
            Websites, Google Business Profile management, review systems, local SEO, ads, and monthly reporting for local service businesses.
          </p>
        </div>
      </section>
      <Pricing />
      <section className="section section-obsidian">
        <div className="container">
          <h2 className="section-title center-title light-title">
            What each <span className="gold-text">Growth Level</span> includes
          </h2>
          <p className="section-copy center-copy">
            Compare the work in each package, then book the call that matches the jobs you want.
          </p>
          <div className="deliverable-grid">
            {PACKAGES.map((item) => (
              <article className={`deliverable-card ${item.popular ? 'is-popular' : ''}`} key={item.id}>
                {item.popular && <span className="deliverable-flag">Most Popular</span>}
                <p className="kicker">{item.shortName}</p>
                <h3>{item.name}</h3>
                <p className="deliverable-blurb">{item.blurb}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link className="btn btn-gold btn-block" to={`/book?plan=${item.id}`}>
                  Book a Call
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <HowItWorks variant="marketing" />
      <Industries />
      <Faq ids={MARKETING_FAQ_IDS} />
      <GoldCTA />
    </>
  );
}

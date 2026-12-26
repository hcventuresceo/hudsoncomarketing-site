import { PACKAGES } from '../data/catalog';
import { HowItWorks } from '../components/HowItWorks';
import { Industries } from '../components/Industries';
import { Pricing } from '../components/Pricing';
import { SEO } from '../components/SEO';
import { GoldCTA } from '../components/GoldCTA';

const FAQ = [
  {
    q: 'Do I buy a marketing package in the cart?',
    a: 'No. Growth Level packages start with a call so the system can be scoped to the business first.',
  },
  {
    q: 'Can I cancel a monthly plan?',
    a: 'Yes. Monthly plans have no long-term contract and can be canceled anytime.',
  },
  {
    q: 'What happens on the call?',
    a: 'Ryan reviews the current website, Google profile, reviews, and the jobs you want more of, then recommends a Growth Level.',
  },
] as const;

export function MarketingPage() {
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
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title center-title">What each Growth Level includes</h2>
          <div className="deliverable-grid">
            {PACKAGES.map((item) => (
              <article className="deliverable-card" key={item.id}>
                <h3>{item.name}</h3>
                <p>{item.blurb}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <HowItWorks />
      <Industries />
      <section className="section section-white">
        <div className="container faq-list">
          <h2 className="section-title center-title">Questions contractors ask first</h2>
          {FAQ.map((item) => (
            <article className="faq-item" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
      <GoldCTA />
    </>
  );
}

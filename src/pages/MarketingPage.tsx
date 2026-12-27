import { HowItWorks } from '../components/HowItWorks';
import { Industries } from '../components/Industries';
import { Pricing } from '../components/Pricing';
import { SEO } from '../components/SEO';
import { GoldCTA } from '../components/GoldCTA';
import { Faq } from '../components/Faq';
import { MARKETING_FAQ_IDS } from '../data/faq';
import { useRouter } from '../lib/router';
import { useEffect } from 'react';

const FLOW = [
  { step: '01', title: 'Finds the business' },
  { step: '02', title: 'Calls or requests a quote' },
  { step: '03', title: 'Books' },
  { step: '04', title: 'Leaves a review' },
] as const;

const REPORT_ROWS = [
  { label: 'Website traffic and conversions', value: '00' },
  { label: 'Phone calls and website inquiries', value: '00' },
  { label: 'Google Business Profile interactions', value: '00' },
  { label: 'Review volume and ratings', value: '00' },
  { label: 'Advertising spend and performance', value: '00' },
  { label: 'Cost per lead', value: '00' },
  { label: 'Customer acquisition and booked-job data', value: '00' },
] as const;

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
          <h1 className="section-title">Done-for-you systems that keep the phone ringing.</h1>
          <p className="section-copy">
            Websites, Google Business Profile management, review systems, local SEO, ads, and monthly reporting for local service businesses.
          </p>
        </div>
      </section>
      <Pricing />
      <section className="section section-obsidian" id="customer-flow">
        <div className="container">
          <h2 className="section-title">How a local customer moves through the system</h2>
          <ol className="customer-flow">
            {FLOW.map((item, index) => (
              <li key={item.step}>
                <span className="process-num">{item.step}</span>
                <h3>{item.title}</h3>
                {index < FLOW.length - 1 && (
                  <svg className="flow-arrow" viewBox="0 0 48 16" aria-hidden="true">
                    <path d="M0 8h40" />
                    <path d="M34 2l8 6-8 6" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section-charcoal" id="sample-report">
        <div className="container">
          <h2 className="section-title">Sample monthly report</h2>
          <p className="section-copy">Example only. The figures below are illustrative, not client results.</p>
          <figure className="report-mock">
            <figcaption>
              <strong>Example monthly report</strong>
              <span>Illustrative values</span>
            </figcaption>
            <dl>
              {REPORT_ROWS.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>
      <HowItWorks variant="marketing" />
      <Industries />
      <Faq ids={MARKETING_FAQ_IDS} />
      <GoldCTA />
    </>
  );
}

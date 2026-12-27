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
  {
    step: '01',
    title: 'Finds the business',
    line: 'A potential customer discovers your business.',
    kind: 'find',
  },
  {
    step: '02',
    title: 'Calls or requests a quote',
    line: 'They request an estimate.',
    kind: 'quote',
  },
  {
    step: '03',
    title: 'Books',
    line: 'They book a service.',
    kind: 'book',
  },
  {
    step: '04',
    title: 'Leaves a review',
    line: 'They recommend you to someone else.',
    kind: 'review',
  },
] as const;

const REPORT_TILES = [
  { label: 'Website traffic and conversions', value: '1,240' },
  { label: 'Phone calls and website inquiries', value: '46' },
  { label: 'Google Business Profile interactions', value: '318' },
  { label: 'Review volume and ratings', value: '4.8' },
] as const;

const REPORT_ROWS = [
  { label: 'Advertising spend and performance', value: '$1,800' },
  { label: 'Cost per lead', value: '$42' },
  { label: 'Customer acquisition and booked-job data', value: '11' },
] as const;

const CHART = [42, 55, 48, 63, 71, 68, 80] as const;

function FlowArt({ kind }: { kind: (typeof FLOW)[number]['kind'] }) {
  if (kind === 'find') {
    return (
      <svg className="flow-art" viewBox="0 0 160 96" aria-hidden="true">
        <rect x="8" y="10" width="144" height="76" rx="8" />
        <circle cx="30" cy="32" r="10" />
        <rect className="flow-art-line" x="48" y="24" width="78" height="8" rx="4" />
        <rect className="flow-art-line" x="48" y="38" width="52" height="6" rx="3" />
        <path className="flow-art-gold-stroke" d="M22 62l6 6 12-14" />
        <rect className="flow-art-gold" x="48" y="56" width="64" height="14" rx="4" />
      </svg>
    );
  }
  if (kind === 'quote') {
    return (
      <svg className="flow-art" viewBox="0 0 160 96" aria-hidden="true">
        <rect x="16" y="12" width="62" height="72" rx="12" />
        <rect className="flow-art-line" x="28" y="26" width="38" height="6" rx="3" />
        <rect className="flow-art-line" x="28" y="40" width="38" height="6" rx="3" />
        <rect className="flow-art-gold" x="28" y="58" width="24" height="12" rx="3" />
        <path className="flow-art-gold-stroke" d="M98 28c12 4 18 14 18 26" />
        <path className="flow-art-gold-stroke" d="M108 22c16 6 24 18 24 34" />
        <rect className="flow-art-gold" x="108" y="58" width="34" height="20" rx="8" />
      </svg>
    );
  }
  if (kind === 'book') {
    return (
      <svg className="flow-art" viewBox="0 0 160 96" aria-hidden="true">
        <rect x="28" y="16" width="104" height="66" rx="8" />
        <rect className="flow-art-gold" x="28" y="16" width="104" height="16" rx="8" />
        <rect className="flow-art-line" x="42" y="44" width="18" height="14" rx="3" />
        <rect className="flow-art-line" x="70" y="44" width="18" height="14" rx="3" />
        <rect className="flow-art-gold" x="98" y="44" width="18" height="14" rx="3" />
        <rect className="flow-art-line" x="42" y="64" width="18" height="8" rx="2" />
        <rect className="flow-art-line" x="70" y="64" width="18" height="8" rx="2" />
      </svg>
    );
  }
  return (
    <svg className="flow-art" viewBox="0 0 160 96" aria-hidden="true">
      <rect x="22" y="16" width="116" height="64" rx="8" />
      <path className="flow-art-gold" d="M40 34l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" />
      <path className="flow-art-gold" d="M62 34l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" />
      <path className="flow-art-gold" d="M84 34l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" />
      <path className="flow-art-gold" d="M106 34l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" />
      <rect className="flow-art-line" x="40" y="60" width="80" height="8" rx="4" />
    </svg>
  );
}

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
    <div className="marketing-page">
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
      <section className="section section-obsidian" id="customer-flow">
        <div className="container">
          <h2 className="section-title">How a local customer moves through the system</h2>
          <ol className="customer-flow">
            {FLOW.map((item, index) => (
              <li key={item.step}>
                <div className="flow-card">
                  <span className="process-num">{item.step}</span>
                  <FlowArt kind={item.kind} />
                  <h3>{item.title}</h3>
                  <p>{item.line}</p>
                </div>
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
      <Pricing />
      <section className="section section-charcoal" id="sample-report">
        <div className="container">
          <h2 className="section-title">Sample monthly report</h2>
          <p className="section-copy">Example only. The figures below are illustrative, not client results.</p>
          <figure className="report-mock">
            <figcaption>
              <strong>Example</strong>
            </figcaption>
            <div className="report-tiles">
              {REPORT_TILES.map((tile) => (
                <div className="report-tile" key={tile.label}>
                  <span>{tile.label}</span>
                  <strong>{tile.value}</strong>
                </div>
              ))}
            </div>
            <svg className="report-chart" viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden="true">
              {CHART.map((value, index) => {
                const height = value * 0.9;
                return (
                  <rect
                    key={index}
                    x={12 + index * 44}
                    y={86 - height}
                    width="32"
                    height={height}
                    rx="4"
                  />
                );
              })}
            </svg>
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
    </div>
  );
}

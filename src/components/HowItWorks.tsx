import { HOW_IT_WORKS, MARKETING_STEPS } from '../data/catalog';

export function HowItWorks({ variant = 'brand' }: { variant?: 'brand' | 'marketing' }) {
  const steps = variant === 'marketing' ? MARKETING_STEPS : HOW_IT_WORKS;
  const intro =
    variant === 'marketing'
      ? 'A managed marketing system, built and run after the strategy call.'
      : 'From logo and details to approved proofs and delivery.';

  return (
    <section className="section section-charcoal" id="how-it-works">
      <div className="container process-layout">
        <div className="process-intro">
          <h2 className="section-title">How It Works</h2>
          <p className="section-copy">{intro}</p>
        </div>
        <ol className={`process-flow ${variant === 'marketing' ? 'process-flow-five' : ''}`}>
          {steps.map((item) => (
            <li className="process-step" key={item.step}>
              <span className="process-num">{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { HOW_IT_WORKS, MARKETING_STEPS } from '../data/catalog';
import { Reveal } from './Reveal';

export function HowItWorks({ variant = 'brand' }: { variant?: 'brand' | 'marketing' }) {
  const steps = variant === 'marketing' ? MARKETING_STEPS : HOW_IT_WORKS;
  const intro =
    variant === 'marketing'
      ? 'A managed marketing system, built and run after the strategy call.'
      : 'From logo and details to approved proofs and delivery.';

  return (
    <section className="section section-charcoal" id="how-it-works">
      <div className="container">
        <h2 className="section-title center-title light-title">
          How It <span className="gold-text">Works</span>
        </h2>
        <p className="section-copy center-copy">{intro}</p>
        <div className={`steps-elite ${variant === 'marketing' ? 'steps-elite-five' : ''}`}>
          {steps.map((item, index) => (
            <Reveal key={item.step} delay={index * 40}>
              <article className="step-elite">
                <span className="step-elite-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { HOW_IT_WORKS } from '../data/catalog';

export function HowItWorks() {
  return (
    <section className="section section-light" id="how-it-works">
      <div className="container">
        <p className="kicker">Process</p>
        <h2 className="section-title" style={{ margin: '10px 0 12px' }}>
          How It Works
        </h2>
        <p className="section-copy" style={{ marginBottom: 28 }}>
          Six clear steps from first details to delivered materials.
        </p>
        <div className="steps-grid">
          {HOW_IT_WORKS.map((item) => (
            <article className="step-card" key={item.step}>
              <div className="step-num">{item.step}</div>
              <h3 style={{ margin: '8px 0' }}>{item.title}</h3>
              <p className="section-copy">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

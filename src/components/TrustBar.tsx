import { TRUST_POINTS } from '../data/catalog';

export function TrustBar() {
  return (
    <section className="section section-elev" aria-label="Why businesses work with us">
      <div className="container">
        <div className="trust-strip" style={{ marginTop: 0 }}>
          {TRUST_POINTS.map((item) => (
            <div className="trust-chip" key={item.title}>
              <div>
                <strong style={{ display: 'block', color: 'white' }}>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

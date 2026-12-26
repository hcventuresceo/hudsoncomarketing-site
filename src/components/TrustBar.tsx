import { TRUST_POINTS } from '../data/catalog';
import { Reveal } from './Reveal';

export function TrustBar() {
  return (
    <section className="section section-elev" aria-label="Why businesses work with us">
      <div className="container">
        <Reveal>
          <div className="trust-strip trust-strip-flush">
            {TRUST_POINTS.map((item) => (
              <div className="trust-chip" key={item.title}>
                <div>
                  <strong className="trust-title">{item.title}</strong>
                  <span>{item.body}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

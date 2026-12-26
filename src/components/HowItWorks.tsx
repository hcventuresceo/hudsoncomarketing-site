import { Eye, Pencil, ShoppingCart, Truck, Upload, Wand2 } from 'lucide-react';
import { HOW_IT_WORKS } from '../data/catalog';
import { Reveal } from './Reveal';

const ICONS = [Upload, Wand2, ShoppingCart, Pencil, Eye, Truck];

export function HowItWorks() {
  return (
    <section className="section section-white" id="how-it-works">
      <div className="container">
        <h2 className="section-title center-title">
          How It <span className="gold-text">Works</span>
        </h2>
        <div className="steps-flow">
          {HOW_IT_WORKS.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <Reveal key={item.step} delay={index * 45}>
                <article className="step-flow-item">
                  <div className="step-badge">
                    <Icon size={22} />
                  </div>
                  <h3>
                    {index + 1}. {item.title}
                  </h3>
                  <p>{item.body}</p>
                  {index < HOW_IT_WORKS.length - 1 && <span className="step-arrow" aria-hidden="true" />}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import {
  Droplets,
  Fan,
  HardHat,
  Home,
  Paintbrush,
  Scissors,
  Sparkles,
  Trees,
  Utensils,
  Zap,
} from 'lucide-react';
import { useKit } from '../context/KitContext';
import type { Industry } from '../data/catalog';
import { useRouter } from '../lib/router';
import { Reveal } from './Reveal';

const INDUSTRY_ICONS: { name: Industry; icon: typeof HardHat }[] = [
  { name: 'Contractors', icon: HardHat },
  { name: 'Roofers', icon: Home },
  { name: 'Landscapers', icon: Trees },
  { name: 'Electricians', icon: Zap },
  { name: 'Plumbers', icon: Droplets },
  { name: 'HVAC', icon: Fan },
  { name: 'Painters', icon: Paintbrush },
  { name: 'Cleaning', icon: Sparkles },
  { name: 'Barbers', icon: Scissors },
  { name: 'Restaurants', icon: Utensils },
];

export function Industries() {
  const { setIndustry } = useKit();
  const { navigate } = useRouter();

  return (
    <section className="section section-white industries-section" id="industries">
      <div className="container">
        <h2 className="section-title center-title">
          Built for <span className="gold-text">your industry.</span>
        </h2>
        <Reveal>
          <div className="industry-row">
            {INDUSTRY_ICONS.map(({ name, icon: Icon }) => (
              <button
                key={name}
                className="industry-chip"
                type="button"
                onClick={() => {
                  setIndustry(name);
                  navigate('/brand-builder');
                }}
              >
                <Icon size={22} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

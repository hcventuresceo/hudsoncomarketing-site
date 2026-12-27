import { Hero } from '../components/Hero';
import { TwoPath } from '../components/TwoPath';
import { Pricing } from '../components/Pricing';
import { Products } from '../components/Products';
import { Industries } from '../components/Industries';
import { GoldCTA } from '../components/GoldCTA';
import { SEO } from '../components/SEO';

export function HomePage() {
  return (
    <div className="home-page">
      <SEO />
      <Hero />
      <TwoPath />
      <Pricing compact />
      <Products featuredOnly />
      <Industries compact />
      <GoldCTA faqLink />
    </div>
  );
}

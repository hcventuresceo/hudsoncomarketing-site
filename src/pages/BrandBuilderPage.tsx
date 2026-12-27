import { BrandBuilder } from '../components/BrandBuilder';
import { HowItWorks } from '../components/HowItWorks';
import { Faq } from '../components/Faq';
import { GoldCTA } from '../components/GoldCTA';
import { BRAND_FAQ_IDS } from '../data/faq';
import { SEO } from '../components/SEO';

export function BrandBuilderPage() {
  return (
    <>
      <SEO
        title="Brand Builder | Hudson & Co. Growth Systems"
        description="Preview branded review stands, business cards, yard signs, and vehicle door marks before requesting a proof or checking out."
        path="/brand-builder"
      />
      <BrandBuilder />
      <HowItWorks variant="brand" />
      <Faq ids={BRAND_FAQ_IDS} title="Brand asset questions" />
      <GoldCTA />
    </>
  );
}

import { Products } from '../components/Products';
import { HowItWorks } from '../components/HowItWorks';
import { SEO } from '../components/SEO';
import { Faq } from '../components/Faq';
import { GoldCTA } from '../components/GoldCTA';
import { BRAND_FAQ_IDS } from '../data/faq';
import { Link } from '../lib/router';

export function ShopPage() {
  return (
    <>
      <SEO
        title="Brand Assets | Hudson & Co. Growth Systems"
        description="Shop print-ready business cards, review products, yard signs, truck decals, proposal folders, and welcome kits."
        path="/shop"
      />
      <section className="section section-ink page-hero">
        <div className="container">
          <p className="kicker">Brand Assets</p>
          <h1 className="section-title">Physical materials, ready for the truck and the job site.</h1>
          <p className="section-copy">
            Add pieces to the Kit Cart, then preview them in the Brand Builder before checkout.
          </p>
          <Link className="btn btn-outline-gold" to="/brand-builder">
            Launch Brand Builder
          </Link>
        </div>
      </section>
      <Products showFilters />
      <HowItWorks variant="brand" />
      <Faq ids={BRAND_FAQ_IDS} title="Brand asset questions" />
      <GoldCTA />
    </>
  );
}

import { useState } from 'react';
import { KitProvider, useKit } from './context/KitContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TwoPath } from './components/TwoPath';
import { Pricing } from './components/Pricing';
import { Products } from './components/Products';
import { BrandBuilder } from './components/BrandBuilder';
import { HowItWorks } from './components/HowItWorks';
import { Industries } from './components/Industries';
import { TrustBar } from './components/TrustBar';
import { GoldCTA } from './components/GoldCTA';
import { Footer } from './components/Footer';
import { QuoteDrawer } from './components/QuoteDrawer';
import { BookingPage } from './components/BookingPage';
import { SEO } from './components/SEO';
import { StructuredData } from './components/StructuredData';
import { kitTotals, formatMoney } from './lib/kit';

function HomePage({ onBookCall }: { onBookCall: () => void }) {
  const { kit, setQuoteOpen } = useKit();
  const totals = kitTotals(kit);

  return (
    <div className="site-shell">
      <SEO />
      <StructuredData />
      <Header onBookCall={onBookCall} />
      <main>
        <Hero />
        <TwoPath />
        <Pricing />
        <Products />
        <BrandBuilder />
        <HowItWorks />
        <Industries />
        <TrustBar />
        <GoldCTA />
      </main>
      <Footer onBookCall={onBookCall} />
      <div className="mobile-quote-bar">
        <button className="btn btn-gold btn-block" type="button" onClick={() => setQuoteOpen(true)}>
          <span className="tabular-nums">
            View Kit Quote · {formatMoney(totals.oneTime)}
            {totals.monthly > 0 ? ` + ${formatMoney(totals.monthly)}/mo` : ''}
          </span>
        </button>
      </div>
      <QuoteDrawer />
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<'home' | 'booking'>('home');

  return (
    <KitProvider>
      {view === 'booking' ? (
        <>
          <SEO
            title="Book a Growth Systems Call | Hudson & Co."
            description="Schedule a call with Hudson & Co. to talk through growth systems, branding, and a kit quote for your local business."
            path="/booking"
          />
          <BookingPage onBack={() => setView('home')} />
        </>
      ) : (
        <HomePage onBookCall={() => setView('booking')} />
      )}
    </KitProvider>
  );
}

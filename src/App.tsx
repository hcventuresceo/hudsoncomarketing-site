import { KitProvider, useKit } from './context/KitContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuoteDrawer } from './components/QuoteDrawer';
import { StructuredData } from './components/StructuredData';
import { cartItemCount, cartSubtotal, formatMoney } from './lib/kit';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { MarketingPage } from './pages/MarketingPage';
import { ShopPage } from './pages/ShopPage';
import { BrandBuilderPage } from './pages/BrandBuilderPage';
import { BookPage } from './pages/BookPage';
import { FaqPage } from './pages/FaqPage';
import { CheckoutSuccessPage } from './pages/CheckoutSuccessPage';
import { CheckoutCancelPage } from './pages/CheckoutCancelPage';

function CurrentPage() {
  const { path } = useRouter();
  switch (path) {
    case '/':
      return <HomePage />;
    case '/marketing':
      return <MarketingPage />;
    case '/shop':
      return <ShopPage />;
    case '/brand-builder':
      return <BrandBuilderPage />;
    case '/book':
      return <BookPage />;
    case '/faq':
      return <FaqPage />;
    case '/checkout/success':
      return <CheckoutSuccessPage />;
    case '/checkout/cancel':
      return <CheckoutCancelPage />;
    default:
      return <HomePage />;
  }
}

function AppShell() {
  const { kit, setQuoteOpen } = useKit();
  const count = cartItemCount(kit);

  return (
    <div className={`site-shell ${count > 0 ? 'has-cart' : ''}`}>
      <StructuredData />
      <Header />
      <main>
        <CurrentPage />
      </main>
      <Footer />
      {count > 0 && (
        <div className="mobile-quote-bar">
          <button className="btn btn-gold btn-block" type="button" onClick={() => setQuoteOpen(true)}>
            <span className="tabular-nums">
              View Kit Cart · {count} · {formatMoney(cartSubtotal(kit))}
            </span>
          </button>
        </div>
      )}
      <QuoteDrawer />
    </div>
  );
}

export default function App() {
  return (
    <KitProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </KitProvider>
  );
}

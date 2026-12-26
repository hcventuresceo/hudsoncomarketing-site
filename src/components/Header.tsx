import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useKit } from '../context/KitContext';
import { kitTotals, scrollToId } from '../lib/kit';

const NAV = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'products', label: 'Products' },
  { id: 'industries', label: 'Industries' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'brand-builder', label: 'Brand Builder' },
] as const;

interface HeaderProps {
  onBookCall: () => void;
}

export function Header({ onBookCall }: HeaderProps) {
  const { kit, setQuoteOpen } = useKit();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const totals = kitTotals(kit);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          className="brand"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
          }}
        >
          <img src="/logo.png" alt="Hudson & Co. crest" width={42} height={42} />
          <span className="brand-copy">
            <strong>HUDSON &amp; CO.</strong>
            <span>Growth Systems</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((item) => (
            <button key={item.id} className="nav-link" type="button" onClick={() => go(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn kit-count"
            type="button"
            aria-label="Open kit quote"
            onClick={() => setQuoteOpen(true)}
          >
            <ShoppingBag size={18} />
            {totals.itemCount > 0 && <span className="kit-badge">{totals.itemCount}</span>}
          </button>
          <button className="btn btn-ghost" type="button" onClick={() => go('brand-builder')}>
            Build My Kit
          </button>
          <button className="btn btn-gold" type="button" onClick={onBookCall}>
            Book a Call
          </button>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`container mobile-nav ${open ? 'open' : ''}`}>
        {NAV.map((item) => (
          <button key={item.id} className="nav-link" type="button" onClick={() => go(item.id)}>
            {item.label}
          </button>
        ))}
        <button className="btn btn-ghost" type="button" onClick={() => go('brand-builder')}>
          Build My Kit
        </button>
        <button
          className="btn btn-gold"
          type="button"
          onClick={() => {
            setOpen(false);
            onBookCall();
          }}
        >
          Book a Call
        </button>
      </div>
    </header>
  );
}

import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useKit } from '../context/KitContext';
import { cartItemCount } from '../lib/kit';
import { Link, useRouter } from '../lib/router';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/marketing', label: 'Marketing Systems' },
  { to: '/shop', label: 'Brand Assets' },
  { to: '/brand-builder', label: 'Brand Builder' },
  { to: '/book', label: 'Book a Call' },
] as const;

export function Header() {
  const { kit, setQuoteOpen } = useKit();
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const count = cartItemCount(kit);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/">
          <img src="/logo.png" alt="Hudson & Co. crest" width={42} height={42} />
          <span className="brand-copy">
            <strong>HUDSON &amp; CO.</strong>
            <span>Growth Systems</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.to}
              className={`nav-link ${path === item.to ? 'is-active' : ''}`}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn kit-count"
            type="button"
            aria-label="Open kit cart"
            onClick={() => setQuoteOpen(true)}
          >
            <ShoppingBag size={18} />
            {count > 0 && <span className="kit-badge">{count}</span>}
          </button>
          <Link className="btn btn-ghost" to="/brand-builder">
            Build My Kit
          </Link>
          <Link className="btn btn-gold" to="/book">
            Book a Call
          </Link>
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
          <Link
            key={item.to}
            className={`nav-link ${path === item.to ? 'is-active' : ''}`}
            to={item.to}
          >
            {item.label}
          </Link>
        ))}
        <Link className="btn btn-ghost" to="/brand-builder">
          Build My Kit
        </Link>
        <Link className="btn btn-gold" to="/book">
          Book a Call
        </Link>
      </div>
    </header>
  );
}

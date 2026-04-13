import { useEffect } from 'react';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import type { Locale, NavItem } from '../types';

type NavbarProps = {
  brand: string;
  items: NavItem[];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  orderLabel: string;
  isOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

export function Navbar({
  brand,
  items,
  locale,
  onLocaleChange,
  orderLabel,
  isOpen,
  onToggleMenu,
  onCloseMenu,
}: NavbarProps) {
  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 960) {
        onCloseMenu();
      }
    };

    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, [onCloseMenu]);

  return (
    <header className="site-header">
      <div className="shell navbar">
        <a href="#top" className="brand-mark" onClick={onCloseMenu}>
          <span className="brand-mark-title">{brand}</span>
          <span className="brand-mark-kicker">Eindhoven</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {items.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label[locale]}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <LanguageSwitcher locale={locale} onChange={onLocaleChange} />
          <Button href="#order" variant="primary" className="desktop-order-button">
            {orderLabel}
          </Button>
          <button
            type="button"
            className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
            onClick={onToggleMenu}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-panel ${isOpen ? 'is-open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile primary">
          {items.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={onCloseMenu}>
              {item.label[locale]}
            </a>
          ))}
          <Button href="#order" variant="primary" onClick={onCloseMenu}>
            {orderLabel}
          </Button>
        </nav>
      </div>
    </header>
  );
}

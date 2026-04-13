import type { Locale, NavItem } from '../types';

type FooterProps = {
  locale: Locale;
  navItems: NavItem[];
  title: string;
  tagline: string;
  address: string;
  phone: string;
  website: string;
  quickLinksLabel: string;
  contactLabel: string;
  rightsLabel: string;
};

export function Footer({
  locale,
  navItems,
  title,
  tagline,
  address,
  phone,
  website,
  quickLinksLabel,
  contactLabel,
  rightsLabel,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-brand">{title}</p>
          <p className="footer-copy">{tagline}</p>
        </div>

        <div>
          <p className="footer-heading">{quickLinksLabel}</p>
          <div className="footer-links">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label[locale]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="footer-heading">{contactLabel}</p>
          <div className="footer-links">
            <span>{address}</span>
            <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
            <a href={website} target="_blank" rel="noreferrer">
              {website}
            </a>
          </div>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>
          &copy; {year} {title}
        </span>
        <span>{rightsLabel}</span>
      </div>
    </footer>
  );
}

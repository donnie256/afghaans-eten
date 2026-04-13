import { useEffect, useMemo, useState } from 'react';
import { business, schemaDayNames } from './data/business';
import { navItems, orderLinks } from './data/config';
import { featuredDishes } from './data/menu';
import { curatedReviews } from './data/reviews';
import { translations } from './data/translations';
import { Button } from './components/Button';
import { DishCard } from './components/DishCard';
import { Footer } from './components/Footer';
import { HoursTable } from './components/HoursTable';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import type { Locale } from './types';

const localeStorageKey = 'afghaans-eten-locale';

function App() {
  const [locale, setLocale] = useState<Locale>('nl');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(localeStorageKey);

    if (storedLocale === 'nl' || storedLocale === 'en') {
      setLocale(storedLocale);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(localeStorageKey, locale);
    document.documentElement.lang = locale;
    document.title = translations[locale].meta.title;
    const description = document.querySelector('meta[name="description"]');

    if (description) {
      description.setAttribute('content', translations[locale].meta.description);
    }
  }, [locale]);

  const content = translations[locale];
  const featuredSelection = featuredDishes.slice(0, 3);
  const topReviews = curatedReviews.slice(0, 3);
  const schema = useMemo(() => {
    const openingHoursSpecification = business.hours.flatMap((row) =>
      row.isClosed
        ? []
        : row.windows.map((window) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: schemaDayNames[row.day],
            opens: window.opens,
            closes: window.closes,
          })),
    );

    return {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: business.name,
      image: business.heroImage,
      servesCuisine: business.cuisine,
      telephone: business.phone,
      url: business.website,
      priceRange: business.priceRange,
      description: content.meta.description,
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.address.street,
        addressLocality: business.address.city,
        postalCode: business.address.postalCode,
        addressCountry: business.address.countryCode,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: business.coordinates.lat,
        longitude: business.coordinates.lng,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: business.rating,
        reviewCount: business.reviewCount,
      },
      sameAs: [business.mapsUrl, business.website, ...orderLinks.map((link) => link.href)],
      openingHoursSpecification,
    };
  }, [content.meta.description]);

  return (
    <div className="site-shell">
      <Navbar
        brand={business.name}
        items={navItems}
        locale={locale}
        onLocaleChange={setLocale}
        orderLabel={content.nav.orderButton}
        isOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((current) => !current)}
        onCloseMenu={() => setIsMenuOpen(false)}
      />

      <main id="top">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy reveal">
              <p className="section-eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-body">{content.hero.body}</p>

              <div className="hero-actions">
                <Button href="#order">{content.hero.primaryCta}</Button>
                <Button href={business.phoneHref} variant="secondary">
                  {content.hero.tertiaryCta}
                </Button>
                <Button href={business.mapsUrl} target="_blank" rel="noreferrer" variant="ghost">
                  {content.hero.secondaryCta}
                </Button>
              </div>

              <div className="hero-stats">
                <article>
                  <strong>{business.rating.toFixed(1)}/5</strong>
                  <span>{content.hero.statRating}</span>
                </article>
                <article>
                  <strong>{business.reviewCount}+</strong>
                  <span>{content.hero.statReviews}</span>
                </article>
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="hero-image-panel">
                <img src={business.heroImage} alt={business.name} />
              </div>
              <div className="hero-card hero-card-bottom">
                <span>{business.address.street}</span>
                <strong>
                  {business.address.postalCode} {business.address.city}
                </strong>
              </div>
            </div>
          </div>
        </section>

        <Section
          id="menu"
          eyebrow={content.featured.eyebrow}
          title={content.featured.title}
        >
          <div className="shell">
            <div className="dish-grid">
              {featuredSelection.map((dish) => (
                <DishCard key={dish.slug} dish={dish} locale={locale} />
              ))}
            </div>
          </div>
        </Section>

        <Section
          id="hours"
          eyebrow={content.practical.eyebrow}
          title={content.practical.title}
        >
          <div className="shell practical-grid">
            <div className="compact-stack">
              <div className="panel compact-panel reveal">
                <HoursTable
                  rows={business.hours}
                  locale={locale}
                  dayLabels={content.misc.dayLabels}
                  todayLabel={content.hours.todayLabel}
                  closedLabel={content.hours.closedLabel}
                />
              </div>

              <div className="panel compact-panel reveal">
                <p className="panel-label">{content.practical.contactLabel}</p>
                <div className="contact-item">
                  <span>{content.location.addressLabel}</span>
                  <strong>{business.address.full}</strong>
                </div>
                <div className="contact-item">
                  <span>{content.location.phoneLabel}</span>
                  <strong>{business.phone}</strong>
                </div>
                <div className="service-badges compact-service-badges">
                  {business.services.map((service) => (
                    <span key={service.id}>{service.label[locale]}</span>
                  ))}
                </div>
                <div className="contact-actions">
                  <Button href={business.phoneHref} variant="secondary">
                    {content.location.callButton}
                  </Button>
                  <Button href={business.mapsUrl} target="_blank" rel="noreferrer">
                    {content.location.directionsButton}
                  </Button>
                </div>
              </div>
            </div>

            <div className="compact-stack">
              <div className="panel compact-panel reveal">
                <p className="panel-label">{content.practical.highlightsLabel}</p>
                <div className="highlight-list compact-highlight-list">
                  {content.about.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>

                <p className="panel-label compact-panel-subtitle">{content.practical.reviewsLabel}</p>
                <div className="mini-review-list">
                  {topReviews.map((item) => (
                    <article key={item.id} className="mini-review">
                      <p className="mini-review-theme">{item.theme[locale]}</p>
                      <p className="mini-review-quote">{item.quote[locale]}</p>
                      <span className="mini-review-source">{item.sourceName}</span>
                    </article>
                  ))}
                </div>
              </div>

              <div id="order" className="compact-order-grid">
                {orderLinks.map((link) => (
                  <article key={link.id} className="order-card compact-order-card reveal">
                    <p className="order-platform">{link.label}</p>
                    <Button href={link.href} target="_blank" rel="noreferrer" fullWidth>
                      {locale === 'nl' ? `Bestel via ${link.label}` : `Order on ${link.label}`}
                    </Button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer
        locale={locale}
        navItems={navItems}
        title={business.name}
        tagline={content.footer.tagline}
        address={business.address.full}
        phone={business.phone}
        website={business.website}
        quickLinksLabel={content.footer.quickLinks}
        contactLabel={content.footer.contact}
        rightsLabel={content.footer.rights}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}

export default App;

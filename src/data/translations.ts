import type { Locale } from '../types';

type TranslationShape = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    orderButton: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
    statRating: string;
    statReviews: string;
    statServices: string;
  };
  quickActions: {
    title: string;
    body: string;
    call: string;
    directions: string;
  };
  practical: {
    eyebrow: string;
    title: string;
    body: string;
    contactLabel: string;
    reviewsLabel: string;
    highlightsLabel: string;
    orderLabel: string;
  };
  featured: {
    eyebrow: string;
    title: string;
    body: string;
    footnote: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    highlights: string[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    body: string;
  };
  hours: {
    eyebrow: string;
    title: string;
    body: string;
    closedLabel: string;
    todayLabel: string;
  };
  location: {
    eyebrow: string;
    title: string;
    body: string;
    addressLabel: string;
    phoneLabel: string;
    neighborhoodLabel: string;
    directionsButton: string;
    callButton: string;
    websiteButton: string;
  };
  order: {
    eyebrow: string;
    title: string;
    body: string;
    primaryButton: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contact: string;
    rights: string;
  };
  misc: {
    dayLabels: Record<string, string>;
    reviewCountSuffix: string;
    serviceLabel: string;
    orderModes: {
      delivery: string;
      pickup: string;
      direct: string;
    };
  };
};

export const translations: Record<Locale, TranslationShape> = {
  nl: {
    meta: {
      title: 'Afghaans Eten | Afghaans afhalen en bezorgen in Eindhoven',
      description:
        'Warm, modern en vertrouwd: ontdek Afghaans Eten in Eindhoven met echte reviews, openingstijden en directe bestelopties.',
    },
    nav: {
      orderButton: 'Bestel nu',
    },
    hero: {
      eyebrow: 'Afghaans restaurant in Eindhoven',
      title: 'Bestel Afghaans eten in Eindhoven zonder omwegen.',
      body: 'Afhalen, bezorgen of direct bellen.',
      primaryCta: 'Ga naar bestellen',
      secondaryCta: 'Plan je route',
      tertiaryCta: 'Bel direct',
      statRating: 'Google-score',
      statReviews: 'reviews',
      statServices: 'serviceopties',
    },
    quickActions: {
      title: 'Snel geregeld',
      body: 'De snelste routes naar bestellen, bellen en navigeren.',
      call: 'Bel nu',
      directions: 'Route',
    },
    practical: {
      eyebrow: 'Alles op één plek',
      title: 'Openingstijden, contact en bestellen in één compact blok.',
      body: 'Kort en scanbaar.',
      contactLabel: 'Contact',
      reviewsLabel: 'Wat gasten zeggen',
      highlightsLabel: 'Waarom mensen terugkomen',
      orderLabel: 'Bestel direct',
    },
    featured: {
      eyebrow: 'Featured dishes',
      title: 'Drie herkenbare favorieten.',
      body: 'Bewerkbare showcase van Afghaanse klassiekers.',
      footnote: 'Pas deze selectie later aan in `src/data/menu.ts` wanneer een volledig menu beschikbaar is.',
    },
    about: {
      eyebrow: 'Over het restaurant',
      title: 'Van functionele bestelpagina naar een digitale entree die meer vertrouwen uitstraalt.',
      body: [
        'De huidige website draait bijna volledig om bestellen. Deze nieuwe opzet geeft Afghaans Eten ook een eigen sfeer, context en lokaal gezicht in Eindhoven.',
        'De brondata wijzen op afhalen, bezorgen, catering en een consistente waardering voor huiselijke smaken, vriendelijke service en sterke prijs-kwaliteit.',
      ],
      highlights: [
        'Authentieke Afghaanse smaken',
        'Afhalen, bezorgen en dine-in',
        'Leenderweg 283A in Eindhoven',
      ],
    },
    reviews: {
      eyebrow: 'Reviews',
      title: 'Wat gasten terug laten komen: vers, smaakvol, vriendelijk en betaalbaar.',
      body:
        'Korte reviewsignalen uit echte Google Maps reacties.',
    },
    hours: {
      eyebrow: 'Openingstijden',
      title: 'Overzichtelijk, herbruikbaar en direct nuttig voordat iemand bestelt of vertrekt.',
      body:
        'Bekijk direct of je vandaag kunt afhalen, laten bezorgen of langskomen.',
      closedLabel: 'Gesloten',
      todayLabel: 'Vandaag',
    },
    location: {
      eyebrow: 'Locatie & contact',
      title: 'Lokaal bereikbaar voor afhalen, bezorgen en een snelle route vanuit de stad.',
      body:
        'Bel, navigeer of open de bestelwebsite zonder extra stappen.',
      addressLabel: 'Adres',
      phoneLabel: 'Telefoon',
      neighborhoodLabel: 'Buurt',
      directionsButton: 'Open in Google Maps',
      callButton: 'Bel het restaurant',
      websiteButton: 'Open website',
    },
    order: {
      eyebrow: 'Bestellen',
      title: 'Kies de route die voor jouw avond het snelst werkt.',
      body:
        'Druk op een platform en ga meteen door naar bestellen.',
      primaryButton: 'Open besteloptie',
    },
    footer: {
      tagline: 'Afghaanse takeaway, bezorging en catering in Eindhoven.',
      quickLinks: 'Snelle links',
      contact: 'Contact',
      rights: 'Alle rechten voorbehouden.',
    },
    misc: {
      dayLabels: {
        monday: 'Maandag',
        tuesday: 'Dinsdag',
        wednesday: 'Woensdag',
        thursday: 'Donderdag',
        friday: 'Vrijdag',
        saturday: 'Zaterdag',
        sunday: 'Zondag',
      },
      reviewCountSuffix: 'Google reviews',
      serviceLabel: 'Beschikbaar',
      orderModes: {
        delivery: 'Bezorging',
        pickup: 'Afhalen',
        direct: 'Direct',
      },
    },
  },
  en: {
    meta: {
      title: 'Afghaans Eten | Afghan takeaway and delivery in Eindhoven',
      description:
        'A warm, modern website for Afghaans Eten in Eindhoven with real reviews, hours, contact details, and direct ordering links.',
    },
    nav: {
      orderButton: 'Order now',
    },
    hero: {
      eyebrow: 'Afghan restaurant in Eindhoven',
      title: 'Order Afghan food in Eindhoven without extra steps.',
      body: 'Pickup, delivery, or a direct phone call.',
      primaryCta: 'Go to order',
      secondaryCta: 'Get directions',
      tertiaryCta: 'Call now',
      statRating: 'Google rating',
      statReviews: 'reviews',
      statServices: 'service options',
    },
    quickActions: {
      title: 'Fast actions',
      body: 'The quickest routes to order, call, and navigate.',
      call: 'Call now',
      directions: 'Directions',
    },
    practical: {
      eyebrow: 'Everything in one place',
      title: 'Hours, contact, and ordering in one compact block.',
      body: 'Short and scannable.',
      contactLabel: 'Contact',
      reviewsLabel: 'What guests say',
      highlightsLabel: 'Why people come back',
      orderLabel: 'Order directly',
    },
    featured: {
      eyebrow: 'Featured dishes',
      title: 'Three recognizable favorites.',
      body: 'Editable showcase of Afghan classics.',
      footnote: 'Update this showcase later in `src/data/menu.ts` when a full menu becomes available.',
    },
    about: {
      eyebrow: 'About the restaurant',
      title: 'From a purely transactional order page to a warmer digital front door.',
      body: [
        'The current website is mostly built around ordering. This redesign gives Afghaans Eten more atmosphere, context, and a stronger local presence in Eindhoven.',
        'The source data points to takeaway, delivery, catering, and repeated praise for homestyle flavor, friendly service, and strong value.',
      ],
      highlights: [
        'Authentic Afghan flavors',
        'Takeaway, delivery, and dine-in',
        'Leenderweg 283A in Eindhoven',
      ],
    },
    reviews: {
      eyebrow: 'Reviews',
      title: 'The themes guests keep repeating: fresh, flavorful, friendly, and worth it.',
      body:
        'Short review signals based on real Google Maps feedback.',
    },
    hours: {
      eyebrow: 'Opening hours',
      title: 'Clear, reusable, and practical before anyone decides to order or head out.',
      body:
        'Check right away whether today works for pickup, delivery, or a visit.',
      closedLabel: 'Closed',
      todayLabel: 'Today',
    },
    location: {
      eyebrow: 'Location and contact',
      title: 'Easy to reach for pickup, delivery coverage, and a quick route across the city.',
      body:
        'Call, navigate, or open the ordering website without extra friction.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      neighborhoodLabel: 'Area',
      directionsButton: 'Open in Google Maps',
      callButton: 'Call the restaurant',
      websiteButton: 'Open website',
    },
    order: {
      eyebrow: 'Order now',
      title: 'Choose the path that fits your evening best.',
      body:
        'Press a platform and go straight into ordering.',
      primaryButton: 'Open option',
    },
    footer: {
      tagline: 'Afghan takeaway, delivery, and catering in Eindhoven.',
      quickLinks: 'Quick links',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
    misc: {
      dayLabels: {
        monday: 'Monday',
        tuesday: 'Tuesday',
        wednesday: 'Wednesday',
        thursday: 'Thursday',
        friday: 'Friday',
        saturday: 'Saturday',
        sunday: 'Sunday',
      },
      reviewCountSuffix: 'Google reviews',
      serviceLabel: 'Available',
      orderModes: {
        delivery: 'Delivery',
        pickup: 'Pickup',
        direct: 'Direct',
      },
    },
  },
};

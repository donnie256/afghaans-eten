export type Locale = 'nl' | 'en';

export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface HoursWindow {
  opens: string;
  closes: string;
}

export interface HoursRow {
  day: DayKey;
  windows: HoursWindow[];
  isClosed: boolean;
}

export interface LocalizedText {
  nl: string;
  en: string;
}

export interface ServiceBadge {
  id: string;
  label: LocalizedText;
}

export interface Dish {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  accent: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  quote: LocalizedText;
  sourceName: string;
  stars: number;
  theme: LocalizedText;
}

export interface OrderLink {
  id: string;
  label: string;
  href: string;
  modes: Array<'delivery' | 'pickup' | 'direct'>;
  note: LocalizedText;
}

export interface Business {
  name: string;
  category: string;
  tagline: LocalizedText;
  address: {
    full: string;
    street: string;
    postalCode: string;
    city: string;
    countryCode: string;
  };
  phone: string;
  phoneHref: string;
  website: string;
  mapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: number;
  reviewCount: number;
  priceRange: string;
  services: ServiceBadge[];
  hours: HoursRow[];
  heroImage: string;
  galleryImages: string[];
  cuisine: string;
  neighborhood?: string;
  legacySite: {
    title: string;
    description: string;
    orderingFocus: boolean;
  };
}

export interface NavItem {
  id: string;
  label: LocalizedText;
}

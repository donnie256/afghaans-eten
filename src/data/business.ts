import mapsData from './raw/afgaaMaps.json';
import oldWebsiteData from './raw/afgaanOldWebsits.json';
import type { Business, DayKey, HoursRow, HoursWindow, ServiceBadge } from '../types';

type RawOpeningHours = {
  day: string;
  hours: string;
};

type RawPlace = {
  title: string;
  categoryName: string;
  address: string;
  street: string;
  postalCode: string;
  city: string;
  countryCode: string;
  website: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
  };
  totalScore: number;
  reviewsCount: number;
  price: string;
  neighborhood?: string | null;
  openingHours: RawOpeningHours[];
  additionalOpeningHours?: Record<string, RawOpeningHours[]>;
  additionalInfo?: Record<string, Array<Record<string, boolean | undefined>>>;
  url: string;
  imageUrl: string;
  imageUrls?: string[];
};

type RawWebsiteEntry = {
  metadata?: {
    title?: string | null;
    description?: string | null;
  };
  text?: string | null;
};

const place = (mapsData as unknown as RawPlace[])[0];
const legacyEntry = (oldWebsiteData as unknown as RawWebsiteEntry[])[0];

const schemaDayMap: Record<string, DayKey> = {
  Monday: 'monday',
  Tuesday: 'tuesday',
  Wednesday: 'wednesday',
  Thursday: 'thursday',
  Friday: 'friday',
  Saturday: 'saturday',
  Sunday: 'sunday',
};

const serviceLabels: Record<string, ServiceBadge> = {
  Delivery: {
    id: 'delivery',
    label: {
      nl: 'Bezorging',
      en: 'Delivery',
    },
  },
  Takeout: {
    id: 'takeout',
    label: {
      nl: 'Afhalen',
      en: 'Takeout',
    },
  },
  'Dine-in': {
    id: 'dine-in',
    label: {
      nl: 'Ter plaatse eten',
      en: 'Dine-in',
    },
  },
  'No-contact delivery': {
    id: 'no-contact-delivery',
    label: {
      nl: 'Contactloos bezorgen',
      en: 'No-contact delivery',
    },
  },
};

function normalizeWhitespace(value: string) {
  return value.replace(/\u202f|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

function convertHourTo24(hour: number, meridiem: 'AM' | 'PM') {
  if (meridiem === 'AM') {
    return hour === 12 ? 0 : hour;
  }

  return hour === 12 ? 12 : hour + 12;
}

function parseClockValue(value: string, fallbackMeridiem?: 'AM' | 'PM') {
  const match = normalizeWhitespace(value).match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/i);

  if (!match) {
    throw new Error(`Unsupported time value: ${value}`);
  }

  const hour = Number(match[1]);
  const minutes = match[2] ?? '00';
  const meridiem = (match[3]?.toUpperCase() as 'AM' | 'PM' | undefined) ?? fallbackMeridiem;

  if (!meridiem) {
    throw new Error(`Missing meridiem for time value: ${value}`);
  }

  const normalizedHour = convertHourTo24(hour, meridiem).toString().padStart(2, '0');
  return `${normalizedHour}:${minutes}`;
}

function parseHoursRange(value: string): HoursWindow {
  const normalized = normalizeWhitespace(value).replace(/–/g, '-');
  const separator = normalized.includes(' to ') ? 'to' : '-';
  const parts = separator === 'to' ? normalized.split(/\s+to\s+/i) : normalized.split(/\s*-\s*/);

  if (parts.length !== 2) {
    throw new Error(`Unsupported hours range: ${value}`);
  }

  const startMeridiem = parts[0].match(/\b(AM|PM)\b/i)?.[1]?.toUpperCase() as 'AM' | 'PM' | undefined;
  const endMeridiem = parts[1].match(/\b(AM|PM)\b/i)?.[1]?.toUpperCase() as 'AM' | 'PM' | undefined;
  const inferredStartMeridiem = startMeridiem ?? endMeridiem ?? 'PM';

  return {
    opens: parseClockValue(parts[0], inferredStartMeridiem),
    closes: parseClockValue(parts[1], endMeridiem ?? inferredStartMeridiem),
  };
}

function parseHoursValue(dayLabel: string, rawValue: string, takeoutFallback?: string): HoursRow {
  const day = schemaDayMap[dayLabel];

  if (!day) {
    throw new Error(`Unknown weekday: ${dayLabel}`);
  }

  const candidate = day === 'thursday' && takeoutFallback ? takeoutFallback : rawValue;

  if (normalizeWhitespace(candidate).toLowerCase() === 'closed') {
    return {
      day,
      windows: [],
      isClosed: true,
    };
  }

  const windows = candidate.split(',').map((item) => parseHoursRange(item.trim()));

  return {
    day,
    windows,
    isClosed: false,
  };
}

function buildHours(placeData: RawPlace) {
  const takeoutHours = new Map(
    (placeData.additionalOpeningHours?.Takeout ?? []).map((entry) => [entry.day, entry.hours]),
  );

  return placeData.openingHours.map((entry) =>
    parseHoursValue(entry.day, entry.hours, takeoutHours.get(entry.day)),
  );
}

function buildServices(placeData: RawPlace) {
  const serviceOptions = placeData.additionalInfo?.['Service options'] ?? [];

  return serviceOptions
    .flatMap((option) => Object.entries(option))
    .filter(([, enabled]) => enabled)
    .map(([label]) => serviceLabels[label])
    .filter((badge): badge is ServiceBadge => Boolean(badge));
}

export const business: Business = {
  name: 'Afghaans Eten',
  category: place.categoryName,
  tagline: {
    nl: 'Authentieke Afghaanse gerechten voor afhalen, bezorgen en catering in Eindhoven.',
    en: 'Authentic Afghan dishes for takeaway, delivery, and catering in Eindhoven.',
  },
  address: {
    full: place.address,
    street: place.street,
    postalCode: place.postalCode,
    city: place.city,
    countryCode: place.countryCode,
  },
  phone: place.phone,
  phoneHref: `tel:${place.phone.replace(/\s+/g, '')}`,
  website: place.website,
  mapsUrl: place.url,
  coordinates: place.location,
  rating: place.totalScore,
  reviewCount: place.reviewsCount,
  priceRange: place.price,
  services: buildServices(place),
  hours: buildHours(place),
  heroImage: place.imageUrls?.[0] ?? place.imageUrl,
  galleryImages: (place.imageUrls ?? [place.imageUrl]).slice(0, 5),
  cuisine: 'Afghan',
  neighborhood: place.neighborhood ?? undefined,
  legacySite: {
    title: legacyEntry?.metadata?.title ?? 'Afgaanse eten - Online eten bestellen?',
    description: legacyEntry?.metadata?.description ?? 'Afgaanse eten',
    orderingFocus: Boolean(legacyEntry?.text?.includes('BEGINNEN MET BESTELLEN')),
  },
};

export const schemaDayNames: Record<DayKey, string> = {
  monday: 'https://schema.org/Monday',
  tuesday: 'https://schema.org/Tuesday',
  wednesday: 'https://schema.org/Wednesday',
  thursday: 'https://schema.org/Thursday',
  friday: 'https://schema.org/Friday',
  saturday: 'https://schema.org/Saturday',
  sunday: 'https://schema.org/Sunday',
};

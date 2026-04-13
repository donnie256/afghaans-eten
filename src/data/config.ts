import { business } from './business';
import type { NavItem, OrderLink } from '../types';

const mapsOrderLinks = [
  {
    id: 'thuisbezorgd',
    label: 'Thuisbezorgd',
    href: 'https://www.thuisbezorgd.nl/menu/afghaans-eten-en-catering?serviceType=delivery&utm_source=google&utm_medium=organic&utm_campaign=foodorder',
    modes: ['delivery', 'pickup'],
    note: {
      nl: 'Bestel voor bezorgen of afhalen via Thuisbezorgd.',
      en: 'Order for delivery or pickup through Thuisbezorgd.',
    },
  },
  {
    id: 'ubereats',
    label: 'Uber Eats',
    href: 'https://www.ubereats.com/nl/store/afghaans-eten/eZkZvGSXQq6ewem8XUYTAA?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas',
    modes: ['delivery', 'pickup'],
    note: {
      nl: 'Een tweede snelle route voor bezorgen en afhalen.',
      en: 'A second fast option for delivery and pickup.',
    },
  },
  {
    id: 'website',
    label: 'Website',
    href: business.website,
    modes: ['direct'],
    note: {
      nl: 'Direct bestellen via de huidige website van het restaurant.',
      en: 'Order directly through the restaurant’s current website.',
    },
  },
] satisfies OrderLink[];

export const navItems: NavItem[] = [
  {
    id: 'menu',
    label: {
      nl: 'Gerechten',
      en: 'Dishes',
    },
  },
  {
    id: 'hours',
    label: {
      nl: 'Openingstijden',
      en: 'Hours',
    },
  },
  {
    id: 'order',
    label: {
      nl: 'Bestellen',
      en: 'Order',
    },
  },
];

export const orderLinks = mapsOrderLinks;

import { business } from './business';
import type { Dish } from '../types';

export const featuredDishes: Dish[] = [
  {
    slug: 'koobideh',
    title: {
      nl: 'Koobideh',
      en: 'Koobideh',
    },
    description: {
      nl: 'Sappige gegrilde gehaktspiesen met rijst, frisse kruiden en een rokerige kruiding.',
      en: 'Juicy grilled minced kebabs with rice, fresh herbs, and a gently smoky seasoning.',
    },
    badge: {
      nl: 'Favoriet uit reviews',
      en: 'Review favorite',
    },
    accent: 'saffron',
    image: business.galleryImages[3] ?? business.galleryImages[0],
  },
  {
    slug: 'kofta',
    title: {
      nl: 'Kofta',
      en: 'Kofta',
    },
    description: {
      nl: 'Hartige gekruide gehaktballetjes in huiselijke stijl, geïnspireerd op de smaak waar gasten over schrijven.',
      en: 'Savory spiced meatballs in a homestyle style, inspired by the flavor guests keep mentioning.',
    },
    badge: {
      nl: 'Huiselijk',
      en: 'Homestyle',
    },
    accent: 'clay',
    image: business.galleryImages[4] ?? business.galleryImages[1] ?? business.galleryImages[0],
  },
  {
    slug: 'kabuli-palaw',
    title: {
      nl: 'Kabuli Palaw',
      en: 'Kabuli Palaw',
    },
    description: {
      nl: 'Geparfumeerde rijst met wortel, rozijnen en zacht vlees: een klassieke showstopper van de Afghaanse keuken.',
      en: 'Fragrant rice with carrot, raisins, and tender meat: a classic Afghan showstopper.',
    },
    badge: {
      nl: 'Klassieker',
      en: 'Classic',
    },
    accent: 'bronze',
    image: business.galleryImages[2] ?? business.galleryImages[0],
  },
  {
    slug: 'mantu',
    title: {
      nl: 'Mantu',
      en: 'Mantu',
    },
    description: {
      nl: 'Afghaanse dumplings met kruidige vulling en een romige yoghurttopping.',
      en: 'Afghan dumplings with a spiced filling and a creamy yogurt topping.',
    },
    badge: {
      nl: 'Zacht & kruidig',
      en: 'Soft and spiced',
    },
    accent: 'olive',
    image: business.galleryImages[3] ?? business.galleryImages[0],
  },
  {
    slug: 'bolani',
    title: {
      nl: 'Bolani',
      en: 'Bolani',
    },
    description: {
      nl: 'Dunne, goudgebakken flatbread gevuld met aardappel en kruiden voor een snelle shared bite.',
      en: 'Thin golden flatbread filled with potato and herbs for an easy shared bite.',
    },
    badge: {
      nl: 'Om te delen',
      en: 'For sharing',
    },
    accent: 'sand',
    image: business.galleryImages[4] ?? business.galleryImages[0],
  },
  {
    slug: 'borani-banjan',
    title: {
      nl: 'Borani Banjan',
      en: 'Borani Banjan',
    },
    description: {
      nl: 'Zachte aubergine met tomaat, yoghurt en kruidige olie als warm vegetarisch accent.',
      en: 'Tender eggplant with tomato, yogurt, and spiced oil for a warm vegetarian accent.',
    },
    badge: {
      nl: 'Vegetarisch',
      en: 'Vegetarian',
    },
    accent: 'wine',
    image: business.galleryImages[1] ?? business.galleryImages[0],
  },
];

/**
 * VOOO LABS Products — swatachi products, services peksha vegli shelf.
 *
 * Future-ready rachna: kontahi navin product (web app, mobile app, game,
 * software) fakt ya list madhe ek entry takun page var yeto — design,
 * status badge, store/web link sagle data varun bante. Page cha code
 * badalaychi garaj nahi.
 */

export type ProductCategory = 'game' | 'software' | 'web-app';
export type ProductPlatform = 'android' | 'ios' | 'web';
export type ProductStatus = 'live' | 'in-review' | 'coming-soon';

export interface Product {
  slug: string;
  name: string;
  /** Ek olit — he product kay karte. */
  tagline: string;
  /** Don olit — konasathi, kay fayda. */
  description: string;
  category: ProductCategory;
  platforms: ProductPlatform[];
  status: ProductStatus;
  /** Logo colours madhun ek — green kadhich nahi. */
  accent: string;
  /** Kon vaparnar. */
  audience: string;
  /** 3 khare fayde, lahan shabdat. */
  features: string[];
  /** Play Store / App Store link (mobile asel tar). */
  storeUrl?: string;
  /** Khari mahiti — size, Android version, kimmat. */
  facts?: { label: string; value: string }[];
  /** Play Store screenshots (public/products/…) — window gallery madhe. */
  gallery?: string[];
  /** Web var chalte tar tyacha link. */
  webUrl?: string;
}

export const CATEGORY_LABEL: Record<ProductCategory, string> = {
  game: 'Game',
  software: 'Software',
  'web-app': 'Web App',
};

export const PLATFORM_LABEL: Record<ProductPlatform, string> = {
  android: 'Android',
  ios: 'iPhone',
  web: 'Web',
};

export const STATUS_LABEL: Record<ProductStatus, string> = {
  live: 'Live now',
  'in-review': 'Coming to Google Play',
  'coming-soon': 'Coming soon',
};

export const PRODUCTS: Product[] = [
  {
    slug: 'vooo-chess-3d',
    name: 'Vooo Chess 3D',
    tagline: 'Offline 3D & 2D chess — 500 levels, no ads.',
    description:
      'Our first game, now live on Google Play. Play a beautiful 3D board or switch to classic 2D in the middle of a match — against 500 computer levels, a friend on the same phone, or a friend online in a private room. No internet needed, and no ads.',
    category: 'game',
    platforms: ['android'],
    status: 'live',
    accent: '#7C3AED',
    audience: 'Chess lovers, students, anyone with five free minutes',
    features: [
      'Offline 3D & 2D board — switch mid-game',
      '500 computer levels, beginner to expert',
      '6 board themes',
      '100+ puzzles with hints',
      '2-player local — pass & play on one phone',
      'Online friend room with a private code',
      'No ads',
    ],
    facts: [
      { label: 'Price', value: 'Free' },
      { label: 'Size', value: '24 MB' },
      { label: 'Android', value: '7.0 and up' },
      { label: 'Internet', value: 'Not needed' },
    ],
    storeUrl: 'https://play.google.com/store/apps/details?id=in.vooolabs.chess3d',
  },
  {
    slug: 'classes-management',
    name: 'Classes Management',
    tagline: 'Fees, batches and attendance — one simple screen.',
    description:
      'Software for coaching classes and tuition teachers: student fees, batch timings, attendance and reminders, without the register book and Excel sheets.',
    category: 'software',
    platforms: ['web', 'android'],
    status: 'coming-soon',
    accent: '#4285F4',
    audience: 'Coaching classes, tuition teachers, training institutes',
    features: ['Fee tracking', 'Batch & attendance', 'Payment reminders'],
  },
  {
    slug: 'vooo-crm',
    name: 'VOOO CRM',
    tagline: 'Every customer remembered. Every follow-up on time.',
    description:
      'A simple CRM for small businesses: save every enquiry, see who to call today, and never lose a customer in a notebook or a chat thread again.',
    category: 'software',
    platforms: ['web', 'android'],
    status: 'coming-soon',
    accent: '#5B5BD6',
    audience: 'Shops, traders, service businesses',
    features: ['Enquiry pipeline', 'Follow-up reminders', 'Customer history'],
  },
  {
    slug: 'more-games',
    name: 'More Games',
    tagline: 'Small games, made with the same care.',
    description:
      'Chess is only the first. More simple, fun games from VOOO LABS are on the way — light to download, easy to play, no clutter.',
    category: 'game',
    platforms: ['android'],
    status: 'coming-soon',
    accent: '#F97316',
    audience: 'Everyone who plays on their phone',
    features: ['Light & fast', 'Easy to learn', 'Fun in minutes'],
  },
];

export const FEATURED_PRODUCT = PRODUCTS[0];
export const UPCOMING_PRODUCTS = PRODUCTS.slice(1);

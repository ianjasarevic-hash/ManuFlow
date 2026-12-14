// Launch switches. Change these before going live.
// LAUNCHED and FORM_ENDPOINT can also be set at build time (e.g. as GitHub repository variables).

/** false: every page is noindex and draft markers are expected. Build with LAUNCHED=true to go live. */
export const LAUNCHED = process.env.LAUNCHED === 'true';

/** Show the dashed [PROOF NEEDED] / [ASSET NEEDED] / [CONFIRM] / [PRICE] markers. */
export const SHOW_MARKERS = false;

/** Form backend URL (Formspree, Basin, own API). Empty = form is not connected. */
export const FORM_ENDPOINT = process.env.FORM_ENDPOINT || '';

export const CTA = 'Request a free consultation';

/**
 * Founder details. Everything stays hidden (and out of the schema) until `name` is filled in.
 * photo: a file in /public, e.g. '/founder.jpg'. profile: LinkedIn or other profile URL.
 */
export const FOUNDER = {
  name: '',
  role: 'Founder',
  photo: '',
  profile: '',
  /** 2-3 sentences in the founder's own words */
  bio: '',
};

/** Public contact details. Empty values are left out of the page and the schema. */
export const CONTACT = {
  email: '',
  /** town or city, e.g. 'Ljubljana' */
  locality: '',
  country: 'Slovenia',
  countryCode: 'SI',
};

/** Company profiles (LinkedIn page, etc.) for Organization sameAs. */
export const SAME_AS: string[] = [];

/**
 * Client reviews shown in the home page review strip. The strip stays hidden until at least one is added.
 * Only add real reviews from real clients, with their permission. Never invent or reword them.
 * rating: 1-5. source: where the review was given (e.g. 'Google'), optional.
 */
export interface Review { name: string; role: string; company: string; text: string; rating?: number; source?: string }
export const REVIEWS: Review[] = [];

/**
 * Where "Leave a review" sends clients. Empty = the site's own /leave-review form (sent to FORM_ENDPOINT).
 * Set it to your Google review link once the Google Business Profile exists.
 */
export const REVIEW_URL = '';

/**
 * Privacy policy details. Check these before launch (this is a starting text, not legal advice).
 * legalName: registered company name if different from 'Manuflow'.
 * formProvider: the service behind FORM_ENDPOINT, e.g. 'Formspree, Inc. (USA)'.
 * retentionMonths: how long enquiries that don't lead to work are kept.
 */
export const PRIVACY = {
  legalName: '',
  formProvider: '',
  retentionMonths: 12,
  updated: '2026-12-14',
};

export interface Post {
  slug: string;
  category: 'Comparisons' | 'Guides';
  title: string;
  image: string;
  /** describes the photo, not the post */
  alt: string;
  /** true once the post is written and published */
  live: boolean;
  /** true if a draft page exists and may be linked from the blog index */
  draft?: boolean;
  published?: string;
  updated?: string;
}

export const POSTS: Post[] = [
  { slug: 'best-travel-agency-software', category: 'Comparisons', title: 'Best Travel Agency Software in 2026', image: 'agent-desk', alt: 'Travel agent using booking software at an agency desk', live: true, published: '2026-12-14', updated: '2026-12-14' },
  { slug: 'best-group-travel-booking-software', category: 'Comparisons', title: 'Best Group Travel Booking Software', image: 'tour-group', alt: 'Tour group with suitcases checking in at an airport', live: false },
  { slug: 'ai-travel-agent-tools', category: 'Comparisons', title: 'Travel Agent Tools', image: 'tools-flatlay', alt: 'Laptop, headphones, notebooks, phone and boarding passes on a blue desk', live: false },
  { slug: 'how-to-automate-travel-booking-process', category: 'Guides', title: 'How to Automate Your Travel Booking Process', image: 'automation-flow', alt: 'Laptop screen showing a four-step workflow ending in a check mark', live: false },
  { slug: 'travel-api-integration-guide', category: 'Guides', title: 'Travel API Integration Guide', image: 'api-dev', alt: 'Developer reviewing code and a connection diagram on two monitors', live: false },
];

// Launch switches. Change these before going live.
// LAUNCHED and FORM_ENDPOINT can also be set at build time (e.g. as GitHub repository variables).

/** false: every page is noindex and draft markers are expected. Build with LAUNCHED=true to go live. */
export const LAUNCHED = process.env.LAUNCHED === 'true';

/** Show the dashed [PROOF NEEDED] / [ASSET NEEDED] / [CONFIRM] / [PRICE] markers. */
export const SHOW_MARKERS = false;

/** Form backend URL (Formspree, Basin, own API). Empty = form is not connected. */
export const FORM_ENDPOINT = process.env.FORM_ENDPOINT || 'https://formspree.io/f/mvkrbppv';

export const CTA = 'Book a Free Discovery Call';

export interface Person {
  /** anchor and schema id on /about, e.g. 'founder' gives /about#founder */
  id: string;
  name: string;
  role: string;
  /** a file in /public, e.g. '/max.jpg' (square, at least 320px) */
  photo: string;
  /** LinkedIn or other profile URL */
  profile: string;
  /** 2-3 sentences in the person's own words */
  bio: string;
}

/** Founders, shown on the home page and /about and added to the schema. Entries without a name are skipped. */
export const FOUNDERS: Person[] = [
  { id: 'founder', name: 'Max Žnidaršič', role: 'Founder', photo: '', profile: '', bio: '' },
  { id: 'co-founder', name: 'Ian Jašarević', role: 'Co-founder', photo: '', profile: '', bio: '' },
].filter((p) => p.name);

/** First founder; kept for existing checks. */
export const FOUNDER = FOUNDERS[0] ?? { id: 'founder', name: '', role: 'Founder', photo: '', profile: '', bio: '' };

/**
 * Blog author: the `id` of a founder above (e.g. 'founder'), or '' to credit "the Manuflow team".
 * Only set this to the person who actually wrote the posts.
 */
export const BLOG_AUTHOR = '';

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
export const REVIEW_URL = 'https://g.page/r/CXKTJNQwwPMJECE/review';

/** Calendly page for booking the free call. Shown once the enquiry box is finished or the consultation form is sent. Empty = no booking calendar. */
export const CALENDLY_URL = 'https://calendly.com/manu-flow/manuflow-free-call';

/**
 * Privacy policy details. Check these before launch (this is a starting text, not legal advice).
 * legalName: registered company name if different from 'Manuflow'.
 * formProvider: the service behind FORM_ENDPOINT, e.g. 'Formspree, Inc. (USA)'.
 * retentionMonths: how long enquiries that don't lead to work are kept.
 */
export const PRIVACY = {
  legalName: '',
  formProvider: 'Formspree, Inc. (USA)',
  retentionMonths: 12,
  updated: '2026-12-22',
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
  { slug: 'travel-agency-crm-vs-booking-software', category: 'Comparisons', title: 'Travel Agency CRM vs Booking Software: What Does Each One Solve?', image: 'post-travel-agency-crm-vs-booking-software', alt: 'Side-by-side view of a travel customer profile and a reservation record connected by one workflow.', live: true, published: '2026-12-16', updated: '2026-12-16' },
  { slug: 'best-group-travel-booking-software', category: 'Comparisons', title: 'Best Group Travel Booking Software', image: 'tour-group', alt: 'Tour group with suitcases checking in at an airport', live: false },
  { slug: 'ai-travel-agent-tools', category: 'Comparisons', title: 'Travel Agent Tools', image: 'tools-flatlay', alt: 'Laptop, headphones, notebooks, phone and boarding passes on a blue desk', live: false },
  { slug: 'choose-ai-automation-agency-travel', category: 'Guides', title: 'How to Choose an AI Automation Agency for Your Travel Business', image: 'choose-agency', alt: 'Travel agency owner reviewing an enquiry-to-quote workflow with an automation specialist.', live: true, published: '2026-12-16', updated: '2026-12-16' },
  { slug: 'travel-agency-booking-software-automation', category: 'Guides', title: 'Travel Agency Booking Software: Which Tasks Does It Actually Automate?', image: 'post-travel-agency-booking-software-automation', alt: 'Travel advisor comparing a customer enquiry with flight and hotel options on a booking screen.', live: true, published: '2026-12-16', updated: '2026-12-16' },
  { slug: 'automate-travel-enquiries', category: 'Guides', title: 'How to Automate Travel Enquiries Without Losing the Personal Touch', image: 'post-automate-travel-enquiries', alt: 'Travel advisor reviewing a personalised email draft generated from a customer’s trip preferences.', live: true, published: '2026-12-16', updated: '2026-12-16' },
  { slug: 'travel-agency-invoice-check-automation', category: 'Guides', title: 'How to Reduce Manual Invoice Checks at a Travel Agency', image: 'post-travel-agency-invoice-check-automation', alt: 'Travel agency invoice and booking record side by side, with matching fields highlighted.', live: true, published: '2026-12-16', updated: '2026-12-16' },
  { slug: 'family-room-occupancy-travel-agency-quotes', category: 'Guides', title: 'How to Quote Family Trips When Children Need Separate Rooms', image: 'post-family-room-occupancy-travel-agency-quotes', alt: 'Travel advisor comparing one family room with two separate hotel rooms.', live: true, published: '2026-12-23', updated: '2026-12-23' },
  { slug: 'compare-nearby-airports-travel-quotes', category: 'Guides', title: 'How Travel Agencies Should Compare Nearby Departure Airports', image: 'post-compare-nearby-airports-travel-quotes', alt: 'Travel advisor comparing flight routes from nearby and farther airports.', live: true, published: '2026-12-23', updated: '2026-12-23' },
  { slug: 'prevent-stale-travel-quote-prices', category: 'Guides', title: 'How to Prevent Stale Prices in Travel Agency Quotes', image: 'post-prevent-stale-travel-quote-prices', alt: 'Travel advisor checking a draft offer against a live supplier price.', live: true, published: '2026-12-23', updated: '2026-12-23' },
  { slug: 'travel-agency-enquiry-form-questions', category: 'Guides', title: 'Travel Agency Enquiry Forms: Ask the Right Questions First', image: 'post-travel-agency-enquiry-form-questions', alt: 'Travel advisor reviewing a customer enquiry with missing travel details.', live: true, published: '2026-12-23', updated: '2026-12-23' },
  { slug: 'travel-agency-ai-automation-roi', category: 'Guides', title: 'How to Calculate AI Automation ROI for a Travel Agency', image: 'post-travel-agency-ai-automation-roi', alt: 'Travel agency manager comparing time savings with automation costs.', live: true, published: '2026-12-23', updated: '2026-12-23' },
  { slug: 'how-to-automate-travel-booking-process', category: 'Guides', title: 'How to Automate Your Travel Booking Process', image: 'automation-flow', alt: 'Laptop screen showing a four-step workflow ending in a check mark', live: false },
  { slug: 'travel-api-integration-guide', category: 'Guides', title: 'Travel API Integration Guide', image: 'api-dev', alt: 'Developer reviewing code and a connection diagram on two monitors', live: false },
];

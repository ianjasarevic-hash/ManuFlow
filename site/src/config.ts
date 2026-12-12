// Launch switches. Change these before going live.

/** false: every page is noindex and draft markers are expected. */
export const LAUNCHED = false;

/** Show the dashed [PROOF NEEDED] / [ASSET NEEDED] markers. */
export const SHOW_MARKERS = false;

/** Form backend URL (Formspree, Basin, own API). Empty = form is not connected. */
export const FORM_ENDPOINT = '';

export const CTA = 'Request a free consultation';

export interface Post {
  slug: string;
  category: 'Comparisons' | 'Guides';
  title: string;
  image: string;
  /** true once the post is written and published */
  live: boolean;
  /** true if a draft page exists and may be linked from the blog index */
  draft?: boolean;
}

export const POSTS: Post[] = [
  { slug: 'best-travel-agency-software', category: 'Comparisons', title: 'Best Travel Agency Software in 2026', image: 'agent-desk', live: false, draft: true },
  { slug: 'best-group-travel-booking-software', category: 'Comparisons', title: 'Best Group Travel Booking Software', image: 'tour-group', live: false },
  { slug: 'ai-travel-agent-tools', category: 'Comparisons', title: 'Travel Agent Tools', image: 'tools-flatlay', live: false },
  { slug: 'how-to-automate-travel-booking-process', category: 'Guides', title: 'How to Automate Your Travel Booking Process', image: 'automation-flow', live: false },
  { slug: 'travel-api-integration-guide', category: 'Guides', title: 'Travel API Integration Guide', image: 'api-dev', live: false },
];

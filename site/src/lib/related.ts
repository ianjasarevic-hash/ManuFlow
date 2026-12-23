import { POSTS, type Post } from '../config';

/**
 * Posts to suggest under each post, best match first. The first three that are live are shown,
 * so a post can be listed here before it is published.
 */
const RELATED: Record<string, string[]> = {
  'best-travel-agency-software': ['travel-agency-crm-vs-booking-software', 'choose-ai-automation-agency-travel', 'travel-agency-booking-software-automation'],
  'travel-agency-crm-vs-booking-software': ['travel-agency-booking-software-automation', 'best-travel-agency-software', 'automate-travel-enquiries'],
  'choose-ai-automation-agency-travel': ['travel-agency-ai-automation-roi', 'best-travel-agency-software', 'travel-agency-invoice-check-automation', 'automate-travel-enquiries'],
  'travel-agency-booking-software-automation': ['travel-agency-crm-vs-booking-software', 'compare-nearby-airports-travel-quotes', 'travel-agency-invoice-check-automation', 'best-travel-agency-software'],
  'automate-travel-enquiries': ['travel-agency-enquiry-form-questions', 'prevent-stale-travel-quote-prices', 'travel-agency-crm-vs-booking-software', 'travel-agency-invoice-check-automation', 'choose-ai-automation-agency-travel'],
  'travel-agency-invoice-check-automation': ['prevent-stale-travel-quote-prices', 'travel-agency-ai-automation-roi', 'automate-travel-enquiries', 'travel-agency-booking-software-automation', 'choose-ai-automation-agency-travel'],
  'family-room-occupancy-travel-agency-quotes': ['travel-agency-enquiry-form-questions', 'compare-nearby-airports-travel-quotes', 'prevent-stale-travel-quote-prices'],
  'compare-nearby-airports-travel-quotes': ['prevent-stale-travel-quote-prices', 'family-room-occupancy-travel-agency-quotes', 'travel-agency-booking-software-automation'],
  'prevent-stale-travel-quote-prices': ['compare-nearby-airports-travel-quotes', 'travel-agency-invoice-check-automation', 'family-room-occupancy-travel-agency-quotes'],
  'travel-agency-enquiry-form-questions': ['automate-travel-enquiries', 'family-room-occupancy-travel-agency-quotes', 'travel-agency-crm-vs-booking-software'],
  'travel-agency-ai-automation-roi': ['choose-ai-automation-agency-travel', 'travel-agency-invoice-check-automation', 'best-travel-agency-software'],
};

/** Live posts for the given slugs, in the given order. */
export const livePosts = (slugs: string[]): Post[] =>
  slugs.flatMap((slug) => POSTS.filter((p) => p.slug === slug && p.live));

export const relatedPosts = (slug: string): Post[] => livePosts(RELATED[slug] ?? []).slice(0, 3);

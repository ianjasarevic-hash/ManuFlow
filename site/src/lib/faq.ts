export interface QA {
  q: string;
  /** exact on-page answer, also used in FAQPage schema */
  a: string;
  marker?: string;
  link?: [string, string];
}

export const faqSchema = (items: QA[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

import { BLOG_AUTHOR, CONTACT, FOUNDERS, SAME_AS } from '../config';

const personId = (base: string, id: string) => `${base}/about#${id}`;

/** Organization (+ a Person for each named founder) for the site-wide JSON-LD graph. */
export const entityGraph = (base: string) => {
  const org = `${base}/#organization`;
  const founders = FOUNDERS.map((p) => ({ '@id': personId(base, p.id) }));
  const graph: object[] = [{
    '@type': 'Organization',
    '@id': org,
    name: 'Manuflow',
    url: `${base}/`,
    logo: `${base}/logo-512.png`,
    areaServed: 'Worldwide',
    address: { '@type': 'PostalAddress', addressCountry: CONTACT.countryCode, ...(CONTACT.locality && { addressLocality: CONTACT.locality }) },
    ...(CONTACT.email && { email: CONTACT.email }),
    ...(SAME_AS.length && { sameAs: SAME_AS }),
    ...(founders.length && { founder: founders.length === 1 ? founders[0] : founders }),
  }];
  for (const p of FOUNDERS) {
    graph.push({
      '@type': 'Person',
      '@id': personId(base, p.id),
      name: p.name,
      jobTitle: p.role,
      url: `${base}/about#${p.id}`,
      worksFor: { '@id': org },
      ...(p.photo && { image: base + p.photo }),
      ...(p.profile && { sameAs: [p.profile] }),
    });
  }
  return graph;
};

/** Blog author set in BLOG_AUTHOR, if any. */
export const blogAuthor = FOUNDERS.find((p) => p.id === BLOG_AUTHOR);

/** Article author: BLOG_AUTHOR once set, otherwise the company. */
export const authorRef = (base: string) => (blogAuthor ? { '@id': personId(base, blogAuthor.id) } : { '@id': `${base}/#organization` });

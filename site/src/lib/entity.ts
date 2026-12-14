import { CONTACT, FOUNDER, SAME_AS } from '../config';

/** Organization (+ founder Person once named) for the site-wide JSON-LD graph. */
export const entityGraph = (base: string) => {
  const org = `${base}/#organization`;
  const person = `${base}/about#founder`;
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
    ...(FOUNDER.name && { founder: { '@id': person } }),
  }];
  if (FOUNDER.name) {
    graph.push({
      '@type': 'Person',
      '@id': person,
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      url: `${base}/about`,
      worksFor: { '@id': org },
      ...(FOUNDER.photo && { image: base + FOUNDER.photo }),
      ...(FOUNDER.profile && { sameAs: [FOUNDER.profile] }),
    });
  }
  return graph;
};

/** Article author: the founder once named, otherwise the company. */
export const authorRef = (base: string) => (FOUNDER.name ? { '@id': `${base}/about#founder` } : { '@id': `${base}/#organization` });

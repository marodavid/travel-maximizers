import { paths, SITE } from './routes.js';
import { metadata, socialImage } from './seo.js';

export function getConsultancySchema(language, t, page = 'home') {
  const home = SITE + '/';
  const url = SITE + paths[page][language];
  const organizationId = home + '#organization';
  const siteId = home + '#website';
  const [name, description] = metadata[page][language];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Travel Maximizers',
        url: home,
        email: 'travelmaximizers@gmail.com',
        sameAs: ['https://www.instagram.com/travelmaximizers/'],
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        name: 'Travel Maximizers',
        url: home,
        inLanguage: ['es', 'en', 'de'],
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name,
        description,
        inLanguage: language,
        isPartOf: { '@id': siteId },
        primaryImageOfPage: { '@type': 'ImageObject', url: SITE + socialImage },
      },
      ...[t.services.advisory, t.services.consulting].map(service => ({
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: url + '#servicios',
        provider: { '@id': organizationId },
      })),
    ],
  };
}

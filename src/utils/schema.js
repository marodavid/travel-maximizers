import { paths, SITE } from './routes.js';
import { japanCopy } from '../pages/japanCopy.js';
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
        ...(page === 'home' ? { primaryImageOfPage: { '@type': 'ImageObject', url: SITE + socialImage } } : {}),
      },
      ...(page === 'home' ? [t.services.advisory, t.services.consulting] : [{ name: japanCopy[language].heading, description: japanCopy[language].support }]).map(service => ({
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: page === 'home' ? url + '#servicios' : url,
        provider: { '@id': organizationId },
      })),
    ],
  };
}

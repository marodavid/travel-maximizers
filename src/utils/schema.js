import { getFaqs } from './faq.js';

export function getConsultancySchema(language, t) {
  const home = 'https://www.travelmaximizers.com/';
  const page = home + (language === 'es' ? '' : language);
  const organizationId = home + '#organization';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Travel Maximizers',
        url: home,
        description: t.hero.description,
        sameAs: ['https://www.instagram.com/travelmaximizers/']
      },
      ...[t.services.advisory, t.services.consulting].map(service => ({
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: page + '#servicios',
        provider: { '@id': organizationId }
      })),
      {
        '@type': 'FAQPage',
        '@id': page + '#faq',
        url: page,
        inLanguage: language,
        mainEntity: getFaqs(t.faq).map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer }
        }))
      }
    ]
  };
}

export const SITE = 'https://www.travelmaximizers.com';
export const languages = [
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
];

export const paths = {
  home: { es: '/', en: '/en', de: '/de' },
  japan: { es: '/japon-en-familia', en: '/en/japan-with-kids', de: '/de/japan-mit-kindern' },
};

export function alternates(page) {
  return { ...paths[page], 'x-default': paths[page].es };
}

export function resolveRoute(pathname) {
  const path = pathname.replace(/\/$/, '') || '/';
  for (const [page, localized] of Object.entries(paths)) {
    for (const [language, href] of Object.entries(localized)) {
      if (path === href) return { page, language };
    }
  }
  return path === '/es' ? { page: 'home', language: 'es' } : { page: 'notFound', language: 'es' };
}

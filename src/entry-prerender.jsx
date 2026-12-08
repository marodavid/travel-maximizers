import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import translations from './translations';
import { SITE, paths, alternates } from './utils/routes';
import { metadata, socialLocales, socialImage } from './utils/seo';
import { getConsultancySchema } from './utils/schema';

function PageHead({ page, language, indexable }) {
  if (page === 'notFound') return <>
    <title>Página no encontrada | Travel Maximizers</title>
    <meta name="robots" content="noindex" />
  </>;

  const [title, description] = metadata[page][language];
  const canonical = SITE + paths[page][language];
  const image = SITE + socialImage;
  const imageAlt = translations[language].heroPhoto;
  const safeJson = JSON.stringify(getConsultancySchema(language, translations[language], page)).replace(/</g, '\\u003c');

  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'} />
    <link rel="canonical" href={canonical} />
    {Object.entries(alternates(page)).map(([code, path]) => (
      <link key={code} rel="alternate" hrefLang={code} href={SITE + path} />
    ))}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Travel Maximizers" />
    <meta property="og:url" content={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:locale" content={socialLocales[language]} />
    {Object.entries(socialLocales).filter(([code]) => code !== language).map(([code, locale]) => (
      <meta key={code} property="og:locale:alternate" content={locale} />
    ))}
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={imageAlt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />
  </>;
}

export function renderPage(page, language, indexable) {
  return {
    head: renderToStaticMarkup(<PageHead page={page} language={language} indexable={indexable} />),
    body: renderToString(<App page={page} language={language} />),
  };
}

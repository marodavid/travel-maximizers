import { Helmet } from 'react-helmet-async';

/**
 * SEOHead Component - Meta Tags Optimization
 * 
 * Implementa:
 * - Title & Description optimizados
 * - Open Graph (Facebook, LinkedIn)
 * - Twitter Cards
 * - Canonical URLs
 * - hreflang tags (multi-idioma)
 * - Mobile optimization
 * - Preconnect & DNS-prefetch
 * 
 * @param {Object} props
 * @param {string} props.language - Idioma actual (es, en, de)
 * @param {Object} props.translations - Objeto de traducciones
 * @param {string} props.canonicalUrl - URL canónica (opcional)
 */
export default function SEOHead({ language = 'es', canonicalUrl }) {
  // Metadata por idioma
  const metadata = {
    es: {
      title: "Travel Maximizers | Itinerarios de viaje a medida",
      description: "Laura y David diseñan tu itinerario, comparan vuelos y alojamientos y te guían paso a paso. Tú reservas directamente.",
      ogTitle: "Travel Maximizers | Itinerarios de viaje a medida",
      ogDescription: "Laura y David diseñan tu itinerario, comparan vuelos y alojamientos y te guían paso a paso. Tú reservas directamente.",
      locale: "es_ES"
    },
    en: {
      title: "Travel Maximizers | Tailor-Made Travel Itineraries",
      description: "Laura and David design your route, compare flights and places to stay, and guide you step by step. You book directly.",
      ogTitle: "Travel Maximizers | Tailor-Made Travel Itineraries",
      ogDescription: "Laura and David design your route, compare flights and places to stay, and guide you step by step. You book directly.",
      locale: "en_US"
    },
    de: {
      title: "Travel Maximizers | Individuelle Reiseplanung",
      description: "Laura und David planen deine Route, vergleichen Flüge und Unterkünfte und begleiten dich Schritt für Schritt. Du buchst direkt.",
      ogTitle: "Travel Maximizers | Individuelle Reiseplanung",
      ogDescription: "Laura und David planen deine Route, vergleichen Flüge und Unterkünfte und begleiten dich Schritt für Schritt. Du buchst direkt.",
      locale: "de_DE"
    }
  };

  const meta = metadata[language] || metadata.es;
  const baseUrl = "https://www.travelmaximizers.com"; // Confirmado en el plan
  const currentCanonical = canonicalUrl || `${baseUrl}${language === 'es' ? '/' : `/${language}`}`;

  // URLs alternativas para hreflang
  const alternateUrls = {
    es: `${baseUrl}/`,
    en: `${baseUrl}/en`,
    de: `${baseUrl}/de`,
    'x-default': `${baseUrl}/`
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <html lang={language} />
      <title>{meta.title}</title>
      <meta name="title" content={meta.title} />
      <meta name="description" content={meta.description} />

      {/* Canonical URL */}
      <link rel="canonical" href={currentCanonical} />

      {/* hreflang Tags - Critical for multi-language SEO */}
      {Object.entries(alternateUrls).map(([lang, url]) => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={lang}
          href={url}
        />
      ))}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentCanonical} />
      <meta property="og:title" content={meta.ogTitle} />
      <meta property="og:description" content={meta.ogDescription} />
      <meta property="og:locale" content={meta.locale} />
      <meta property="og:site_name" content="Travel Maximizers" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:url" content={currentCanonical} />
      <meta name="twitter:title" content={meta.ogTitle} />
      <meta name="twitter:description" content={meta.ogDescription} />
      <meta name="twitter:creator" content="@travelmaximizers" />

      {/* Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      <meta name="theme-color" content="#059669" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* Business Info */}
      <meta name="author" content="Travel Maximizers" />
      <meta name="contact" content="travelmaximizers@gmail.com" />

      {/* Robots & Crawling */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />
      <meta name="bingbot" content="index, follow" />

      {/* Performance Optimization */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

      {/* Verification Tags (añadir cuando tengas los códigos) */}
      {/* <meta name="google-site-verification" content="tu-codigo-aqui" /> */}
      {/* <meta name="facebook-domain-verification" content="tu-codigo-aqui" /> */}
    </Helmet>
  );
}

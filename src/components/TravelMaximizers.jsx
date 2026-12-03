import { useState, lazy, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import translations from '../translations';

// SEO Components (Critical - Always load)
import SEOHead from './seo/SEOHead';
import SchemaOrg from './seo/SchemaOrg';

// Layout Components (Critical - No lazy loading)
import Header from './layout/Header';
import Footer from './layout/Footer';
import ContactFormModal from './layout/ContactFormModal';

// Critical Sections (No lazy loading - Above the fold)
import HeroSection from './sections/HeroSection';

// Non-Critical Sections (Lazy loading - Below the fold)
const AboutSection = lazy(() => import('./sections/AboutSection'));
const PlanningSection = lazy(() => import('./sections/PlanningSection'));
const SampleItinerary = lazy(() => import('./sections/PlanningSection').then(module => ({ default: module.SampleItinerary })));
const ServicesSection = lazy(() => import('./sections/ServicesSection'));
const DestinationsSection = lazy(() => import('./sections/DestinationsSection'));
const FAQSection = lazy(() => import('./sections/FAQSection'));
const CTASection = lazy(() => import('./sections/CTASection'));

export default function TravelMaximizers() {
  // Global State
  const [language, setLanguage] = useState(() => {
    const locale = window.location.pathname.split('/')[1];
    return locale === 'en' || locale === 'de' ? locale : 'es';
  });
  const [formMode, setFormMode] = useState(null);

  // Handlers
  const handleLanguageChange = (newLang) => {
    const path = newLang === 'es' ? '/' : '/' + newLang;
    window.history.replaceState(window.history.state, '', path + window.location.search + window.location.hash);
    setLanguage(newLang);
  };

  const openForm = (mode) => setFormMode(mode === 'advisory' ? mode : 'intro');
  const closeForm = () => setFormMode(null);

  // Current translations
  const t = translations[language];

  return (
    <HelmetProvider>
      {/* SEO Meta Tags & Structured Data */}
      <SEOHead language={language} />
      <SchemaOrg language={language} translations={t} />


      <div className="min-h-screen bg-white">
        {/* Header - Always visible (SEO Critical) */}
        <Header
          t={t}
          language={language}
          onLanguageChange={handleLanguageChange}
        />

        {/* Main Content */}
        <main>
          {/* Hero Section - Critical, no lazy loading */}
          <HeroSection
            t={t}
            onContactClick={openForm}
          />

          {/* Below-the-fold sections - Lazy loaded */}
          <Suspense fallback={<SectionLoader label={t.loading} />}>
            <PlanningSection t={t} />

            <ServicesSection t={t} onContactClick={openForm} />

            <SampleItinerary t={t} />

            <AboutSection t={t} language={language} onContactClick={openForm} />

            <DestinationsSection
              t={t}
              onContactClick={openForm}
            />

            {/* FAQ Section - Critical for SEO (Featured Snippets) */}
            <FAQSection t={t} onContactClick={openForm} />

            <CTASection
              t={t}
              onContactClick={openForm}
            />
          </Suspense>
        </main>

        {/* Footer - Always visible (SEO Critical) */}
        <Footer
          t={t}
          onContactClick={openForm}
        />

        {/* Contact Form Modal */}
        <ContactFormModal
          mode={formMode}
          onClose={closeForm}
          t={t}
        />
      </div>
    </HelmetProvider>
  );
}

/**
 * SectionLoader - Loading placeholder for lazy sections
 */
function SectionLoader({ label }) {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <p className="text-gray-500 text-sm">{label}</p>
      </div>
    </div>
  );
}

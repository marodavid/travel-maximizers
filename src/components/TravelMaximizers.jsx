import { useState } from 'react';
import translations from '../translations';
import Header from './layout/Header';
import Footer from './layout/Footer';
import ContactFormModal from './layout/ContactFormModal';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import PlanningSection, { SampleItinerary } from './sections/PlanningSection';
import ServicesSection from './sections/ServicesSection';
import DestinationsSection from './sections/DestinationsSection';
import FAQSection from './sections/FAQSection';
import CTASection from './sections/CTASection';
import { paths } from '../utils/routes';
import { japanCopy } from '../pages/japanCopy';

export default function TravelMaximizers({ language }) {
  const [formMode, setFormMode] = useState(null);
  const openForm = (mode) => setFormMode(mode === 'advisory' ? mode : 'intro');
  const closeForm = () => setFormMode(null);
  const t = translations[language];

  return (
    <div className="min-h-screen bg-white">
      <Header t={t} language={language} />
      <main>
        <HeroSection t={t} onContactClick={openForm} />
        <PlanningSection t={t} />
        <ServicesSection t={t} onContactClick={openForm} />
        <SampleItinerary t={t} />
        <p className="mx-auto -mt-2 max-w-4xl px-6 pb-10 text-center sm:px-8">
          <a className="font-semibold text-emerald-800 underline underline-offset-4" href={paths.japan[language]}>{japanCopy[language].homeLink}</a>
        </p>
        <AboutSection t={t} language={language} onContactClick={openForm} />
        <DestinationsSection t={t} onContactClick={openForm} japanHref={paths.japan[language]} />
        <FAQSection t={t} onContactClick={openForm} />
        <CTASection t={t} onContactClick={openForm} />
      </main>
      <Footer t={t} onContactClick={openForm} />
      <ContactFormModal mode={formMode} onClose={closeForm} t={t} />
    </div>
  );
}
